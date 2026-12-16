import View from "@/app/(en)/projects/View";
import { staticMeta } from "@/lib/seo";

export const metadata = staticMeta("/projects", "ko");

export default function Page() {
  return <View />;
}
