#!/usr/bin/env node
// Headless-Chrome check for site/index.html over CDP. No dependencies (Node >= 22 for global WebSocket).
// Usage: node site/browser-check.mjs [path-to-chrome]
// Writes screenshots to site/shots/. Exits 1 on any failure.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pageUrl = pathToFileURL(join(here, 'index.html')).href;
const shots = join(here, 'shots');
mkdirSync(shots, { recursive: true });
const CHROME = process.argv[2] || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9300 + Math.floor(Math.random() * 500);
const PLACEHOLDER = '[缺 Tony 亲历引语 — 待 Tony 本人确认]';
const TONY_QUOTE = '「我个人用了Grok Bot后发现自己可以更容易想到哪些事情可以交给AI做，相比只有一个全能的AI的时候那种无从下手的感觉」';

const profile = mkdtempSync(join(tmpdir(), 'mbti-chrome-'));
const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', 'about:blank',
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let failed = 0;
const check = (name, ok, detail = '') => { if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`); };

async function cdp() {
  let info;
  for (let i = 0; i < 50 && !info; i++) {
    try { info = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); } catch { await sleep(200); }
  }
  const ws = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  let id = 0; const pending = new Map(); const listeners = [];
  ws.addEventListener('message', e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
    else listeners.forEach(l => l(m));
  });
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    const msg = { id: ++id, method, params }; if (sessionId) msg.sessionId = sessionId;
    pending.set(msg.id, { res, rej }); ws.send(JSON.stringify(msg));
  });
  return { send, on: l => listeners.push(l), close: () => ws.close() };
}

// Runs in the page: WCAG contrast of every visible text-bearing element against its effective background.
const CONTRAST_FN = `(() => {
  const parse = c => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const blend = (top, bot) => ({ r: top.r * top.a + bot.r * (1 - top.a), g: top.g * top.a + bot.g * (1 - top.a), b: top.b * top.a + bot.b * (1 - top.a), a: 1 });
  const bgOf = el => { const stack = []; for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const c = parse(getComputedStyle(n).backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; } } let bg = { r: 255, g: 255, b: 255, a: 1 }; for (let i = stack.length - 1; i >= 0; i--) bg = blend(stack[i], bg); return bg; };
  const opac = el => { let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
  const ratio = el => { const fg = parse(getComputedStyle(el).color), bg = bgOf(el); const f = blend(fg, bg); const a = lum(f), b = lum(bg); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); };
  const out = [];
  document.querySelectorAll('body *').forEach(el => {
    if (el.closest('svg, template, script, style, noscript')) return;
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!own) return;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height || getComputedStyle(el).visibility === 'hidden') return;
    out.push({ sel: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : ''), text: el.textContent.trim().slice(0, 24), ratio: +ratio(el).toFixed(2), opacity: +opac(el).toFixed(2), color: getComputedStyle(el).color, bg: (({r,g,b}) => 'rgb(' + [r,g,b].map(Math.round).join(', ') + ')')(bgOf(el)) });
  });
  return out;
})()`;

async function main() {
  const c = await cdp();
  const { targetId } = await c.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await c.send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => c.send(m, p, sessionId);
  const requests = [], errors = [];
  c.on(m => {
    if (m.sessionId !== sessionId) return;
    if (m.method === 'Network.requestWillBeSent') requests.push(m.params.request.url);
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'assert'].includes(m.params.type)) errors.push(m.params.args.map(a => a.value ?? a.description).join(' '));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(m.params.entry.text);
  });
  await Promise.all(['Page.enable', 'Network.enable', 'Runtime.enable', 'Log.enable'].map(m => s(m)));
  const evalJS = async expr => (await s('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;

  for (const width of [1280, 360]) {
    console.log(`\n== viewport ${width}px ==`);
    requests.length = 0; errors.length = 0;
    await s('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await s('Page.navigate', { url: pageUrl });
    for (let i = 0; i < 50 && (await evalJS('document.readyState')) !== 'complete'; i++) await sleep(100);
    await sleep(400);

    check('network: document only', requests.length === 1 && requests[0] === pageUrl, `${requests.length} request(s): ${requests.join(', ')}`);
    const geo = await evalJS('({ sw: document.documentElement.scrollWidth, vw: window.innerWidth, h: document.documentElement.scrollHeight })');
    check('scrollWidth equals viewport', geo.sw === geo.vw, `scrollWidth=${geo.sw} innerWidth=${geo.vw}`);
    const text = await evalJS('document.body.innerText');
    check('innerText contains the Tony quote exactly once', text.split(TONY_QUOTE).length - 1 === 1);
    check('innerText does not contain the placeholder', !text.includes(PLACEHOLDER));
    const tq = await evalJS(`(() => { const el = document.querySelector('.tony-quote .tq-text'); if (!el) return null;
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      return { w: Math.round(r.width), h: Math.round(r.height), display: cs.display, vis: cs.visibility }; })()`);
    check('Tony quote element visible', !!tq && tq.w > 0 && tq.h > 0 && tq.display !== 'none' && tq.vis === 'visible', JSON.stringify(tq));
    check('cards rendered from JSON', (await evalJS('document.querySelectorAll(".card .sprite").length')) === 4);
    const well = await evalJS('(() => { const r = document.querySelector(".well").getBoundingClientRect(); return r.width + "x" + r.height; })()');
    check('portrait well is 104x104', well === '104x104', well);

    const all = await evalJS(CONTRAST_FN);
    const low = all.filter(x => x.ratio < 4.5);
    const dim = all.filter(x => x.opacity < 1);
    check(`all ${all.length} text elements >= 4.5:1 (default state)`, low.length === 0, low.map(x => `${x.sel} "${x.text}" ${x.ratio}`).join('; '));
    check('no readable text below opacity 1', dim.length === 0, dim.map(x => x.sel).join(', '));
    const pick = sel => all.filter(x => x.sel.startsWith(sel));
    const minOf = arr => arr.length ? Math.min(...arr.map(x => x.ratio)) : NaN;
    const muted = [['.cite (muted)', 'span.cite'], ['.cite a (muted link)', 'a'], ['.kicker (muted)', 'p.kicker'], ['.bridge-note (muted)', 'p.bridge-note'], ['.pane .tools (muted)', 'p.tools']];
    for (const [label, sel] of muted) {
      const items = label.includes('link') ? all.filter(x => x.sel === 'a' && x.color === 'rgb(104, 98, 92)') : pick(sel);
      if (items.length) console.log(`      ${label}: min ${minOf(items)} (${items[0].color} on ${items.find(x => x.ratio === minOf(items)).bg})`);
    }
    const tqRatios = all.filter(x => /^(blockquote\.tq-text|span\.tq-label|figcaption)/.test(x.sel));
    check(`Tony quote text contrast >= 4.5 (${tqRatios.map(x => x.sel + ' ' + x.ratio).join(', ')})`, tqRatios.length >= 3 && tqRatios.every(x => x.ratio >= 4.5 && x.opacity === 1));
    console.log(`      lowest text ratio on page: ${minOf(all)} (${all.find(x => x.ratio === minOf(all)).sel})`);

    if (width === 1280) {
      await shot(s, 'desktop-1280-full.png', geo);
    } else {
      await shot(s, 'phone-360-full.png', geo);
      await shot(s, 'phone-360-top.png', { ...geo, h: 1600 });
      const qy = await evalJS(`Math.max(0, Math.round(document.querySelector('.tony-quote').getBoundingClientRect().top + scrollY - 120))`);
      const { data } = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: qy, width: 360, height: 900, scale: 1 } });
      writeFileSync(join(shots, 'phone-360-tony-quote.png'), Buffer.from(data, 'base64'));
      console.log('      saved shots/phone-360-tony-quote.png');
    }

    for (const target of ['agent', 'spec', 'flow']) {
      await evalJS(`document.querySelector('.filters button[data-target="${target}"]').click()`);
      await sleep(250);
      const st = await evalJS(`(() => {
        const btn = document.querySelector('.filters button[data-target="${target}"]');
        const pane = document.querySelector('.pane.on');
        const offPanes = [...document.querySelectorAll('.pane:not(.on)')];
        return { pressed: btn.getAttribute('aria-pressed'), pane: pane && pane.dataset.p, cells: document.querySelectorAll('td.on').length,
                 paneOpacity: pane && getComputedStyle(pane).opacity, offOpacity: offPanes.map(p => getComputedStyle(p).opacity) };
      })()`);
      const after = await evalJS(CONTRAST_FN);
      const selectedText = await evalJS(`(${CONTRAST_FN.replace(/document\.querySelectorAll\('body \*'\)/, "document.querySelectorAll('.pane.on *, td.on, th.on, button[aria-pressed=\"true\"]')")})`);
      const lowAfter = after.filter(x => x.ratio < 4.5), dimAfter = after.filter(x => x.opacity < 1);
      check(`scenario "${target}": selected (pressed=${st.pressed}, pane=${st.pane}, ${st.cells} cells), panes opacity ${st.paneOpacity}/${st.offOpacity.join('/')}`,
        st.pressed === 'true' && st.pane === target && st.cells === 4 && st.paneOpacity === '1' && st.offOpacity.every(o => o === '1'));
      check(`scenario "${target}": selected-state text min ${minOf(selectedText)} >= 4.5; whole page min ${minOf(after)}; dimmed text ${dimAfter.length}`,
        minOf(selectedText) >= 4.5 && lowAfter.length === 0 && dimAfter.length === 0,
        lowAfter.map(x => `${x.sel} ${x.ratio}`).join('; '));
      if (width === 1280 && target === 'spec') {
        const box = await evalJS(`(() => { const r = document.getElementById('paradigm-diagram').getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height }; })()`);
        const { data } = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: box.x, y: box.y - 10, width: box.w, height: box.h + 20, scale: 1 } });
        writeFileSync(join(shots, 'desktop-1280-scenario-spec.png'), Buffer.from(data, 'base64'));
        console.log('      saved shots/desktop-1280-scenario-spec.png');
      }
    }
    check('console: no errors', errors.length === 0, errors.join(' | '));
    check('network after interactions: still document only', requests.length === 1, `${requests.length}`);
  }
  await c.send('Target.closeTarget', { targetId });
  c.close();
}

async function shot(s, name, geo) {
  const { data } = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: geo.vw, height: geo.h, scale: 1 } });
  writeFileSync(join(shots, name), Buffer.from(data, 'base64'));
  console.log(`      saved shots/${name} (${geo.vw}x${geo.h})`);
}

main().catch(e => { failed++; console.error(e); }).finally(() => {
  chrome.kill(); setTimeout(() => { try { rmSync(profile, { recursive: true, force: true }); } catch {} }, 500);
  console.log(failed ? `\n${failed} check(s) FAILED` : '\nAll browser checks passed');
  process.exitCode = failed ? 1 : 0;
});
