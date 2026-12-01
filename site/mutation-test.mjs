#!/usr/bin/env node
// Mutation test for site/check.mjs. No dependencies. Usage: node site/mutation-test.mjs
// Each case breaks a temporary copy of index.html in one way; check.mjs must exit 1
// and print the FAIL line named in `expect`. The real index.html is never modified.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const base = readFileSync(join(here, 'index.html'), 'utf8');
const QUOTE = '「我个人用了Grok Bot后发现自己可以更容易想到哪些事情可以交给AI做，相比只有一个全能的AI的时候那种无从下手的感觉」';
const PLACEHOLDER = '[缺 Tony 亲历引语 — 待 Tony 本人确认]';

function once(s, from, to) {
  if (s.split(from).length !== 2) throw new Error(`mutation anchor not unique: ${from.slice(0, 40)}`);
  return s.replace(from, to);
}

const cases = [
  { name: 'missing quote', expect: 'Tony quote appears exactly once',
    mutate: s => once(s, `"text": ${JSON.stringify(QUOTE)}`, '"text": ""') },
  { name: 'duplicated quote', expect: 'Tony quote appears exactly once',
    mutate: s => once(s, '这一节有两层证据，必须分开看：', '这一节有两层证据，必须分开看：' + QUOTE) },
  { name: 'placeholder comes back', expect: 'placeholder string appears 0 times',
    mutate: s => once(s, '这一节有两层证据，必须分开看：', PLACEHOLDER + '这一节有两层证据，必须分开看：') },
  { name: 'external src', expect: 'no http(s) URL in any src attribute',
    mutate: s => once(s, '<div id="app">', '<div id="app"><img src="https://example.com/x.png">') },
  { name: 'empty date', expect: 'every source has label, https URL and date/undated',
    mutate: s => once(s, '"date": "2026-11-04"', '"date": ""') },
  { name: 'uncited source', expect: 'every registered source is cited at least once',
    mutate: s => once(once(s, '比如 Dify 的客服教程：一个固定的问题分类节点先分流，一支返回预设答复，另一支走检索加生成。[[difyCS]] ', ''),
      '聊天人设前端 + 固定分类分支 Workflow [[difyCS]]', '聊天人设前端 + 固定分类分支 Workflow') },
  { name: 'fallback drift', expect: 'no-JS fallback headings match JSON',
    mutate: s => once(s, 'data-fb="part3.title">三种', 'data-fb="part3.title">四种') },
];

const dir = mkdtempSync(join(tmpdir(), 'mbti-mut-'));
let bad = 0;
const clean = spawnSync(process.execPath, [join(here, 'check.mjs')], { encoding: 'utf8' });
console.log(`${clean.status === 0 ? 'PASS' : 'FAIL'}  unmutated index.html passes check.mjs (exit ${clean.status})`);
if (clean.status !== 0) bad++;
for (const c of cases) {
  const f = join(dir, c.name.replace(/\W+/g, '-') + '.html');
  writeFileSync(f, c.mutate(base));
  const r = spawnSync(process.execPath, [join(here, 'check.mjs'), f], { encoding: 'utf8' });
  const hit = r.stdout.split('\n').find(l => l.startsWith('FAIL') && l.includes(c.expect));
  const ok = r.status === 1 && !!hit;
  if (!ok) bad++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  mutation "${c.name}" caught (exit ${r.status}) — ${hit ? hit.slice(0, 110) : 'expected FAIL line missing'}`);
}
rmSync(dir, { recursive: true, force: true });
console.log(bad ? `\n${bad} mutation case(s) not caught` : `\nAll ${cases.length} mutations caught`);
process.exit(bad ? 1 : 0);
