import View from "@/app/(en)/projects/[id]/View";
import { projects } from "@/data/projects";
import JsonLd from "@/components/JsonLd";
import { projectMeta, detailLd } from "@/lib/seo";

// Only the pages below exist; any other address returns a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ id: String(p.id) }));
export const generateMetadata = async ({ params }: { params: Promise<{ id: string }> }) => projectMeta((await params).id, "ko");

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ld = detailLd("projects", id, "ko");
  return <>{ld && <JsonLd data={ld} />}<View /></>;
}
