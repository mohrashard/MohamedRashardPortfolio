// Pulls Search Console and Analytics data into seo/data/ (gitignored). Read-only.
// Sign in once with: node scripts/seo/google-login.mjs (the token is kept in ~/.mr2labs, outside this repo).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { google } from 'googleapis';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local', quiet: true });
const HOST = 'mr2labs.com';
const MEASUREMENT_ID = 'G-3F63E7EG0D'; // same ID as src/app/layout.js
const OUT = 'seo/data';
const REQ = { timeout: 20000 };
const tokenFile = path.join(os.homedir(), '.mr2labs', 'google-seo-token.json');
if (!fs.existsSync(tokenFile)) {
  console.error('Not signed in to Google. The owner must run: node scripts/seo/google-login.mjs');
  process.exit(2);
}
const auth = new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET);
auth.setCredentials({ refresh_token: JSON.parse(fs.readFileSync(tokenFile, 'utf8')).refresh_token });
const day = (ago) => new Date(Date.now() - ago * 864e5).toISOString().slice(0, 10);
// Search Console data lags by about three days.
const ranges = { current: [day(30), day(3)], previous: [day(58), day(31)] };
const why = (e) => {
  const text = e?.response?.data?.error?.message || e.message;
  return /invalid_grant/.test(text) ? 'Google sign-in expired. Run: node scripts/seo/google-login.mjs' : text;
};

async function pool(items, size, fn) {
  const out = [];
  let i = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (i < items.length) { const n = i++; out[n] = await fn(items[n]); }
  }));
  return out;
}

async function searchConsole() {
  const sc = google.searchconsole({ version: 'v1', auth });
  const sites = (await sc.sites.list({}, REQ)).data.siteEntry || [];
  const wanted = [`sc-domain:${HOST}`, `https://${HOST}/`, `https://www.${HOST}/`];
  const siteUrl = wanted.find((w) => sites.some((s) => s.siteUrl === w && s.permissionLevel !== 'siteUnverifiedUser'));
  if (!siteUrl) throw new Error(`This Google account has no access to ${HOST} in Search Console. Sign in with the account that owns it.`);

  const query = async ([startDate, endDate], dimensions) => {
    const rows = [];
    for (let startRow = 0; startRow < 100000; startRow += 25000) {
      const { data } = await sc.searchanalytics.query(
        { siteUrl, requestBody: { startDate, endDate, dimensions, rowLimit: 25000, startRow } }, REQ);
      rows.push(...(data.rows || []));
      if ((data.rows || []).length < 25000) break;
    }
    return rows.map(({ keys = [], ...m }) => ({ ...Object.fromEntries(dimensions.map((d, i) => [d, keys[i]])), ...m }));
  };
  const jobs = {};
  for (const [name, range] of Object.entries(ranges)) {
    jobs[`${name}Totals`] = query(range, []);
    jobs[`${name}Queries`] = query(range, ['query']);
    jobs[`${name}Pages`] = query(range, ['page']);
  }
  jobs.queryPages = query(ranges.current, ['query', 'page']);
  jobs.daily = query(ranges.current, ['date']);
  const result = Object.fromEntries(await Promise.all(Object.entries(jobs).map(async ([k, p]) => [k, await p])));

  const xml = await (await fetch(`https://${HOST}/sitemap.xml`, { signal: AbortSignal.timeout(20000) })).text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const stop = Date.now() + 40000;
  // Least recently checked first. Pages not reached in time keep their last known result.
  const last = new Map((fs.existsSync(`${OUT}/gsc/latest.json`) ? JSON.parse(fs.readFileSync(`${OUT}/gsc/latest.json`, 'utf8')).indexing : []).map((r) => [r.url, r]));
  urls.sort((a, b) => (last.get(a)?.checkedAt || '').localeCompare(last.get(b)?.checkedAt || ''));
  result.indexing = await pool(urls, 16, async (url) => {
    if (Date.now() > stop) return last.get(url) || { url, state: 'not verified', error: 'time limit' };
    try {
      const { data } = await sc.urlInspection.index.inspect({ requestBody: { inspectionUrl: url, siteUrl } }, REQ);
      const r = data.inspectionResult?.indexStatusResult || {};
      return { url, checkedAt: new Date().toISOString(), verdict: r.verdict, state: r.coverageState || 'not verified', lastCrawl: r.lastCrawlTime, googleCanonical: r.googleCanonical };
    } catch (e) { return { url, state: 'not verified', error: why(e) }; }
  });
  return { siteUrl, ranges, ...result };
}

