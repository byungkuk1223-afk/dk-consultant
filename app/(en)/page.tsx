import HomeView from "./HomeView";
import JsonLd from "@/components/JsonLd";
import { staticMeta, websiteLd } from "@/lib/seo";

export const metadata = staticMeta("/", "en");

export default function Page() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <HomeView />
    </>
  );
}
