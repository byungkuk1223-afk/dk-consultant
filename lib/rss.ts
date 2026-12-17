// RSS feed of the Insights articles. Naver Search Advisor and feed readers take this address:
// /ko/insights/rss.xml (Korean) and /insights/rss.xml (English).
import { langUrls, staticMeta } from "@/lib/seo";
import type { Lang } from "@/lib/i18nPath";
import { POSTS, renderPost } from "@/lib/posts";
import { SITE_URL } from "@/lib/siteUrl";

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function rss(lang: Lang) {
  const meta = staticMeta("/insights", lang);
  const list = langUrls("/insights")[lang];
  const items = POSTS.map((p) => {
    const url = langUrls(`/insights/${p.slug}`)[lang];
    const html = renderPost(p.slug, lang).html.replace(/(href|src)="\//g, `$1="${SITE_URL}/`).replace(/href="#/g, `href="${url}#`);
    return `<item><title>${x(p.title[lang])}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${x(html)}</description></item>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${x(String(meta.title))}</title><link>${list}</link><description>${x(meta.description!)}</description><language>${lang}</language><atom:link href="${list}/rss.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel></rss>
`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