// Finds the property whose web stream uses the site's measurement ID.
async function findProperty() {
  const admin = google.analyticsadmin({ version: 'v1beta', auth });
  const accounts = (await admin.accountSummaries.list({ pageSize: 200 }, REQ)).data.accountSummaries || [];
  const properties = accounts.flatMap((a) => a.propertySummaries || []).map((p) => p.property);
  const streams = await pool(properties, 5, async (parent) => ({
    parent, list: (await admin.properties.dataStreams.list({ parent }, REQ)).data.dataStreams || [],
  }));
  const match = streams.find((s) => s.list.some((d) => d.webStreamData?.measurementId === MEASUREMENT_ID));
  if (!match) throw new Error(`This Google account has no Analytics property for ${MEASUREMENT_ID}.`);
  return match.parent.replace('properties/', '');
}

async function analytics() {
  const ga4 = await findProperty();
  const api = google.analyticsdata({ version: 'v1beta', auth });
  const run = async (dimensions, metrics) => {
    const { data } = await api.properties.runReport({
      property: `properties/${ga4}`,
      requestBody: {
        dateRanges: [{ startDate: '28daysAgo', endDate: 'yesterday' }],
        dimensions: dimensions.map((name) => ({ name })), metrics: metrics.map((name) => ({ name })), limit: '1000',
      },
    }, REQ);
    return (data.rows || []).map((r) => ({
      ...Object.fromEntries(dimensions.map((d, i) => [d, r.dimensionValues[i].value])),
      ...Object.fromEntries(metrics.map((m, i) => [m, Number(r.metricValues[i].value)])),
    }));
  };
  const [channels, landingPages, events] = await Promise.all([
    run(['sessionDefaultChannelGroup'], ['sessions', 'totalUsers', 'engagedSessions']),
    run(['landingPage', 'sessionDefaultChannelGroup'], ['sessions', 'engagedSessions']),
    run(['eventName'], ['eventCount']),
  ]);
  return { property: ga4, period: 'last 28 days', channels, landingPages, events };
}

const [gsc, ga] = await Promise.allSettled([searchConsole(), analytics()]);
const save = (dir, value) => {
  fs.mkdirSync(`${OUT}/${dir}`, { recursive: true });
  const text = JSON.stringify({ fetchedAt: new Date().toISOString(), ...value }, null, 1);
  fs.writeFileSync(`${OUT}/${dir}/latest.json`, text);
  fs.writeFileSync(`${OUT}/${dir}/${day(0)}.json`, text);
};

if (gsc.status === 'fulfilled') {
  const g = gsc.value;
  save('gsc', g);
  const line = (r) => `${r?.clicks || 0} clicks, ${r?.impressions || 0} impressions, position ${r?.position?.toFixed(1) || 'n/a'}`;
  const show = (rows) => rows.slice(0, 25).forEach((r) => console.log(`  ${r.position.toFixed(1)} | ${r.impressions} impr | ${r.clicks} clicks | ${r.query}${r.page ? ` | ${r.page}` : ''}`));
  const byImpr = (rows) => [...rows].sort((a, b) => b.impressions - a.impressions);
  console.log(`SEARCH CONSOLE ${g.ranges.current.join(' to ')}\n  now:    ${line(g.currentTotals[0])}\n  before: ${line(g.previousTotals[0])}`);
  console.log('Top queries:'); show(byImpr(g.currentQueries));
  console.log('Positions 8 to 20:'); show(byImpr(g.queryPages.filter((r) => r.position >= 8 && r.position <= 20)));
  const states = {};
  g.indexing.forEach((r) => { states[r.state] = (states[r.state] || 0) + 1; });
  console.log('Indexing:', states);
  const failed = g.indexing.find((r) => r.error);
  if (failed) console.log('  Some URLs were not verified:', failed.error);
} else console.error('SEARCH CONSOLE FAILED:', why(gsc.reason));

if (ga.status === 'fulfilled') { save('ga4', ga.value); console.log('ANALYTICS last 28 days:'); console.table(ga.value.channels); }
else console.error('ANALYTICS FAILED:', why(ga.reason));
process.exitCode = gsc.status === 'fulfilled' && ga.status === 'fulfilled' ? 0 : 1;
