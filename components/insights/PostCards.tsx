// Insights cards, and the section that shows them on the home page and on service pages. Rendered on the server.
import Link from "next/link";
import { serviceBySlug, type ServiceSlug } from "@/data/site";
import { switchPath, type Lang } from "@/lib/i18nPath";
import { POSTS, formatDate, type Post } from "@/lib/posts";
import { tr as translate } from "@/lib/seo";

const F = "'Lato', 'Noto Sans KR', sans-serif";
const SERIF = "'Libre Baskerville', 'Noto Serif KR', Georgia, serif";

export const topicOf = (p: Post, lang: Lang) => translate(serviceBySlug(p.services[0])!.title, lang);

export function PostCards({ posts, lang }: { posts: Post[]; lang: Lang }) {
  return (
    <div className="rg" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 22 }}>
      {posts.map((p) => (
        <Link key={p.slug} href={switchPath(`/insights/${p.slug}`, lang)} className="card-lift" style={{ display: "flex", flexDirection: "column", background: "#fff", border: "1px solid #e3e8ef" }}>
          <div style={{ height: 180, background: `url('${p.image}') center/cover no-repeat` }} />
          <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", flex: 1 }}>
            <p style={{ fontSize: 12, lineHeight: "18px", color: "#0e7c86", fontWeight: 700, fontFamily: F, marginBottom: 8 }}>{topicOf(p, lang)}</p>
            <h3 style={{ fontSize: 18, lineHeight: "27px", fontWeight: 400, fontFamily: SERIF, color: "#0b2545", marginBottom: 10 }}>{p.title[lang]}</h3>
            <p style={{ fontSize: 14, lineHeight: "23px", color: "#55606d", fontFamily: F, flex: 1 }}>{p.description[lang]}</p>
            <time dateTime={p.date} style={{ fontSize: 12.5, color: "#6b7685", fontFamily: F, marginTop: 14 }}>{formatDate(p.date, lang)}</time>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Latest articles, or those of one service. Shows nothing when there are none. */
export function InsightsSection({ lang, service, background = "#fff" }: { lang: Lang; service?: ServiceSlug; background?: string }) {
  const tr = (s: string) => translate(s, lang);
  const posts = POSTS.filter((p) => !service || p.services.includes(service)).slice(0, 3);
  if (!posts.length) return null;
  return (
    <section style={{ background }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "70px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 20, flexWrap: "wrap", marginBottom: 28 }}>
          <h2 style={{ fontSize: "clamp(26px, 3vw, 34px)", lineHeight: 1.25, fontFamily: SERIF, fontWeight: 400, color: "#0b2545" }}>{service ? tr("Related insights") : tr("Insights")}</h2>
          <Link href={switchPath("/insights", lang)} style={{ color: "#416ab3", fontWeight: 700, fontSize: 14, fontFamily: F }}>{tr("All insights →")}</Link>
        </div>
        <PostCards posts={posts} lang={lang} />
      </div>
    </section>
  );
}
