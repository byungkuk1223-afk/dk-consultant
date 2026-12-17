// Addresses of the previous PHP site and the page that replaces each one.
// Rule: redirect only where this site has a matching page. Everything else falls through to a real 404;
// never send unmatched addresses to the home page (search engines treat that as a soft 404).
const PAGES: Record<string, string> = {
  "/index.php": "/",
  "/sub/index.php": "/",
  // First PHP site
  "/sub/sub_01_01.php": "/about", // Company profile
  "/sub/sub_01_02.php": "/about", // CEO message
  "/sub/sub_01_03.php": "/people", // Management
  "/sub/sub_02_01.php": "/services", // Project development & financial advisory
  "/sub/sub_03_01.php": "/about", // Our network
  "/sub/sub_04_03.php": "/contact",
  "/sub/performance.php": "/projects",
  // Second PHP site ("_new")
  "/sub/sub_01_01_new.php": "/about", // Company profile
  "/sub/sub_01_01_new2.php": "/about", // Company profile, later version
  "/sub/sub_01_02_new.php": "/about", // History
  "/sub/sub_01_03_new.php": "/about", // Company structure
  "/sub/sub_01_04_new.php": "/people",
  "/sub/sub_02_01_new.php": "/services/financial", // Public private partnership
  "/sub/sub_02_02_new.php": "/about", // Healthcare (same target as /healthcare)
  "/sub/sub_03_01_new.php": "/services/financial", // Financial advisory
  "/sub/sub_03_02_new.php": "/about", // Healthcare advisory
  "/sub/sub_05_02_new.php": "/contact", // Address & number
  "/sub/sub_06_01.php": "/career",
};

// /bbs/board.php?bo_table=…
const BOARDS: Record<string, string> = {
  "01_02_new": "/about", // History
  "01_04_new": "/people",
  "04_01_new": "/projects",
  "04_03": "/contact",
  "05_01_new": "/contact",
};
const CONTACT_BOARDS = new Set(["04_03", "05_01_new"]);

/** Query parameters of the old board software. Dropped on redirect; everything else (utm_*, gclid, …) is kept. */
export const LEGACY_PARAMS = ["bo_table", "wr_id", "page", "sca", "sfl", "stx", "sst", "sod", "sop", "spt", "w"];

/** New path for an old address, or null when there is no matching page. */
export function legacyTarget(pathname: string, params: URLSearchParams): string | null {
  if (Object.hasOwn(PAGES, pathname)) return PAGES[pathname];
  const table = params.get("bo_table") ?? "";
  if (!Object.hasOwn(BOARDS, table)) return null;
  // Single posts on the inquiry boards were messages from visitors: they have no replacement.
  if (CONTACT_BOARDS.has(table) && params.has("wr_id")) return null;
  if (pathname === "/bbs/board.php") return BOARDS[table];
  if (pathname === "/bbs/write.php" && CONTACT_BOARDS.has(table)) return BOARDS[table];
  return null;
}
