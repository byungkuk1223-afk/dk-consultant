// Makes a WebP copy of every JPG in public/img/site (max width 1920). The JPG stays: it is used for Open Graph and feeds.
// Run after adding a page image:  node scripts/webp.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = "public/img/site";
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".jpg") && n !== "og-dkc.jpg")) {
  const out = path.join(dir, f.replace(/\.jpg$/, ".webp"));
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(path.join(dir, f)).mtimeMs) continue;
  const info = await sharp(path.join(dir, f)).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 76 }).toFile(out);
  console.log(`${f}: ${Math.round(fs.statSync(path.join(dir, f)).size / 1024)} KB -> ${Math.round(info.size / 1024)} KB`);
}
