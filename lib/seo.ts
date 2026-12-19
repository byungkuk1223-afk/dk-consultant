// Search and link-preview metadata: titles, descriptions, canonical, hreflang, Open Graph, and structured data.
import type { Metadata } from "next";
import { KO } from "@/i18n/ko";
import { SITE_URL } from "@/lib/siteUrl";
import { switchPath, type Lang } from "@/lib/i18nPath";
import { SEO_PAGES } from "@/data/seo";
import { marketBySlug, serviceBySlug } from "@/data/site";
import { projects } from "@/data/projects";
import { profileFor } from "@/data/projectProfiles";
import { teamProjectBySlug } from "@/data/teamProjects";
import { postBySlug, type Post } from "@/lib/posts";

const BRAND: Record<Lang, string> = { en: "DK Consultants (DKC)", ko: "디케이컨설턴츠(DKC)" };
/** Site name shown above the address in search results: the same here and in websiteLd. */
const SITE_NAME = "DK Consultants";
const OG_IMAGE = { url: `${SITE_URL}/img/site/og-dkc.jpg`, width: 1200, height: 630, alt: "DK Consultants (DKC): Energy & Infrastructure Advisory" };

/** Korean text for server components (client components use useI18n). */
export const tr = (s: string, lang: Lang) => (lang === "ko" ? (KO[s] ?? s) : s);

/** Absolute address of a page (given by its English path) in both languages. */
export const langUrls = (path: string) => ({ en: `${SITE_URL}${path}`, ko: `${SITE_URL}${switchPath(path, "ko")}` });

/** Shorten to what search results show, ending at a word. */
function clip(s: string, lang: Lang) {
  const max = lang === "ko" ? 110 : 170;
  if (s.length <= max) return s;
  return `${s.slice(0, s.lastIndexOf(" ", max)).replace(/[\s,;:.·–-]+$/, "")}…`;
}

function pageMeta(path: string, lang: Lang, title: string, description: string, maxTitle = Infinity): Metadata {
  const urls = langUrls(path);
  // Search results cut a title at about 60 characters: a title that would be longer is shown without the company name.
  const branded = `${title} | ${BRAND[lang]}`;
  const full = path === "/" || branded.length > maxTitle ? title : branded;
  const desc = clip(description, lang);
  return {
    title: full,
    description: desc,
    alternates: { canonical: urls[lang], languages: { en: urls.en, ko: urls.ko, "x-default": urls.en } },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: full,
      description: desc,
      url: urls[lang],
      locale: lang === "ko" ? "ko_KR" : "en_US",
      alternateLocale: lang === "ko" ? "en_US" : "ko_KR",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: full, description: desc, images: [OG_IMAGE.url] },
  };
}

export const staticMeta = (path: string, lang: Lang) => pageMeta(path, lang, SEO_PAGES[path][lang].title, SEO_PAGES[path][lang].description);

// Detail pages. An unknown address gets no metadata here; the page itself returns 404.
export function marketMeta(slug: string, lang: Lang): Metadata {
  const m = marketBySlug(slug);
  return m ? pageMeta(`/markets/${slug}`, lang, tr(m.name, lang), tr(m.text, lang)) : {};
}

export function serviceMeta(slug: string, lang: Lang): Metadata {
  const s = serviceBySlug(slug);
  return s ? pageMeta(`/services/${slug}`, lang, tr(s.title, lang), tr(s.short, lang)) : {};
}

export function projectMeta(id: string, lang: Lang): Metadata {
  const p = projects.find((x) => String(x.id) === id);
  if (!p) return {};
  const summary = profileFor(p.id)?.summary;
  return pageMeta(`/projects/${id}`, lang, tr(p.title, lang), summary ? tr(summary, lang) : `${tr(p.title, lang)}. ${tr(p.category, lang)}.`);
}

export function teamMeta(slug: string, lang: Lang): Metadata {
  const t = teamProjectBySlug(slug);
  return t ? pageMeta(`/team-experience/${slug}`, lang, tr(t.title, lang), tr(t.short, lang)) : {};
}

export function postMeta(slug: string, lang: Lang): Metadata {
  const p = postBySlug(slug);
  if (!p) return {};
  const m = pageMeta(`/insights/${slug}`, lang, p.title[lang], p.description[lang], 60);
  const images = [{ url: SITE_URL + p.image, alt: p.title[lang] }];
  return {
    ...m,
    openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated ?? p.date, images },
    twitter: { ...m.twitter, images: [images[0].url] },
  };
}

// Structured data (schema.org)
const ORG_ID = `${SITE_URL}/#organization`;

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "DK Consultants",
  legalName: "DK Consultants Co., Ltd.",
  alternateName: ["DKC", "디케이컨설턴츠"],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/img/site/logo-dkc-square.png`,
  description: SEO_PAGES["/"].en.description,
  foundingDate: "2016",
  email: "dkc_info@dk-consultant.com",
  telephone: "+82-31-603-4845",
  faxNumber: "+82-31-603-0079",
  sameAs: ["https://www.youtube.com/@DK_Consultants_DKC"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "#303, Gana Plaza, 10-7, Hwangsaeul-ro 258beon-gil, Bundang-gu",
    addressLocality: "Seongnam-si",
    addressRegion: "Gyeonggi-do",
    postalCode: "13595",
    addressCountry: "KR",
  },
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ["DKC", "디케이컨설턴츠"],
  url: `${SITE_URL}/`,
  inLanguage: ["en", "ko"],
  publisher: { "@id": ORG_ID },
};

const crumbs = (lang: Lang, items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: langUrls(path)[lang] })),
});

/** Place of a detail page in the site (Home > section > page). Null for an address that does not exist. */
export function detailLd(section: "services" | "markets" | "projects" | "team-experience", key: string, lang: Lang) {
  const found: Record<typeof section, () => [string, string] | undefined> = {
    services: () => { const s = serviceBySlug(key); return s && ["Services", s.title]; },
    markets: () => { const m = marketBySlug(key); return m && ["Markets", m.name]; },
    projects: () => { const p = projects.find((x) => String(x.id) === key); return p && ["Projects", p.title]; },
    "team-experience": () => { const t = teamProjectBySlug(key); return t && ["Team Experience", t.title]; },
  };
  const hit = found[section]();
  return hit ? crumbs(lang, [[tr("Home", lang), "/"], [tr(hit[0], lang), `/${section}`], [tr(hit[1], lang), `/${section}/${key}`]]) : null;
}

/** Article and its place in the site (Home > Insights > article). */
export function postLd(p: Post, lang: Lang) {
  const url = langUrls(`/insights/${p.slug}`)[lang];
  const org = { "@type": "Organization", "@id": ORG_ID, name: "DK Consultants", url: `${SITE_URL}/` };
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: url,
      headline: p.title[lang],
      description: p.description[lang],
      image: SITE_URL + p.image,
      datePublished: p.date,
      dateModified: p.updated ?? p.date,
      inLanguage: lang,
      author: org,
      publisher: org,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [["Home", "/"], ["Insights", "/insights"], [p.title[lang], `/insights/${p.slug}`]].map(([name, path], i) => ({
        "@type": "ListItem", position: i + 1, name: tr(name, lang), item: langUrls(path)[lang],
      })),
    },
  ];
}
