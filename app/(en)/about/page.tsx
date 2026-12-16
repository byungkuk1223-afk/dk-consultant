import View from "./View";
import { staticMeta } from "@/lib/seo";

export const metadata = staticMeta("/about", "en");

export default function Page() {
  return <View />;
}
