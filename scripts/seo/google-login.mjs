// One-time Google sign-in for the SEO scripts. Read-only access to Search Console and Analytics.
// Uses the OAuth client in .env.local and saves the token outside this repo, in ~/.mr2labs.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { google } from 'googleapis';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local', quiet: true });
const { GOOGLE_CLIENT_ID: id, GOOGLE_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) { console.error('GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET is missing from .env.local'); process.exit(1); }

// This redirect is already registered for the Calendar login (see scripts/get-token.mjs).
const REDIRECT = 'http://localhost:3000/api/auth/callback';
const SCOPES = ['https://www.googleapis.com/auth/webmasters.readonly', 'https://www.googleapis.com/auth/analytics.readonly'];
const file = path.join(os.homedir(), '.mr2labs', 'google-seo-token.json');
const client = new google.auth.OAuth2(id, secret, REDIRECT);
const state = crypto.randomBytes(24).toString('hex');
const url = client.generateAuthUrl({ access_type: 'offline', prompt: 'consent', scope: SCOPES, state });

const finish = (res, ok, text) => {
  res.writeHead(ok ? 200 : 400, { 'content-type': 'text/plain; charset=utf-8', connection: 'close' });
  res.end(`${text}\nYou can close this tab.`);
  console.log(text);
  process.exitCode = ok ? 0 : 1;
  server.close();
  clearTimeout(timer);
};
const server = http.createServer(async (req, res) => {
  const q = new URL(req.url, REDIRECT);
  if (q.pathname !== '/api/auth/callback' || q.searchParams.get('state') !== state) { res.writeHead(404); return res.end('Not found'); }
  if (q.searchParams.get('error')) return finish(res, false, `Google said: ${q.searchParams.get('error')}`);
  try {
    const { tokens } = await client.getToken(q.searchParams.get('code'));
    const missing = SCOPES.filter((s) => !(tokens.scope || '').split(' ').includes(s));
    if (missing.length) return finish(res, false, 'Both permission boxes must be ticked. Run the command again and tick both.');
    if (!tokens.refresh_token) return finish(res, false, 'Google sent no long-term token. Run the command again.');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify({ refresh_token: tokens.refresh_token }), { mode: 0o600 });
    finish(res, true, 'Connected. Search Console and Analytics are ready.');
  } catch (e) { finish(res, false, `Sign-in failed: ${e.message}`); }
});
server.on('error', (e) => { console.error(e.code === 'EADDRINUSE' ? 'Port 3000 is busy. Stop your dev server, then run this again.' : e.message); process.exit(1); });
const timer = setTimeout(() => { console.error('No sign-in after 10 minutes. Run the command again.'); process.exit(1); }, 600000);
server.listen(3000, 'localhost', () => {
  console.log(`Opening Google in your browser. If it does not open, visit:\n\n${url}\n`);
  if (!process.argv.includes('--no-open')) spawn('rundll32', ['url.dll,FileProtocolHandler', url], { stdio: 'ignore' }).on('error', () => {});
});
