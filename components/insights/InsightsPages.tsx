// The Insights list and article pages, rendered on the server so that the full text is in the HTML.
// app/(en)/insights and app/ko/insights only choose the language.
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import VideoEmbed from "@/components/VideoEmbed";
import ScrollHeader from "@/components/insights/ScrollHeader";
import { PostCards, topicOf } from "@/components/insights/PostCards";
import { serviceBySlug } from "@/data/site";
import { switchPath, type Lang } from "@/lib/i18nPath";
import { POSTS, formatDate, postBySlug, renderPost } from "@/lib/posts";
import { postLd, tr as translate } from "@/lib/seo";

const F = "'Lato', 'Noto Sans KR', sans-serif";
const SERIF = "'Libre Baskerville', 'Noto Serif KR', Georgia, serif";
const NAVY = "#0b2545";
const SIDE_TITLE: React.CSSProperties = { fontSize: 14, fontWeight: 700, color: NAVY, fontFamily: F, marginBottom: 10 };

function ContactBand({ lang }: { lang: Lang }) {
  const tr = (s: string) => translate(s, lang);
  return (
    <section style={{ background: NAVY }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "44px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
        <p style={{ color: "#fff", fontFamily: SERIF, fontSize: 22, lineHeight: "30px", maxWidth: 760 }}>{tr("Discuss how DKC can support your project on the owner's side.")}</p>
        <Link href={switchPath("/contact", lang)} style={{ background: "#fff", color: NAVY, padding: "13px 26px", fontSize: 12.5, letterSpacing: 1.5, fontWeight: 700, fontFamily: F }}>{tr("CONTACT US")}</Link>
      </div>
    </section>
  );
}

export function InsightsList({ lang }: { lang: Lang }) {
  return (
    <>
      <ScrollHeader />
      <main>
        <PageHero title="Insights" subtitle="Notes from our work on feasibility studies, contracts, engineering management, and project finance." bg="/img/site/dkc-jujuy-site.jpg" />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 80px" }}>
          <PostCards posts={POSTS} lang={lang} />
        </div>
      </main>
      <ContactBand lang={lang} />
      <Footer />
    </>
  );
}

export function InsightArticle({ slug, lang }: { slug: string; lang: Lang }) {
  const post = postBySlug(slug);
  if (!post) notFound();
  const tr = (s: string) => translate(s, lang);
  const { html, toc } = renderPost(slug, lang);
  const introEnd = Math.max(html.indexOf("<h2"), 0);
  const score = (s: string[]) => s.filter((x) => (post.services as string[]).includes(x)).length;
  const others = POSTS.filter((p) => p.slug !== slug).sort((a, b) => score(b.services) - score(a.services)).slice(0, 3);

  return (
    <>
      {postLd(post, lang).map((d) => <JsonLd key={d["@type"]} data={d} />)}
      <ScrollHeader />
      <main>
        <article>
          <header className="page-hero" style={{ position: "relative", minHeight: 380, display: "flex", alignItems: "center", background: NAVY, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: `url('${post.image}') center/cover no-repeat`, filter: "brightness(0.4)" }} />
            <div style={{ position: "relative", width: "100%", maxWidth: 1200, margin: "0 auto", padding: "110px 24px 56px", color: "#fff", fontFamily: F }}>
              <p style={{ fontSize: 14, marginBottom: 14 }}>
                <Link href={switchPath("/insights", lang)} style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 4 }}>{tr("Insights")}</Link>{" / "}{topicOf(post, lang)}
              </p>
              <h1 style={{ fontFamily: SERIF, fontSize: "clamp(28px, 3.8vw, 42px)", lineHeight: 1.3, fontWeight: 400, maxWidth: 900, marginBottom: 18 }}>{post.title[lang]}</h1>
              <p style={{ fontSize: 14 }}>
                {tr("DK Consultants (DKC)")}{" · "}<time dateTime={post.date}>{formatDate(post.date, lang)}</time>
                {post.updated && post.updated !== post.date && <>{" · "}{tr("Updated")} <time dateTime={post.updated}>{formatDate(post.updated, lang)}</time></>}
              </p>
            </div>
          </header>

          <div className="post-grid">
            {post.video ? (
              <div className="post-body">
                <div dangerouslySetInnerHTML={{ __html: html.slice(0, introEnd) }} />
                <figure className="post-video">
                  <VideoEmbed id={post.video.id} image={post.video.image} length={post.video.length} title={post.video.title[lang]} />
                  <figcaption>{post.video.title[lang]}</figcaption>
                </figure>
                <div dangerouslySetInnerHTML={{ __html: html.slice(introEnd) }} />
              </div>
            ) : (
              <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />
            )}
            <aside className="post-side">
              <nav aria-label={tr("In this article")}>
                <p style={SIDE_TITLE}>{tr("In this article")}</p>
                <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} dangerouslySetInnerHTML={{ __html: t.text }} /></li>)}</ol>
              </nav>
              <div>
                <p style={SIDE_TITLE}>{tr("Related services")}</p>
                <ul>{post.services.map((s) => <li key={s}><Link href={switchPath(`/services/${s}`, lang)}>{tr(serviceBySlug(s)!.title)}</Link></li>)}</ul>
              </div>
            </aside>
          </div>
        </article>

        {others.length > 0 && (
          <section style={{ background: "#f6f8fb" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px" }}>
              <h2 style={{ fontFamily: SERIF, fontSize: 26, fontWeight: 400, color: NAVY, marginBottom: 24 }}>{tr("More insights")}</h2>
              <PostCards posts={others} lang={lang} />
            </div>
          </section>
        )}
      </main>
      <ContactBand lang={lang} />
      <Footer />
    </>
  );
}
