// SEO and URL-migration check against a running site:  npm run seo:check -- http://localhost:3000
// Checks the old PHP addresses, 404s, tracking parameters, and the metadata of every page in sitemap.xml.
// Prints the old-address results as a table; exit code 1 when anything fails.
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const fails: string[] = [];
const fail = (m: string) => fails.push(m);
// A live site gets one request every 400 ms and no pretended Googlebot: a fast run with a false crawler name made Vercel
// answer every non-browser request with its security challenge (2026-12-19). A local server is checked at full speed.
const LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1)(:|$)/.test(base);
const get = async (path: string, headers: Record<string, string> = {}) => {
  if (!LOCAL) await new Promise((r) => setTimeout(r, 400));
  const r = await fetch(base + path, { redirect: "manual", headers: { "user-agent": "dkc-seo-check", ...headers } });
  if (r.headers.get("x-vercel-mitigated")) { console.error(`Stopped: ${base} answers with a security challenge (${r.status}). Wait and try later; do not rerun at once.`); process.exit(2); }
  return r;
};
const locationOf = (r: Response) => { const l = r.headers.get("location"); if (!l) return ""; const u = new URL(l, base); if (u.origin !== new URL(base).origin) fail(`redirect leaves the host: ${l}`); return u.pathname + u.search; };

// [old address, expected status, expected new address]
const OLD: [string, number, string?][] = [
  ["/index.php", 301, "/"],
  ["/sub/index.php", 301, "/"],
  ["/sub/sub_01_01.php", 301, "/about"],
  ["/sub/sub_01_02.php", 301, "/about"],
  ["/sub/sub_01_03.php", 301, "/people"],
  ["/sub/sub_02_01.php", 301, "/services"],
  ["/sub/sub_02_02.php", 404],
  ["/sub/sub_02_03.php", 404],
  ["/sub/sub_03_01.php", 301, "/about"],
  ["/sub/sub_04_03.php", 301, "/contact"],
  ["/sub/performance.php", 301, "/projects"],
  ["/sub/sub_01_01_new.php", 301, "/about"],
  ["/sub/sub_01_02_new.php", 301, "/about"],
  ["/sub/sub_01_01_new2.php", 301, "/about"],
  ["/sub/sub_01_03_new.php", 301, "/about"],
  ["/sub/sub_01_04_new.php", 301, "/people"],
  ["/sub/sub_02_01_new.php", 301, "/services/financial"],
  ["/sub/sub_02_02_new.php", 301, "/about"],
  ["/sub/sub_03_01_new.php", 301, "/services/financial"],
  ["/sub/sub_03_02_new.php", 301, "/about"],
  ["/sub/sub_05_02_new.php", 301, "/contact"],
  ["/sub/sub_06_01.php", 301, "/career"],
  ["/bbs/board.php?bo_table=01_02_new", 301, "/about"],
  ["/bbs/board.php?bo_table=01_04_new", 301, "/people"],
  ["/bbs/board.php?bo_table=04_01_new", 301, "/projects"],
  ["/bbs/board.php?bo_table=04_01_new&wr_id=3&page=2", 301, "/projects"],
  ["/bbs/board.php?bo_table=04_01", 404],
  ["/bbs/board.php?bo_table=04_02", 404],
  ["/bbs/board.php?bo_table=04_03", 301, "/contact"],
  ["/bbs/write.php?bo_table=04_03", 301, "/contact"],
  ["/bbs/board.php?bo_table=05_01_new", 301, "/contact"],
  ["/bbs/write.php?bo_table=05_01_new", 301, "/contact"],
  ["/bbs/board.php?bo_table=05_01_new&wr_id=1", 404],
  ["/bbs/board.php", 404],
  ["/bbs/login.php", 404],
  ["/bbs", 404],
  ["/adm/", 308], // trailing slash is removed first, then 404
  ["/adm", 404],
  ["/any/other/page.php", 404],
];
console.log("| Old address | Status | Goes to | Final status |\n|---|---|---|---|");
for (const [path, status, to] of OLD) {
  const r = await get(path);
  const loc = locationOf(r);
  if (r.status !== status || (to && loc !== to)) fail(`${path}: got ${r.status} ${loc}, expected ${status} ${to ?? ""}`);
  const final = to ? (await get(to)).status : r.status;
  if (to && final !== 200) fail(`${path}: target ${to} answers ${final}`);
  console.log(`| ${path} | ${r.status} | ${to ? loc : "—"} | ${final} |`);
}

for (const p of ["/nonexistent", "/ko/nonexistent", "/projects/9999", "/ko/projects/9999", "/markets/zzz", "/services/zzz", "/team-experience/zzz", "/insights/zzz", "/ko/insights/zzz"]) {
  const r = await get(p);
  const html = await r.text();
  if (r.status !== 404) fail(`${p}: expected 404, got ${r.status}`);
  // The Korean 404 text is drawn in the browser, so only the English page can be checked here.
  if (!p.startsWith("/ko") && !html.includes("Go to Home")) fail(`${p}: home button missing on the 404 page`);
}

