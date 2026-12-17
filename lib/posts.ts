// Insights articles (server only). One folder per article: content/insights/<slug>/{post.json,en.md,ko.md}.
// The folder name is the address (/insights/<slug>). How to write one: content/insights/README.md.
// Article text is not part of the i18n dictionary: both languages sit side by side, and the build fails if one is missing.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";
import { switchPath, type Lang } from "@/lib/i18nPath";
import type { ServiceSlug } from "@/data/site";

type Text = Record<Lang, string>;
export interface Post {
  slug: string;
  date: string; // YYYY-MM-DD, first published
  updated?: string; // YYYY-MM-DD, last real change to the text
  image: string;
  services: ServiceSlug[]; // the first one is shown as the topic
  title: Text;
  description: Text;
  /** Optional YouTube video, shown before the first ## heading. */
  video?: { id: string; image: string; length: string; title: Text };
}

const DIR = join(process.cwd(), "content/insights");

function load(slug: string): Post {
  const p = { slug, ...JSON.parse(readFileSync(join(DIR, slug, "post.json"), "utf8")) } as Post;
  const bad = (m: string): never => { throw new Error(`content/insights/${slug}: ${m}`); };
  for (const l of ["en", "ko"] as Lang[]) {
    if (!p.title?.[l] || !p.description?.[l]) bad(`title or description missing (${l})`);
    if (!existsSync(join(DIR, slug, `${l}.md`))) bad(`${l}.md missing`);
  }
  for (const d of [p.date, p.updated ?? p.date]) if (!/^\d{4}-\d{2}-\d{2}$/.test(d ?? "")) bad("date must be YYYY-MM-DD");
  if (!p.services?.length) bad("services is empty");
  if (!existsSync(join(process.cwd(), "public", p.image))) bad(`image not found: ${p.image}`);
  if (p.video) {
    if (!/^[\w-]{11}$/.test(p.video.id) || !/^\d+:\d{2}$/.test(p.video.length) || !p.video.title?.en || !p.video.title?.ko) bad("video needs id, length (m:ss), and title in both languages");
    if (!existsSync(join(process.cwd(), "public", p.video.image))) bad(`video image not found: ${p.video.image}`);
  }
  return p;
}

/** All articles, newest first. */
export const POSTS: Post[] = readdirSync(DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => load(d.name))
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Article body as HTML, with the list of its ## headings. Links are written with English paths; /ko is added here. */
export function renderPost(slug: string, lang: Lang) {
  const toc: { id: string; text: string }[] = [];
  const md = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        if (depth === 1) throw new Error(`content/insights/${slug}/${lang}.md: start headings at ## (the title is the page's only h1)`);
        if (depth !== 2) return `<h${depth}>${html}</h${depth}>\n`;
        const id = `section-${toc.length + 1}`;
        toc.push({ id, text: this.parser.parseInline(tokens, this.parser.textRenderer) });
        return `<h2 id="${id}">${html}</h2>\n`;
      },
      link({ href, tokens }) {
        const internal = href.startsWith("/") && !href.startsWith("//");
        const page = internal && !/\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0]);
        const to = page && lang === "ko" ? switchPath(href, "ko") : href;
        const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";
        return `<a href="${escapeHtml(to)}"${ext}>${this.parser.parseInline(tokens)}</a>`;
      },
    },
    // No ~strikethrough~: Korean text uses ~ for ranges (7~9월), and two of them in a paragraph would strike out the words between.
    tokenizer: { del: () => undefined },
    // Wide tables scroll sideways on phones instead of stretching the page.
    hooks: { postprocess: (html) => html.replace(/<table>/g, '<div class="rscroll"><table>').replace(/<\/table>/g, "</table></div>") },
  });
  const html = md.parse(readFileSync(join(DIR, slug, `${lang}.md`), "utf8"), { async: false });
  return { html, toc };
}

export function formatDate(date: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
