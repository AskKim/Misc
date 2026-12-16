#!/usr/bin/env node
// Check one recovery log file before you append it:
//   node logs/check.mjs logs/bo/2026-W51.md
// Fails if the file name is not <YYYY>-W<ww>.md, an entry date is outside that ISO week,
// an email address is present (except GitHub noreply), or a long token-like string is present.
import fs from 'node:fs';
import path from 'node:path';

const file = process.argv[2];
if (!file) {
  console.error('usage: node logs/check.mjs logs/<assistant>/<YYYY-Www>.md');
  process.exit(2);
}
const base = path.basename(file);
const m = /^(\d{4})-W(\d{2})\.md$/.exec(base);
if (!m) {
  console.error(`[logs:check] FAIL — file name must be YYYY-Www.md: ${base}`);
  process.exit(1);
}
const text = fs.readFileSync(file, 'utf8');
const problems = [];

function isoWeek(dateStr) {
  const d = new Date(dateStr + 'T12:00:00Z');
  if (Number.isNaN(d.getTime())) return null;
  const day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day + 3);
  const year = d.getUTCFullYear();
  const first = new Date(Date.UTC(year, 0, 4));
  const fday = (first.getUTCDay() + 6) % 7;
  first.setUTCDate(first.getUTCDate() - fday + 3);
  const week = 1 + Math.round((d - first) / (7 * 86400000));
  return `${year}-W${String(week).padStart(2, '0')}`;
}

const wantedWeek = `${m[1]}-W${m[2]}`;
const dates = [...text.matchAll(/^##\s+(\d{4}-\d{2}-\d{2})\b/gm)].map((x) => x[1]);
if (dates.length === 0) problems.push('no dated entry heading (## YYYY-MM-DD) found');
for (const date of dates) {
  const week = isoWeek(date);
  if (week !== wantedWeek) problems.push(`entry ${date} is in ${week}, not ${wantedWeek}`);
}

const emails = [...text.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)]
  .map((x) => x[0])
  .filter((email) => !email.endsWith('@users.noreply.github.com'));
if (emails.length > 0) problems.push(`email address not allowed: ${emails.join(', ')}`);

const tokenPatterns = [
  /\bgh[pousr]_[A-Za-z0-9]{20,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g,
  /\bsk-[A-Za-z0-9_-]{20,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g,
  /\b[A-Fa-f0-9]{64,}\b/g,
  /\b[A-Za-z0-9_-]{80,}\b/g,
];
for (const pattern of tokenPatterns) {
  const hits = [...text.matchAll(pattern)].map((x) => x[0]);
  if (hits.length > 0) problems.push(`long token-like string found: ${hits.map((h) => h.slice(0, 8) + '…').join(', ')}`);
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`[logs:check] FAIL — ${problem}`);
  process.exit(1);
}
console.log(`[logs:check] PASS — ${file} is in ${wantedWeek} and clean.`);
