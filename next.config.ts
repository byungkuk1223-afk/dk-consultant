import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 404 page for addresses that match no route (app/global-not-found.tsx); needed because English and Korean have separate root layouts.
  experimental: { globalNotFound: true },
  // Keep preview deployments out of search. Production must never send this header.
  async headers() {
    return process.env.VERCEL_ENV === "preview" ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }] : [];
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
