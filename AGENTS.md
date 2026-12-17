<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# BUILD RULE — English and Korean must change together (never skip)

The site is bilingual. English pages are at `/…`, Korean pages at `/ko/…`; both render the same components.
Displayed text goes through `tr()` and the Korean text is looked up **by the exact English string** in
`i18n/ko/*.json`. If an English string changes and its Korean entry does not, that line silently shows
in English on the Korean page. There is no runtime error.

Whenever you add or change any displayed English text (data files, page/component text, labels, alt text):

1. Add or update the Korean entry in `i18n/ko/*.json` in the same commit. The key is the new English
   string, character for character. Remove the old key if the old English text is gone.
   - Data files (`data/*.ts`, `data/insights/*.json`) → the matching `i18n/ko/<file>.json`
     (`projectProfiles.ts` → `profiles.json`); page and component text → `ui.json`.
   - Text deliberately kept in English on /ko (names, e-mail, company name) → `keep.json`.
   - Placeholders such as `{n}` and `{market}` must appear in the Korean text too.
2. Wrap new displayed strings in `tr(...)` and internal links in `lnk(...)` (from `useI18n()` in `lib/i18n.tsx`).
3. Run `npm run i18n:check` and fix everything it lists before pushing.
4. Open the changed page under `/ko` and look for leftover English. The check does not see plain strings
   in component constants that are rendered through `tr(x.field)`.
5. New pages: the page itself is a client component in `app/(en)/<path>/View.tsx`. Add two small server files that
   render it and set its metadata: `app/(en)/<path>/page.tsx` and `app/ko/<path>/page.tsx` (copy an existing pair,
   for example `about`). Add the English and Korean title and description to `data/seo.ts`; this also adds the
   page to `sitemap.xml`.

6. Insights articles are the exception: their text is not in `i18n/ko`. Each article is a folder in `content/insights`
   with `post.json`, `en.md`, and `ko.md`, rendered on the server (`lib/posts.ts`, `components/insights`).
   See `content/insights/README.md`. Change both language files together.

# SEO rules

- All absolute addresses come from `SITE_URL` (`lib/siteUrl.ts`). Never write the domain anywhere else.
- The official domain is served by Vercel directly (since 2026-12). Production `*.vercel.app` page requests redirect to
  `SITE_URL` in `proxy.ts`; do not also add a domain redirect in the Vercel dashboard, or the Search Console file
  (`public/google11a8332c5e8bf2fd.html`) and the IndexNow key file stop being reachable on vercel.app.
- Security headers are in `next.config.ts`. Do not add a full Content-Security-Policy without testing every page.
- Old PHP addresses: `lib/legacyRedirects.ts`. Redirect only to a matching page; everything else stays a 404.
- After changing routes, redirects, or metadata: `npm run build && npm start`, then
  `npm run seo:check -- http://localhost:3000`.
