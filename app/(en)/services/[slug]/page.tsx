import View from "./View";
import { InsightsSection } from "@/components/insights/PostCards";
import { SERVICES, type ServiceSlug } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import { serviceMeta, detailLd } from "@/lib/seo";

// Only the pages below exist; any other address returns a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }));
export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => serviceMeta((await params).slug, "en");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ld = detailLd("services", slug, "en");
  return <>{ld && <JsonLd data={ld} />}<View insights={<InsightsSection lang="en" service={slug as ServiceSlug} />} /></>;
}
