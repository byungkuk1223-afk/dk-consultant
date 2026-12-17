import "../globals.css";
import CookieConsent from "@/components/CookieConsent";
import JsonLd from "@/components/JsonLd";
import KoProvider from "@/components/KoProvider";
import { organizationLd } from "@/lib/seo";

// Root layout for the Korean site (/ko/**). The pages are the English page components; KoProvider supplies the
// Korean dictionary (i18n/ko), so only this layout's bundle carries the translations. Titles, descriptions, canonical, and Open Graph are set by each page (lib/seo.ts).
export default function KoRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Noto+Sans+KR:wght@300;400;700&family=Noto+Serif+KR:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <JsonLd data={organizationLd} />
        <KoProvider>{children}<CookieConsent /></KoProvider>
      </body>
    </html>
  );
}
