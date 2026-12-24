// Checks every sitemap URL. Usage: node scripts/seo/health.mjs [origin]
// Pass http://localhost:3000 to check a local build. Writes seo/data/health.json.
import fs from 'node:fs';
import * as cheerio from 'cheerio';

const SITE = 'https://mr2labs.com';
const origin = (process.argv[2] || SITE).replace(/\/$/, '');
const started = Date.now();
const get = (url, opts = {}) => fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'site-health-check' }, ...opts });
const clean = (u) => u.replace(/[#?].*$/, '').replace(/\/$/, '') || '/';

async function pool(items, size, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: size }, async () => { while (i < items.length) await fn(items[i++]); }));
}

const map = await get(`${origin}/sitemap.xml`);
if (map.status !== 200) { console.error(`Sitemap returned ${map.status}`); process.exit(1); }
const urls = [...(await map.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const issues = [];
const add = (type, url, detail = '') => issues.push({ type, url, detail });
const pages = new Map();
const links = new Map();

await pool(urls, 6, async (url) => {
  const p = clean(url.replace(SITE, ''));
  try {
    const t = Date.now();
    const res = await get(origin + p);
    const html = await res.text();
    const ms = Date.now() - t;
    if (res.status !== 200) return add('status', p, `${res.status} ${res.headers.get('location') || ''}`);
    const $ = cheerio.load(html);
    const page = {
      title: $('title').first().text().trim(), description: $('meta[name="description"]').attr('content')?.trim() || '',
      canonical: $('link[rel="canonical"]').attr('href') || '', h1: $('h1').length, ms,
    };
    pages.set(p, page);
    if (/noindex/i.test($('meta[name="robots"]').attr('content') || '') || /noindex/i.test(res.headers.get('x-robots-tag') || '')) add('noindex in sitemap', p);
    if (!page.title) add('missing title', p);
    if (!page.description) add('missing description', p);
    if (!page.canonical) add('missing canonical', p);
    else if (clean(page.canonical.replace(SITE, '')) !== p) add('canonical elsewhere', p, page.canonical);
    if (page.h1 !== 1) add('h1 count', p, String(page.h1));
    if (ms > 3000) add('slow response', p, `${ms} ms`);
    $('a[href]').each((_, a) => {
      const href = $(a).attr('href').replace(SITE, '') || '/';
      if (!href.startsWith('/') || href.startsWith('//')) return;
      const to = clean(href);
      if (to === p) return;
      if (!links.has(to)) links.set(to, new Set());
      links.get(to).add(p);
    });
    $('script,style,noscript,nav,footer').remove();
    const words = $('body').text().split(/\s+/).filter(Boolean).length;
    if (words < 120) add('little text in server HTML', p, `${words} words`);
  } catch (e) { add('request failed', p, e.message); }
});

for (const field of ['title', 'description']) {
  const seen = new Map();
  for (const [p, v] of pages) if (v[field]) seen.set(v[field], [...(seen.get(v[field]) || []), p]);
  for (const [v, list] of seen) if (list.length > 1) add(`duplicate ${field}`, list.join(', '), v);
}
for (const p of pages.keys()) if (p !== '/' && !links.has(p)) add('orphan page', p);
// Link targets outside the sitemap. Skips /api (requests can have side effects) and Cloudflare's own /cdn-cgi.
await pool([...links.keys()].filter((p) => !pages.has(p) && !p.startsWith('/api') && !p.startsWith('/cdn-cgi')), 6, async (p) => {
  try {
    const res = await get(origin + p, { method: 'HEAD' });
    if (res.status >= 400) add('broken link', p, `${res.status}, linked from ${[...links.get(p)].slice(0, 3).join(', ')}`);
    else if (res.status === 301 || res.status === 308) add('link to redirect', p, `to ${res.headers.get('location')}, linked from ${[...links.get(p)].slice(0, 3).join(', ')}`);
  } catch (e) { add('link not checked', p, e.message); }
});

fs.mkdirSync('seo/data', { recursive: true });
fs.writeFileSync('seo/data/health.json', JSON.stringify({ checkedAt: new Date().toISOString(), origin, issues, pages: Object.fromEntries(pages) }, null, 1));
const groups = {};
issues.forEach((i) => (groups[i.type] ||= []).push(i));
console.log(`${pages.size} of ${urls.length} sitemap pages loaded from ${origin} in ${((Date.now() - started) / 1000).toFixed(0)}s, ${issues.length} issues`);
for (const [type, list] of Object.entries(groups)) {
  console.log(`\n${type} (${list.length})`);
  list.slice(0, 8).forEach((i) => console.log(`  ${i.url}${i.detail ? ` -> ${i.detail}` : ''}`));
  if (list.length > 8) console.log(`  ...${list.length - 8} more in seo/data/health.json`);
}
// Exit 1 only for faults that mean the site is down or broken.
process.exitCode = issues.some((i) => ['status', 'request failed', 'noindex in sitemap'].includes(i.type)) ? 1 : 0;
