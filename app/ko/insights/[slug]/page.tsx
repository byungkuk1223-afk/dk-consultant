import { InsightArticle } from "@/components/insights/InsightsPages";
import { POSTS } from "@/lib/posts";
import { postMeta } from "@/lib/seo";

// Only the articles in content/insights exist; any other address returns a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => postMeta((await params).slug, "ko");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <InsightArticle slug={(await params).slug} lang="ko" />;
}
