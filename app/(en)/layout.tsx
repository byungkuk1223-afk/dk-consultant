import "../globals.css";
import CookieConsent from "@/components/CookieConsent";
import JsonLd from "@/components/JsonLd";
import { organizationLd } from "@/lib/seo";

// Titles, descriptions, canonical, and Open Graph are set by each page (lib/seo.ts).

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body>
        <JsonLd data={organizationLd} />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
