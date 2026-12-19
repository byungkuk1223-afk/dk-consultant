import View from "@/app/(en)/markets/[slug]/View";
import { MARKET_PAGES } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import { marketMeta, detailLd } from "@/lib/seo";

// Only the pages below exist; any other address returns a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => MARKET_PAGES.map((m) => ({ slug: m.slug }));
export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => marketMeta((await params).slug, "ko");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ld = detailLd("markets", slug, "ko");
  return <>{ld && <JsonLd data={ld} />}<View /></>;
}
