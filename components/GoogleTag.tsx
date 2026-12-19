import Script from "next/script";

// Google tag (container GTM-KPB3PL3Q, which sends to the GA4 property G-YKY2YD73LY).
// Loaded on the production site only, so local and preview visits are not counted.
const TAG_ID = "GTM-KPB3PL3Q";

export default function GoogleTag() {
  if (process.env.VERCEL_ENV !== "production") return null;
  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`} strategy="afterInteractive" />
    </>
  );
}
