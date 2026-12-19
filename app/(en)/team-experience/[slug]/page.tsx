import View from "./View";
import { TEAM_PROJECTS } from "@/data/teamProjects";
import JsonLd from "@/components/JsonLd";
import { teamMeta, detailLd } from "@/lib/seo";

// Only the pages below exist; any other address returns a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => TEAM_PROJECTS.map((t) => ({ slug: t.slug }));
export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => teamMeta((await params).slug, "en");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ld = detailLd("team-experience", slug, "en");
  return <>{ld && <JsonLd data={ld} />}<View /></>;
}
