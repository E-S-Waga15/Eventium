// يعمل بعد vite build: ينشئ dist/<slug>/index.html لكل فعالية بوسوم SEO والمعاينة الصحيحة
// (برامج المشاركة مثل واتساب وفيسبوك لا تنفّذ جافاسكربت، لذلك يجب أن تكون الوسوم في HTML نفسه)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const SITE_URL = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'https://eventium.vercel.app'
).replace(/\/+$/, '');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function main() {
  const { build } = await import('esbuild');
  const out = await build({
    stdin: {
      contents: `export * from './src/lib/mockData'; export * from './src/lib/seoContent';`,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    write: false,
    logLevel: 'silent',
  });
  const code = out.outputFiles[0].text;
  const mod = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
  const { mockEvents, getEventSlug, pageSeo, eventSeo } = mod;

  const template = readFileSync(resolve(dist, 'index.html'), 'utf8');

  const head = ({ title, description, path, image, lang = 'ar' }) => {
    const url = SITE_URL + (path === '/' ? '' : path);
    return `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${esc(url)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="إيفينتيوم" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="${lang === 'ar' ? 'ar_AR' : 'en_US'}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${esc(image)}" />
    `;
  };

  const strip = (html) =>
    html
      .replace(/<title>[\s\S]*?<\/title>/i, '')
      .replace(/<meta\s+(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/gi, '')
      .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');

  const render = (seo) => strip(template).replace('</head>', head(seo) + '</head>');

  const absolute = (img) => {
    if (!img) return `${SITE_URL}/og-image.png`;
    if (img.startsWith('http')) return img;
    if (img.startsWith('/')) return SITE_URL + img;
    return `${SITE_URL}/og-image.png`; // صور base64 لا تصلح للمعاينة
  };

  const urls = ['/'];
  const write = (path, html) => {
    const dir = resolve(dist, path.slice(1));
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'index.html'), html);
  };

  // الصفحات العامة
  for (const key of ['events', 'about']) {
    const p = '/' + key;
    write(p, render({ ...pageSeo[key].ar, path: p, image: `${SITE_URL}/og-image.png` }));
    urls.push(p);
  }
  // صفحة لكل فعالية
  for (const ev of mockEvents) {
    const slug = getEventSlug(ev);
    const { title, description } = eventSeo(ev, 'ar');
    write('/' + slug, render({ title, description, path: '/' + slug, image: absolute(ev.image) }));
    urls.push('/' + slug);
  }
  // الصفحة الرئيسية
  writeFileSync(
    resolve(dist, 'index.html'),
    render({ ...pageSeo.home.ar, path: '/', image: `${SITE_URL}/og-image.png` })
  );

  const sitemap =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${SITE_URL}${u === '/' ? '' : u}</loc></url>`).join('\n') +
    `\n</urlset>\n`;
  writeFileSync(resolve(dist, 'sitemap.xml'), sitemap);
  console.log(`[seo] generated ${urls.length} pages + sitemap for ${SITE_URL}`);
}

main().catch((e) => {
  // لا نكسر النشر إذا فشل التوليد؛ الموقع يعمل بالوسوم الافتراضية
  console.warn('[seo] skipped:', e?.message || e);
});
