// Build ke waqt har page ke liye alag HTML (sahi title/description/OG tags ke saath),
// sitemap.xml aur robots.txt banata hai — taa ke Google, WhatsApp aur Facebook ko
// JavaScript chalaye baghair bhi har page ki sahi info mile.
import fs from 'node:fs';
import path from 'node:path';
import {
  SITE_URL, GOOGLE_SITE_VERIFICATION, DEFAULT_DESCRIPTION, DEFAULT_IMAGE,
  pages, absUrl, formatTitle, pageSchemas, hotelSchema, websiteSchema,
} from './src/data/seo.js';
import { hotel } from './src/data/hotel.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ld = (data, page) =>
  `<script type="application/ld+json"${page ? ' data-page-schema' : ''}>${JSON.stringify(data).replace(/</g, '\u003c')}</script>`;

const START = '<!--seo:start-->';
const END = '<!--seo:end-->';

function headFor(page) {
  const title = formatTitle(page.title);
  const description = page.description ?? DEFAULT_DESCRIPTION;
  const url = absUrl(page.path);
  const image = page.image ?? DEFAULT_IMAGE;
  return [
    START,
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${esc(hotel.name)}" />`,
    `<meta property="og:locale" content="en_PK" />`,
    `<meta property="og:type" content="${page.type ?? 'website'}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:alt" content="${esc(hotel.name)}" />`,
    page.published ? `<meta property="article:published_time" content="${page.published}" />` : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    ld(hotelSchema),
    ld(websiteSchema),
    ...pageSchemas(page).map((d) => ld(d, true)),
    END,
  ].filter(Boolean).join('\n    ');
}

const sitemap = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages.map((p) =>
    `  <url>\n    <loc>${absUrl(p.path)}</loc>\n    <lastmod>${p.lastmod ?? today}</lastmod>\n` +
    `    <changefreq>${p.changefreq ?? 'monthly'}</changefreq>\n    <priority>${p.priority ?? '0.7'}</priority>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
};

const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

export default function seoPlugin() {
  let outDir = 'dist';
  return {
    name: 'pak-heritage-seo',
    configResolved(cfg) { outDir = path.resolve(cfg.root, cfg.build.outDir); },
    transformIndexHtml(html) {
      return html.replace('<!--seo-->', headFor(pages[0]));
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;
      const base = fs.readFileSync(indexPath, 'utf8');
      const block = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
      for (const page of pages) {
        if (page.path === '/') continue;
        const file = path.join(outDir, page.path, 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, base.replace(block, headFor(page)));
      }
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap());
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robots());
    },
  };
}
