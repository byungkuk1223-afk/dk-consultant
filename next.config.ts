import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 404 page for addresses that match no route (app/global-not-found.tsx); needed because English and Korean have separate root layouts.
  experimental: { globalNotFound: true },
  // Security headers for every response. No full Content-Security-Policy: it would have to list every script and style source.
  // SAMEORIGIN / frame-ancestors 'self' stop other sites from framing this site; the map iframe on /contact is unaffected.
  // Preview deployments are also kept out of search. Production must never send X-Robots-Tag.
  async headers() {
    const security = [
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ];
    const preview = process.env.VERCEL_ENV === "preview" ? [{ key: "X-Robots-Tag", value: "noindex" }] : [];
    return [{ source: "/:path*", headers: [...security, ...preview] }];
  },
  async redirects() {
    const base = [{ source: "/healthcare", destination: "/about", permanent: true },
      { source: "/projects/49", destination: "/projects/46", permanent: true },
      { source: "/projects/43", destination: "/projects/36", permanent: true },
      { source: "/projects/38", destination: "/projects/45", permanent: true },
      { source: "/ppp", destination: "/services#financial", permanent: false }];
    // Same redirects for the Korean pages (/ko/...).
    return [...base, ...base.map((r) => ({ ...r, source: `/ko${r.source}`, destination: `/ko${r.destination}` }))];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dk-consultant.com",
        pathname: "/data/file/**",
      },
    ],
  },
};

export default nextConfig;
