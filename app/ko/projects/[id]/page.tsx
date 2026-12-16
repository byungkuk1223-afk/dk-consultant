import View from "@/app/(en)/projects/[id]/View";
import { projects } from "@/data/projects";
import { projectMeta } from "@/lib/seo";

// Only the pages below exist; any other address returns a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ id: String(p.id) }));
export const generateMetadata = async ({ params }: { params: Promise<{ id: string }> }) => projectMeta((await params).id, "ko");

export default function Page() {
  return <View />;
}
