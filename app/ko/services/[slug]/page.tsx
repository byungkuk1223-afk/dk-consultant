import View from "@/app/(en)/services/[slug]/View";
import { InsightsSection } from "@/components/insights/PostCards";
import { SERVICES, type ServiceSlug } from "@/data/site";
import { serviceMeta } from "@/lib/seo";

// Only the pages below exist; any other address returns a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }));
export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => serviceMeta((await params).slug, "ko");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <View insights={<InsightsSection lang="ko" service={(await params).slug as ServiceSlug} />} />;
}
