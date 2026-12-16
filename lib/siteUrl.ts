// Public address of the site: the single source for canonical, hreflang, sitemap, robots.txt, Open Graph, and JSON-LD.
// Before the official domain is connected to Vercel, leave SITE_URL unset (the Vercel address is used).
// After the DNS change, set SITE_URL in Vercel (Production) and redeploy. See docs/seo-domain-migration.md.
export const SITE_URL = new URL(process.env.SITE_URL || "https://dk-consultant.vercel.app").origin;
