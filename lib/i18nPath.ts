// Language paths, usable on the server and in the browser (lib/i18n.tsx is browser-only).
export type Lang = "en" | "ko";

/** Path of the same page in the other language. */
export function switchPath(path: string, to: Lang) {
  const bare = path === "/ko" ? "/" : path.startsWith("/ko/") ? path.slice(3) : path;
  return to === "ko" ? (bare === "/" ? "/ko" : `/ko${bare}`) : bare;
}
