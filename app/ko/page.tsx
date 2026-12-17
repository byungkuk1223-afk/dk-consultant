import HomeView from "@/app/(en)/HomeView";
import JsonLd from "@/components/JsonLd";
import { InsightsSection } from "@/components/insights/PostCards";
import { staticMeta, websiteLd } from "@/lib/seo";

export const metadata = staticMeta("/", "ko");

export default function Page() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <HomeView insights={<InsightsSection lang="ko" />} />
    </>
  );
}
