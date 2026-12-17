import type { MetadataRoute } from "next";
import { SEO_PAGES } from "@/data/seo";
import { MARKET_PAGES, SERVICES } from "@/data/site";
import { projects } from "@/data/projects";
import { TEAM_PROJECTS } from "@/data/teamProjects";
import { langUrls } from "@/lib/seo";
import { POSTS } from "@/lib/posts";

// Every page in both languages, built from the same data as the pages. No old PHP addresses, no redirects.
export default function sitemap(): MetadataRoute.Sitemap {
  const modified = new Map(POSTS.map((p) => [`/insights/${p.slug}`, p.updated ?? p.date]));
  const paths = [
    ...Object.keys(SEO_PAGES),
    ...MARKET_PAGES.map((m) => `/markets/${m.slug}`),
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...projects.map((p) => `/projects/${p.id}`),
    ...TEAM_PROJECTS.map((t) => `/team-experience/${t.slug}`),
    ...modified.keys(),
  ];
  return paths.flatMap((path) => {
    const { en, ko } = langUrls(path);
    const alternates = { languages: { en, ko, "x-default": en } };
    const lastModified = modified.get(path);
    return [{ url: en, lastModified, alternates }, { url: ko, lastModified, alternates }];
  });
}
