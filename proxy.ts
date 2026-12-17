// 1) Addresses of the previous PHP site: permanent redirect to the matching page (lib/legacyRedirects.ts).
// 2) Language routing. English is served at the usual paths and Korean under /ko.
// English is the default for everyone (decision 2026-11-21: no automatic switch by browser language or country).
// Korean is shown only after the visitor picks KO in the header switch, which saves "lang=ko" in a cookie;
// from then on English URLs redirect to the Korean page until the visitor picks EN again.
// To restore browser-language detection later, treat a missing cookie with an Accept-Language starting "ko" as "ko".
// 0) Production on a *.vercel.app address: permanent redirect to the official domain (SITE_URL), same path and query.
// Files with an extension (Search Console verification file, robots.txt, images) are outside the matcher and stay
// reachable on vercel.app, so do not replace this with a domain redirect in the Vercel dashboard. Preview deployments
// are not redirected (VERCEL_ENV is "preview" there).
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LEGACY_PARAMS, legacyTarget } from "@/lib/legacyRedirects";
import { SITE_URL } from "@/lib/siteUrl";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const host = request.headers.get("host") ?? "";
  if (process.env.VERCEL_ENV === "production" && host.endsWith(".vercel.app") && new URL(SITE_URL).host !== host) {
    return NextResponse.redirect(`${SITE_URL}${pathname}${search}`, 308);
  }

  const target = legacyTarget(pathname, request.nextUrl.searchParams);
  if (target) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    for (const k of LEGACY_PARAMS) url.searchParams.delete(k);
    return NextResponse.redirect(url, 301);
  }
  if (pathname.includes(".")) return NextResponse.next(); // old PHP address without a replacement: 404

  const isKo = pathname === "/ko" || pathname.startsWith("/ko/");
  if (isKo || request.cookies.get("lang")?.value !== "ko") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/ko" : `/ko${pathname}`;
  url.search = search;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Cookie");
  return res;
}

export const config = {
  // Pages (skip API routes, Next.js assets, and files with an extension such as images, icons, robots.txt),
  // plus the old PHP addresses.
  matcher: ["/((?!api|_next|.*\\..*).*)", "/index.php", "/sub/:path*", "/bbs/:path*"],
};
