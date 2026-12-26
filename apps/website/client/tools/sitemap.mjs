// Writes sitemap.xml from the canonical addresses of the built pages, so the two always agree.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const root = 'dist/ultravein-website/browser';
const pages = readdirSync(root, { recursive: true }).filter((file) => file.endsWith('index.html'));
const urls = pages
  .map((file) => {
    const html = readFileSync(join(root, file), 'utf8');
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const hidden = /<meta name="robots" content="noindex"/.test(html);
    if ((canonical === undefined) !== hidden)
      throw new Error(`${file}: canonical or noindex is wrong`);
    return canonical;
  })
  .filter((url) => url !== undefined)
  .sort();
if (urls.length < 15)
  throw new Error(`Only ${urls.length} pages can be indexed, is this the preview build?`);
writeFileSync(
  join(root, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`,
);
console.log(`sitemap.xml: ${urls.length} pages`);
