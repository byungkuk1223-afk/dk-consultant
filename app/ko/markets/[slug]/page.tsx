import View from "@/app/(en)/markets/[slug]/View";
import { MARKET_PAGES } from "@/data/site";
import { marketMeta } from "@/lib/seo";

// Only the pages below exist; any other address returns a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => MARKET_PAGES.map((m) => ({ slug: m.slug }));
export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => marketMeta((await params).slug, "ko");

export default function Page() {
  return <View />;
}