const q = "utm_source=google&utm_campaign=dkc&gclid=TEST123";
for (const [path, want, headers] of [
  [`/sub/sub_01_01_new.php?${q}`, `/about?${q}`, {}],
  [`/bbs/write.php?bo_table=05_01_new&${q}`, `/contact?${q}`, {}],
  [`/healthcare?${q}`, `/about?${q}`, {}],
  [`/about?${q}`, `/ko/about?${q}`, { cookie: "lang=ko" }],
] as [string, string, Record<string, string>][]) {
  const loc = locationOf(await get(path, headers));
  if (loc !== want) fail(`tracking parameters: ${path} → ${loc}, expected ${want}`);
}

const robots = await (await get("/robots.txt")).text();
if (/^Disallow:\s*\S/m.test(robots)) fail("robots.txt blocks something");
if (!robots.includes("/sitemap.xml")) fail("robots.txt has no sitemap");

const locs = [...(await (await get("/sitemap.xml")).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (new Set(locs).size !== locs.length) fail("sitemap.xml has duplicate addresses");
if (locs.some((l) => l.includes(".php"))) fail("sitemap.xml contains PHP addresses");
const site = new URL(locs[0]).origin;
const attr = (html: string, re: RegExp) => (html.match(re)?.[1] ?? "").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const titles = new Map<string, string>();
const descriptions = new Map<string, string>();
const norm = (u: string) => u.replace(/\/$/, "");
for (const loc of locs) {
  const path = new URL(loc).pathname;
  const ko = path === "/ko" || path.startsWith("/ko/");
  const bare = ko ? path.slice(3) : norm(path);
  {
    const r = await get(path);
    const html = await r.text();
    const head = html.slice(0, html.indexOf("</head>"));
    if (r.status !== 200) { fail(`${path}: ${r.status}`); continue; }
    if (r.headers.get("x-frame-options") !== "SAMEORIGIN") fail(`${path}: security headers missing`);
    if (r.headers.get("x-robots-tag")) fail(`${path}: X-Robots-Tag sent`);
    if (/<meta name="robots"[^>]*noindex/.test(html)) fail(`${path}: noindex`);
    if (!html.includes(`<html lang="${ko ? "ko" : "en"}"`)) fail(`${path}: wrong html lang`);
    const title = attr(head, /<title>([^<]*)<\/title>/);
    const desc = attr(head, /<meta name="description" content="([^"]*)"/);
    if (!title || titles.has(title)) fail(`${path}: title missing or same as ${titles.get(title)}: "${title}"`);
    if (!desc || descriptions.has(desc)) fail(`${path}: description missing or same as ${descriptions.get(desc)}`);
    titles.set(title, path); descriptions.set(desc, path);
    if (norm(attr(head, /<link rel="canonical" href="([^"]*)"/)) !== norm(loc)) fail(`${path}: canonical is not the page itself`);
    for (const [l, want] of [["en", bare], ["ko", `/ko${bare}`], ["x-default", bare]]) if (norm(attr(head, new RegExp(`hrefLang="${l}" href="([^"]*)"`, "i"))) !== site + want) fail(`${path}: hreflang ${l}`);
    for (const p of ["og:title", "og:description", "og:url", "og:image", "og:site_name"]) if (!head.includes(`property="${p}"`)) fail(`${path}: ${p} missing`);
    if ((html.match(/<h1/g) ?? []).length !== 1) fail(`${path}: ${(html.match(/<h1/g) ?? []).length} h1 elements`);
    const types = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1])["@type"]);
    if (!types.includes("Organization") || (bare === "" && !types.includes("WebSite"))) fail(`${path}: structured data missing`);
    if (/^\/(services|markets|projects|team-experience)\/./.test(bare) && !types.includes("BreadcrumbList")) fail(`${path}: BreadcrumbList missing`);
    if (bare.startsWith("/insights/")) {
      for (const t of ["BlogPosting", "BreadcrumbList"]) if (!types.includes(t)) fail(`${path}: ${t} missing`);
      if (title.length > 60 && title.includes(" | ")) fail(`${path}: title longer than 60 characters still carries the company name`);
      const body = html.split('class="post-body"')[1]?.split("<aside")[0] ?? "";
      if (!body.includes("<h2")) fail(`${path}: article text is not in the HTML`);
      for (const [, href] of body.matchAll(/<a href="(\/[^"]*)"/g)) {
        if (ko && !href.startsWith("/ko")) fail(`${path}: links to an English page: ${href}`);
        if ((await get(href)).status !== 200) fail(`${path}: broken link ${href}`);
      }
    }
  }
}
for (const dir of ["/insights/", "/ko/insights/"]) {
  const r = await get(`${dir}rss.xml`);
  const links = [...(await r.text()).matchAll(/<item>.*?<link>([^<]+)<\/link>/gs)].map((m) => m[1]);
  if (r.status !== 200 || !r.headers.get("content-type")?.includes("rss")) fail(`${dir}rss.xml: ${r.status} ${r.headers.get("content-type")}`);
  if (links.length !== locs.filter((l) => new URL(l).pathname.startsWith(dir)).length || links.some((l) => !locs.includes(l))) fail(`${dir}rss.xml: articles differ from sitemap.xml`);
}
console.log(`\nsitemap.xml: ${locs.length} pages on ${site}; ${titles.size} different titles, ${descriptions.size} different descriptions`);
if (fails.length) { console.error(`\n${fails.length} problem(s):\n  ${fails.join("\n  ")}`); process.exit(1); }
console.log("seo:check OK");
