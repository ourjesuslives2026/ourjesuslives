// Post-build SEO step: runs after `vite build`.
//
//  1. Writes a static copy of index.html for every route (dist/<route>/index.html)
//     with that route's own <title>, description, canonical, Open Graph /
//     Twitter tags, <html lang> and JSON-LD. Crawlers and link previews that don't
//     run JavaScript (WhatsApp, Facebook, Bing, …) therefore see the right tags —
//     this matters for the Malayalam / Tamil / Hindi pages. Vercel serves a real
//     file before falling back to the SPA rewrite, so no config change is needed.
//  2. Generates sitemap.xml  from the same data.
//
// Tags carry `data-seo-static`; <Seo /> removes them after hydration to avoid duplicates.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, getAllEntries, buildMeta } from '../src/seo/seoData.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const START = '<!--seo:start-->';
const END = '<!--seo:end-->';

const esc = s =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headBlock(entry) {
  const m = buildMeta(entry);
  const S = 'data-seo-static';
  const lines = [
    `<title>${esc(m.title)}</title>`,
    `<meta ${S} name="description" content="${esc(m.description)}" />`,
    `<meta ${S} name="robots" content="${m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    `<link ${S} rel="canonical" href="${m.canonical}" />`,
    `<meta ${S} property="og:type" content="website" />`,
    `<meta ${S} property="og:site_name" content="Our Jesus Lives Ministries" />`,
    `<meta ${S} property="og:url" content="${m.canonical}" />`,
    `<meta ${S} property="og:title" content="${esc(m.title)}" />`,
    `<meta ${S} property="og:description" content="${esc(m.description)}" />`,
    `<meta ${S} property="og:image" content="${m.image}" />`,
    `<meta ${S} property="og:image:width" content="1200" />`,
    `<meta ${S} property="og:image:height" content="630" />`,
    `<meta ${S} property="og:locale" content="${m.locale}" />`,
    `<meta ${S} name="twitter:card" content="summary_large_image" />`,
    `<meta ${S} name="twitter:title" content="${esc(m.title)}" />`,
    `<meta ${S} name="twitter:description" content="${esc(m.description)}" />`,
    `<meta ${S} name="twitter:image" content="${m.image}" />`,
  ];
  if (m.jsonLd) {
    // "<" is escaped so the JSON can never close the script tag early.
    lines.push(`<script ${S} type="application/ld+json">${m.jsonLd.replace(/</g, '\\u003c')}</script>`);
  }
  return { m, html: lines.map(l => `    ${l}`).join('\n') };
}

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes(START) || !template.includes(END)) {
  throw new Error(`seo-postbuild: ${START} / ${END} markers missing from dist/index.html (did the build strip comments?)`);
}

function render(entry) {
  const { m, html } = headBlock(entry);
  const before = template.slice(0, template.indexOf(START));
  const after = template.slice(template.indexOf(END) + END.length);
  const out = `${before}${START}\n${html}\n    ${END}${after}`;
  return out.replace(/<html lang="[^"]*"/, `<html lang="${m.lang}"`);
}

const entries = getAllEntries();
for (const entry of entries) {
  const file =
    entry.path === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, entry.path.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(entry));
}

// ── sitemap.xml ─────────────────────────────────────────────────────────────
const urls = entries.map(e => {
  const m = buildMeta(e);
  return `  <url>\n    <loc>${m.canonical}</loc>\n  </url>`;
});
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  `${urls.join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
// Keep the committed copy in public/ in step too (served by the dev server).
fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemap);

console.log(`seo-postbuild: wrote ${entries.length} static pages + sitemap.xml for ${SITE}`);
