// Decides whether committed SEO work may go live without the owner's review.
// Usage: node scripts/seo/guard.mjs [base]   Exit 0 = SAFE, 1 = NEEDS REVIEW.
import { execFileSync } from 'node:child_process';

const base = process.argv[2] || 'origin/master';
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 5e7 });
const MAX_FILES = 6;
const MAX_LINES = 80;
const ALLOWED = [/^src\/app\/(?:[^/]+\/)*(?:page|layout)\.(?:js|tsx)$/, /^public\/posts\/[^/]+\.md$/, /^public\/llms\.txt$/];
const BLOCKED = [/^src\/app\/(?:admin|api|login|book|pricing|privacy|white-label|testimonials)\//, /^src\/app\/case-studies\//];
const SENSITIVE = [
  [/[$€£]\s?\d|\b(?:USD|LKR)\b|\bpric(?:e|es|ing)\b/i, 'price'],
  [/\b\d+\s?%/, 'percentage'],
  [/\b(?:48|72)\b|\bhours?\b|guarantee/i, 'delivery promise'],
  [/noindex|robots|canonical|redirect|\bindex\s*:/i, 'indexing or redirect control'],
  [/knight\s*graphics|white-?label|testimonial|\bclients?\b/i, 'client or partner claim'],
  [/<script|dangerouslySetInnerHTML|\beval\(|process\.env|\bfetch\(|^.\s*import\s|\brequire\(/i, 'code or script'],
];

const reasons = [];
if (git('status', '--porcelain', '--untracked-files=no').trim()) reasons.push('there are uncommitted changes');
const files = git('diff', '--no-renames', '--name-status', `${base}...HEAD`).trim().split('\n').filter(Boolean).map((l) => l.split('\t'));
if (!files.length) reasons.push('no committed changes to check');
if (files.length > MAX_FILES) reasons.push(`${files.length} files changed, limit is ${MAX_FILES}`);
for (const [status, file] of files) {
  if (status !== 'M') reasons.push(`${file} is added or deleted, not edited`);
  if (!ALLOWED.some((r) => r.test(file)) || BLOCKED.some((r) => r.test(file))) reasons.push(`${file} is not on the safe list`);
}
const changed = git('diff', '--no-renames', '--unified=0', `${base}...HEAD`).split('\n').filter((l) => /^[+-]/.test(l) && !/^(?:\+\+\+ |--- )/.test(l));
if (changed.length > MAX_LINES) reasons.push(`${changed.length} lines changed, limit is ${MAX_LINES}`);
for (const [pattern, label] of SENSITIVE) {
  const hit = changed.find((l) => pattern.test(l));
  if (hit) reasons.push(`touches a ${label}: ${hit.trim().slice(0, 120)}`);
}
console.log(reasons.length ? `NEEDS REVIEW\n- ${reasons.join('\n- ')}` : `SAFE: ${files.length} files, ${changed.length} lines`);
process.exitCode = reasons.length ? 1 : 0;
