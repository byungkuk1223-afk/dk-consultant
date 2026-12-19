import type { Metadata } from "next";
import "./globals.css";
import GoogleTag from "@/components/GoogleTag";
import NotFoundView from "@/components/NotFoundView";

// 404 for every address that matches no route, including old PHP addresses without a replacement.
// It renders without a layout, so the document and fonts are repeated from app/(en)/layout.tsx.
export const metadata: Metadata = { title: "Page not found | DK Consultants (DKC)" };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body><NotFoundView /><GoogleTag /></body>
    </html>
  );
}
