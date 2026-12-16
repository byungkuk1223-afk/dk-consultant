// 1) Addresses of the previous PHP site: permanent redirect to the matching page (lib/legacyRedirects.ts).
// 2) Language routing. English is served at the usual paths and Korean under /ko.
// English is the default for everyone (decision 2026-11-21: no automatic switch by browser language or country).
// Korean is shown only after the visitor picks KO in the header switch, which saves "lang=ko" in a cookie;
// from then on English URLs redirect to the Korean page until the visitor picks EN again.
// To restore browser-language detection later, treat a missing cookie with an Accept-Language starting "ko" as "ko".
// Redirects always stay on the host that was requested: never add one that points to the official domain here,
// because that domain currently shows this site in an iframe and the two would redirect to each other.
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LEGACY_PARAMS, legacyTarget } from "@/lib/legacyRedirects";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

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
