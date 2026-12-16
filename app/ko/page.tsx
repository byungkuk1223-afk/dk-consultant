import HomeView from "@/app/(en)/HomeView";
import JsonLd from "@/components/JsonLd";
import { staticMeta, websiteLd } from "@/lib/seo";

export const metadata = staticMeta("/", "ko");

export default function Page() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <HomeView />
    </>
  );
}
