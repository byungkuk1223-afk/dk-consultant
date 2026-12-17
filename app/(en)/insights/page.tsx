import { InsightsList } from "@/components/insights/InsightsPages";
import { langUrls, staticMeta } from "@/lib/seo";

const meta = staticMeta("/insights", "en");
export const metadata = { ...meta, alternates: { ...meta.alternates, types: { "application/rss+xml": `${langUrls("/insights").en}/rss.xml` } } };

export default function Page() {
  return <InsightsList lang="en" />;
}
