#!/usr/bin/env node
// Static checks for site/index.html. No dependencies. Usage: node site/check.mjs [path/to/index.html]
// The optional path is used by site/mutation-test.mjs to check deliberately broken copies.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const file = process.argv[2] ? resolve(process.argv[2]) : join(here, 'index.html');
const raw0 = readFileSync(file, 'utf8');
// Structural checks run on the markup with HTML comments removed (comments mention tag names);
// the Q4 and external-URL checks below also run on the raw file.
const html = raw0.replace(/<!--[\s\S]*?-->/g, '');

const PLACEHOLDER = '[缺 Tony 亲历引语 — 待 Tony 本人确认]';
// Tony confirmed the Open Q4 quote ("是原话，可用", item 7 e186, 2026-12-02). It must appear exactly once,
// verbatim, as the rendered §2.2 pull-quote; the old pending placeholder must be gone.
const TONY_QUOTE = '「我个人用了Grok Bot后发现自己可以更容易想到哪些事情可以交给AI做，相比只有一个全能的AI的时候那种无从下手的感觉」';
const SIZE_LIMIT = 300 * 1024;

let failed = 0;
function check(name, ok, detail = '') {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
}

// 1. No external resource loads: src=, stylesheet/preload/icon href, @import, url().
const extSrc = [...html.matchAll(/\bsrc\s*=\s*["']?\s*(https?:)?\/\//gi)].map(m => m[0]);
check('no http(s) URL in any src attribute', extSrc.length === 0, extSrc.join(', '));
const linkTags = [...html.matchAll(/<link\b[^>]*>/gi)].map(m => m[0]);
const extLinks = linkTags.filter(t => /href\s*=\s*["']?\s*(https?:)?\/\//i.test(t));
check('no <link> (stylesheet/preload/icon) to an http(s) URL', extLinks.length === 0, extLinks.join(', '));
const imports = [...html.matchAll(/@import\b[^;]*/gi)].map(m => m[0]).filter(s => /(https?:)?\/\//i.test(s));
check('no @import of an http(s) URL', imports.length === 0, imports.join(', '));
const urls = [...html.matchAll(/url\(\s*["']?\s*([^)"'\s]+)/gi)].map(m => m[1]).filter(u => /^(https?:)?\/\//i.test(u));
check('no url() pointing at http(s)', urls.length === 0, urls.join(', '));
const scripts = [...html.matchAll(/<script\b[^>]*>/gi)].map(m => m[0]).filter(t => /\bsrc\s*=/i.test(t));
check('no external <script src>', scripts.length === 0, scripts.join(', '));

// 2. CSP meta present and strict.
const csp = html.match(/<meta\s+http-equiv=["']Content-Security-Policy["']\s+content="([^"]+)"/i);
check('CSP meta present', !!csp);
check("CSP starts with default-src 'none'", !!csp && /^\s*default-src 'none'/.test(csp[1]), csp ? csp[1] : '');

// 3. Content JSON parses.
const jsonMatch = html.match(/<script type="application\/json" id="content">([\s\S]*?)<\/script>/);
check('content JSON block present', !!jsonMatch);
let C = null;
try { C = JSON.parse(jsonMatch[1]); check('content JSON parses', true, `${jsonMatch[1].length} chars`); }
catch (e) { check('content JSON parses', false, e.message); }
const jsonCount = (html.match(/<script type="application\/json"/g) || []).length;
check('exactly one JSON data block', jsonCount === 1, `found ${jsonCount}`);

// 4. Tony quote: confirmed, verbatim, exactly once, rendered; placeholder gone.
const phTotal = raw0.split(PLACEHOLDER).length - 1;
check('placeholder string appears 0 times', phTotal === 0, `count=${phTotal}`);
check('no PENDING styling/markup left', !/class="pending"|\.pending\b|--pending-|PENDING/.test(raw0));
const qTotal = raw0.split(TONY_QUOTE).length - 1;
check('Tony quote appears exactly once in the file (count=1)', qTotal === 1, `count=${qTotal}`);
const t = C?.tonyQuote;
check('tonyQuote is TONY_CONFIRMED, confirmation recorded, text verbatim, attribution 托尼亲历',
  t?.status === 'TONY_CONFIRMED' && t?.confirmation === 'Tony, item 7 e186, 2026-12-02' && t?.text === TONY_QUOTE && t?.attribution === '托尼亲历');
const rendererSrc = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
const blockUsed = (C?.part2?.sections || []).some(sec => sec.blocks.some(b => b.type === 'tonyQuote'));
check('quote is rendered, not hidden (a §2.2 block uses it; renderer emits C.tonyQuote.text; no hide flag)',
  blockUsed && /esc\(T\.text\)/.test(rendererSrc) && /C\.tonyQuote/.test(rendererSrc) && !('render' in (t || {})) &&
  !/\.tony-quote[^{]*\{[^}]*(display:\s*none|visibility:\s*hidden|opacity:\s*0)/.test(html));

// 5. Every source entry has a URL and a date (or explicit "undated" + checked date).
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const sources = C?.sources ?? {};
const bad = Object.entries(sources).filter(([, s]) =>
  !/^https:\/\//.test(s.url || '') || !s.label ||
  !(DATE.test(s.date || '') || (s.date === 'undated' && DATE.test(s.checked || C.meta.checked || ''))));
check(`every source has label, https URL and date/undated (${Object.keys(sources).length} sources)`, bad.length === 0, bad.map(([k]) => k).join(', '));
const undated = Object.entries(sources).filter(([, s]) => s.date === 'undated').map(([k]) => k);
console.log(`      undated (labelled "未注日期 · <checked> 查"): ${undated.join(', ')}`);

// 6. Link hygiene inside the copy: no raw links, every token resolves, every source is used and listed.
const raw = JSON.stringify(C);
check('no raw <a>/href inside content copy (links go through the sources registry)', !/<a\b|href=/i.test(raw.replace(/"url":"[^"]*"/g, '')));
const ids = new Set();
for (const m of raw.matchAll(/\[\[([^\]]+)\]\]/g)) m[1].split(';').forEach(t => ids.add(t.split('|')[0]));
for (const m of raw.matchAll(/\{\{([^}|]+)\|/g)) ids.add(m[1]);
C.cards.forEach(c => c.fact.sources.forEach(s => ids.add(s.id)));
for (const m of raw.matchAll(/"by":"([^"]+)"/g)) ids.add(m[1]);
const unknown = [...ids].filter(id => !(id in sources));
check('every citation token points at a known source', unknown.length === 0, unknown.join(', '));
const uncited = Object.keys(sources).filter(k => !ids.has(k));
check('every registered source is cited at least once in the copy', uncited.length === 0, uncited.join(', '));
const listed = new Set(C.sourcesSection.groups.flatMap(g => g.ids));
const unlisted = Object.keys(sources).filter(k => !listed.has(k));
check('every source appears in the sources list', unlisted.length === 0, unlisted.join(', '));

// 7. No-JS fallback headings stay in sync with the JSON.
const fb = [...html.matchAll(/data-fb="([^"]+)">([^<]*)</g)];
const drift = fb.filter(([, path, text]) => path.split('.').reduce((o, k) => o?.[k], C) !== text);
check(`no-JS fallback headings match JSON (${fb.length} headings)`, fb.length >= 3 && drift.length === 0, drift.map(d => d[1]).join(', '));
const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
check('<title> matches meta.title', title === C.meta.title);

// 8. Size.
const size = Buffer.byteLength(raw0);
check(`file size under 300 KB`, size < SIZE_LIMIT, `${size} bytes`);

console.log(failed ? `\n${failed} check(s) FAILED` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
