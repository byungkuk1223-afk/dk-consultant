import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteUrl";

// Nothing is blocked on purpose: search engines must be able to fetch the old PHP addresses to see that they moved
// (301) or are gone (404), and Googlebot/AdsBot must reach every page. Preview deployments are kept out of search
// by the X-Robots-Tag header (next.config.ts), which only works if crawling is allowed.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
