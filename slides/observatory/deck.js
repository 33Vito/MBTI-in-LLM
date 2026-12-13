/* Who's wearing the suit? — deck runtime. No network, no dependencies. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('nojs');
  root.classList.add('js');

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  var rm = function () { return !!(mq && mq.matches); };

  /* ---------- the four marks (SVG redrawn in slidesMerge-v3.html; motion classes from its CSS) ---------- */
  var RAYS = [[94.0,50.0],[82.4,67.9],[70.4,86.7],[50.0,85.0],[29.2,87.6],[16.2,69.5],[6.0,49.2],[18.5,32.5],[30.1,14.1],[50.0,6.0],[67.9,17.6],[86.7,29.6]];
  var STAR = 'M50 2 C52 30 70 48 98 50 C70 52 52 70 50 98 C48 70 30 52 2 50 C30 48 48 30 50 2 Z';
  var SVG = {
    grok: '<svg class="logo logo-grok" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor"><g class="ring" stroke-width="9"><path d="M77.2 37.3 A30 30 0 0 1 37.3 77.2"/><path d="M22.8 62.7 A30 30 0 0 1 62.7 22.8"/></g><path class="slash" d="M14 86 L87 13" stroke-width="9"/></g></svg>',
    claude: '<svg class="logo logo-claude" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g class="rays" stroke="#D97757" stroke-linecap="round" stroke-width="9">' +
      RAYS.map(function (p) { return '<line x1="50" y1="50" x2="' + p[0] + '" y2="' + p[1] + '"/>'; }).join('') +
      '</g><circle class="core" cx="50" cy="50" r="11" fill="#D97757"/></svg>',
    gemini: '<svg class="logo logo-gemini" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g class="star"><path d="' + STAR + '" fill="#2F7BFF"/><path d="' + STAR + '" fill="#8E7BFF" transform="translate(50 50) scale(.62) translate(-50 -50)"/><path d="' + STAR + '" fill="#C68BF5" transform="translate(50 50) scale(.3) translate(-50 -50)"/></g><path class="glint" d="M86 8 C86.6 13 89 15.4 94 16 C89 16.6 86.6 19 86 24 C85.4 19 83 16.6 78 16 C83 15.4 85.4 13 86 8 Z" fill="#C07CF0"/></svg>',
    gpt: '<svg class="logo logo-gpt" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g class="knot" fill="none" stroke="currentColor" stroke-width="7">' +
      [0, 60, 120, 180, 240, 300].map(function (r) { return '<rect x="43" y="7" width="24" height="36" rx="12" ry="12" transform="rotate(' + r + ' 50 50)"/>'; }).join('') +
      '</g></svg>'
  };
  var NAME = { grok: 'Grok', claude: 'Claude', gemini: 'Gemini', gpt: 'GPT / Codex' };
  var STLABEL = { cli: 'coding seat', chat: 'chat', unk: 'seat not stated', off: 'seat imagined away' };
  var STATES = ['cli', 'chat', 'unk', 'off'];
  function stateOf(mk) { for (var i = 0; i < STATES.length; i++) if (mk.classList.contains(STATES[i])) return STATES[i]; return 'chat'; }
  function labelMark(mk) {
    var st = stateOf(mk);
    mk.setAttribute('aria-label', NAME[mk.dataset.a] + ' mark, ' + STLABEL[st] + (mk.classList.contains('dim') ? ', greyed' : ''));
  }
  function setState(mk, st, animate) {
    if (stateOf(mk) === st) return;
    STATES.forEach(function (s) { mk.classList.remove(s); });
    mk.classList.add(st);
    labelMark(mk);
    if (animate && !rm()) {
      mk.classList.remove('shed'); void mk.offsetWidth; mk.classList.add('shed');
      setTimeout(function () { mk.classList.remove('shed'); }, 750);
    }
  }
  $$('i.mk').forEach(function (mk) {
    mk.innerHTML = SVG[mk.dataset.a];
    mk.setAttribute('role', 'img');
    mk.dataset.st0 = stateOf(mk);
    labelMark(mk);
  });

  /* ---------- split-flap letters ---------- */
  var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function flapClass(ch, i, base) {
    if (ch === '?') return 'gone';
    return ch !== base[i] ? 'chg' : '';
  }
  function setFlaps(el, word, animate) {
    var base = el.dataset.w;
    if (el.children.length !== 4) el.innerHTML = '<span class="flap"></span><span class="flap"></span><span class="flap"></span><span class="flap"></span>';
    el.setAttribute('aria-label', word.replace(/\?/g, ' blank '));
    el.setAttribute('role', 'img');
    var flaps = el.children;
    for (var i = 0; i < 4; i++) {
      (function (f, ch, idx) {
        var final = function () { f.textContent = ch; f.className = 'flap ' + flapClass(ch, idx, base); };
        clearInterval(f._t);
        if (!animate || rm()) { final(); return; }
        var n = 4 + idx * 2;
        f._t = setInterval(function () {
          f.classList.add('half');
          setTimeout(function () {
            f.classList.remove('half'); f.classList.add('back');
            if (--n <= 0) { clearInterval(f._t); final(); }
            else f.textContent = ABC[(Math.random() * 26) | 0];
          }, 80);
        }, 165);
      })(flaps[i], word[i], i);
    }
  }
  function weak(el) {
    var k = el.dataset.weak; if (k == null) return;
    var f = el.children[+k]; if (!f) return;
    f.classList.remove('weak'); void f.offsetWidth; f.classList.add('weak');
  }
  $$('.flaps').forEach(function (el) { setFlaps(el, el.dataset.w, false); weak(el); });

  /* ---------- slides & steps ---------- */
  var slides = $$('.slide');
  var N = slides.length;
  var cur = 0, step = 0, timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearLater() { timers.forEach(clearTimeout); timers = []; }
  function stepsOf(s) { return +(s.dataset.steps || 0); }

  var hooks = {};

  function applyStep(s, k, animate) {
    $$('[data-show]', s).forEach(function (el) { el.classList.toggle('shown', k >= +el.dataset.show); });
    $$('i.mk[data-st1]', s).forEach(function (mk) { setState(mk, k >= 1 ? mk.dataset.st1 : mk.dataset.st0, animate); });
    $$('.flaps[data-w1]', s).forEach(function (el) { setFlaps(el, k >= 1 ? el.dataset.w1 : el.dataset.w, animate); });
    var h = hooks[s.id]; if (h && h.step) h.step(s, k, animate);
    var st = $('#steps'); var n = stepsOf(s);
    st.textContent = n ? 'build ' + k + ' / ' + n : '';
  }
  function enter(s, animate) {
    $$('.flaps:not([data-w1])', s).forEach(function (el) {
      setFlaps(el, el.dataset.w, animate);
      if (el.dataset.weak != null) later(function () { weak(el); }, animate && !rm() ? 900 : 0);
    });
    var h = hooks[s.id]; if (h && h.enter) h.enter(s, animate);
  }
  function leave(s) { var h = hooks[s.id]; if (h && h.leave) h.leave(s); clearSpot(s); }

  function setVT(s, on) {
    $$('i.mk[data-vt]', s).forEach(function (mk) { mk.style.viewTransitionName = on ? 'vt-' + mk.dataset.a : ''; });
  }

  var vtRunning = null;
  function show(n, k, opts) {
    opts = opts || {};
    n = Math.max(0, Math.min(N - 1, n));
    var changed = n !== cur || opts.force;
    if (!changed) { step = k; applyStep(slides[cur], k, true); syncUI(); return; }
    var from = cur >= 0 ? slides[cur] : null;
    var swap = function () {
      clearLater();
      if (from) { leave(from); from.classList.remove('active'); setVT(from, false); }
      cur = n; step = k;
      var s = slides[n];
      s.classList.add('active'); s.scrollTop = 0;
      setVT(s, true);
      applyStep(s, k, false);
      enter(s, !opts.instant);
      syncUI();
    };
    if (from && document.startViewTransition && !rm() && !opts.instant) {
      if (vtRunning) { try { vtRunning.skipTransition(); } catch (e) {} }
      setVT(from, true);
      vtRunning = document.startViewTransition(swap);
      vtRunning.finished.then(function () { vtRunning = null; }, function () { vtRunning = null; });
    } else swap();
    try { history.replaceState(null, '', '#' + (n + 1)); } catch (e) { /* file:// fallback */ }
  }
  function next() {
    var s = slides[cur];
    if (step < stepsOf(s)) show(cur, step + 1);
    else if (cur < N - 1) show(cur + 1, 0);
  }
  function prev() {
    if (step > 0) show(cur, step - 1);
    else if (cur > 0) show(cur - 1, stepsOf(slides[cur - 1]));
  }

  /* ---------- UI sync ---------- */
  function title(s) { return s.dataset.title || ''; }
  function syncUI() {
    var s = slides[cur];
    $('#count').textContent = (cur + 1) + ' / ' + N;
    $('#prev').disabled = cur === 0 && step === 0;
    $('#next').disabled = cur === N - 1 && step >= stepsOf(s);
    var part = +s.dataset.part;
    $$('.parts span').forEach(function (p) {
      var pn = +p.dataset.part;
      var idx = slides.filter(function (x) { return +x.dataset.part === pn; });
      var pos = idx.indexOf(s);
      var pct = part > pn ? 100 : part < pn ? 0 : Math.round(((pos + 1) / idx.length) * 100);
      p.querySelector('i').style.width = pct + '%';
      p.classList.toggle('on', part === pn);
    });
    document.title = (cur + 1) + '. ' + title(s) + ' · Who\'s wearing the suit?';
    $('#live').textContent = 'Slide ' + (cur + 1) + ' of ' + N + ': ' + title(s);
    var notes = $('aside.notes', s);
    $('#notes-title').textContent = (cur + 1) + '. ' + title(s);
    $('#notes-body').textContent = notes ? notes.textContent : '';
    $('#ev-title').textContent = (cur + 1) + '. ' + title(s);
    var src = $('ol.src', s);
    $('#ev-body').innerHTML = src ? src.innerHTML : '';
    $$('#ov-body button').forEach(function (b, i) { b.classList.toggle('cur', i === cur); });
    renderPresenter();
  }

  /* ---------- panels ---------- */
  var panels = { notes: $('#notes'), evidence: $('#evidence'), overview: $('#overview'), help: $('#help') };
  var btnFor = { notes: $('#b-notes'), evidence: $('#b-ev'), overview: $('#b-ov') };
  function toggle(name, force) {
    var p = panels[name];
    var open = force == null ? !p.classList.contains('open') : force;
    if (open && (name === 'overview' || name === 'help')) Object.keys(panels).forEach(function (k) { if (k !== name) toggle(k, false); });
    p.classList.toggle('open', open);
    if (btnFor[name]) btnFor[name].setAttribute('aria-pressed', String(open));
    if (open && (name === 'overview')) { var c = $('#ov-body button.cur'); if (c) c.focus(); }
  }
  function closeAll() { Object.keys(panels).forEach(function (k) { toggle(k, false); }); }
  $$('.panel [data-close]').forEach(function (b) { b.addEventListener('click', function () { toggle(b.closest('.panel').id, false); }); });
  $('#b-notes').addEventListener('click', function () { toggle('notes'); });
  $('#b-ev').addEventListener('click', function () { toggle('evidence'); });
  $('#b-ov').addEventListener('click', function () { toggle('overview'); });
  $('#b-help').addEventListener('click', function () { toggle('help'); });
  $('#prev').addEventListener('click', prev);
  $('#next').addEventListener('click', next);

  var ov = $('#ov-body');
  slides.forEach(function (s, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.style.setProperty('--bg', s.style.getPropertyValue('--bg') || 'var(--panel)');
    b.innerHTML = '<b>' + (i + 1) + '</b><span></span>';
    b.querySelector('span').textContent = title(s);
    b.addEventListener('click', function () { toggle('overview', false); show(i, 0); });
    ov.appendChild(b);
  });

  /* receipts slide: every slide's own source list, in order */
  var rc = $('#receipts');
  slides.forEach(function (s, i) {
    var src = $('ol.src', s); if (!src || s.id === 's18') return;
    var sec = document.createElement('section');
    sec.innerHTML = '<h3></h3><ol></ol>';
    sec.querySelector('h3').textContent = (i + 1) + '. ' + title(s);
    sec.querySelector('ol').innerHTML = src.innerHTML;
    rc.appendChild(sec);
  });

  /* ---------- theme ---------- */
  var THEME_KEY = 'wts-theme';
  try { var t = localStorage.getItem(THEME_KEY); if (t === 'light' || t === 'dark') root.dataset.theme = t; } catch (e) {}
  function isDark() {
    if (root.dataset.theme) return root.dataset.theme === 'dark';
    return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  }
  function toggleTheme() {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, root.dataset.theme); } catch (e) {}
  }
  $('#b-theme').addEventListener('click', toggleTheme);

  /* ---------- spotlight ---------- */
  var AG = ['grok', 'claude', 'gemini', 'gpt'];
  function clearSpot(s) {
    $$('.lanes', s).forEach(function (l) { l.classList.remove('spotting'); });
    $$('.lane.spot', s).forEach(function (l) { l.classList.remove('spot'); });
    $$('i.mk.spot', s).forEach(function (m) { m.classList.remove('spot'); });
  }
  function spot(a) {
    var s = slides[cur]; if (!s.hasAttribute('data-spot')) return;
    var lane = $('.lane[data-a="' + a + '"]', s); if (!lane) return;
    var was = lane.classList.contains('spot');
    clearSpot(s);
    if (was) return;
    lane.classList.add('spot'); lane.parentNode.classList.add('spotting');
    var mk = $('i.mk', lane); if (mk) mk.classList.add('spot');
  }
  $$('.slide[data-spot] .lane[data-a]').forEach(function (l) { l.addEventListener('click', function () { spot(l.dataset.a); }); });

  /* ---------- per-slide hooks ---------- */
  // s3: labels shuffle in, one column at a time
  hooks.s3 = { enter: function (s, animate) {
    $$('.chip', s).forEach(function (c, i) {
      c.classList.remove('shuffle');
      if (animate && !rm()) { void c.offsetWidth; c.style.animationDelay = (i * 55) + 'ms'; c.classList.add('shuffle'); }
    });
  } };
  // s4: bars grow from the baseline
  hooks.s4 = { enter: function (s, animate) {
    var segs = $$('.seg', s);
    segs.forEach(function (g) { g.style.width = (animate && !rm()) ? '0' : g.dataset.w + '%'; });
    if (animate && !rm()) later(function () { segs.forEach(function (g) { g.style.width = g.dataset.w + '%'; }); }, 60);
  } };
  // s7: harness toggle mirrors the build step
  var ht = $('#s7 .harness-toggle');
  ht.addEventListener('click', function () { show(6, step >= 1 ? 0 : 1); });
  hooks.s7 = { step: function (s, k) { ht.setAttribute('aria-pressed', String(k < 1)); ht.textContent = k < 1 ? 'Harness: on' : 'Harness: imagined away'; } };
  // s10: the resolution dial
  var TYPES = { grok: ['INTJ', 'INTP'], claude: ['INTJ', 'INFJ', 'INFP'], gemini: ['INTJ', 'ENTP'], gpt: ['INTJ', '?NT?'] };
  var dial = $('#dial'), field = $('#s10 .field'), tick = null;
  function stopTick() { clearInterval(tick); tick = null; }
  function setDial(v) {
    dial.value = v;
    var z = v < 25 ? 'void' : v > 75 ? 'fine' : 'coarse';
    field.dataset.z = z;
    $('#dialread').textContent = { void: 'blank box', coarse: 'coarse handle', fine: 'false precision' }[z];
    $('#dialtext').textContent = {
      void: 'One all-purpose box. Nothing to point at, so nothing obvious to hand off.',
      coarse: 'A rough, honest handle: enough to say “that one, for this job”, and loose enough to revise.',
      fine: 'Pretend the label is exact and it never sits still: these are the types each agent gave itself across three rounds.'
    }[z];
    stopTick();
    $$('.ticker', field).forEach(function (t) { t.textContent = ''; });
    if (z === 'fine') {
      if (rm()) $$('.ticker', field).forEach(function (t) { t.textContent = TYPES[t.dataset.a].join(' / '); });
      else {
        var n = 0;
        var paint = function () { $$('.ticker', field).forEach(function (t) { var a = TYPES[t.dataset.a]; t.textContent = a[n % a.length]; }); n++; };
        paint(); tick = setInterval(paint, 420);
      }
    }
  }
  dial.addEventListener('input', function () { setDial(+dial.value); });
  $$('#s10 .zones button').forEach(function (b) { b.addEventListener('click', function () { setDial(+b.dataset.z); }); });
  hooks.s10 = { enter: function () { setDial(+dial.value); }, leave: stopTick };
  // s11: one box splits into four roles
  hooks.s11 = { step: function (s, k) { $('.splitstage', s).classList.toggle('split', k >= 1); } };
  // s12: trust rig (Lopez et al. illustration)
  var trust = { mode: 'one', failed: null };
  function paintTrust() {
    var house = $('#house');
    house.classList.toggle('merged', trust.mode === 'one');
    house.classList.toggle('failed', trust.mode === 'one' && !!trust.failed);
    $$('#s12 [data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === trust.mode)); });
    $$('#house .unit').forEach(function (u) {
      var bad = trust.mode === 'four' && trust.failed === u.dataset.a;
      var mk = $('i.mk', u);
      mk.classList.toggle('dim', bad); labelMark(mk);
      $('.meter', u).textContent = bad ? 'trust ↓' : 'trusted';
    });
    $('#housemeter').textContent = trust.mode === 'one'
      ? (trust.failed ? 'one assistant · one part failed · trust ↓ for every part' : 'one assistant · trusted')
      : (trust.failed ? 'four assistants · trust ↓ for ' + NAME[trust.failed] + ' only' : 'four assistants · all trusted');
  }
  $$('#s12 [data-mode]').forEach(function (b) { b.addEventListener('click', function () { trust.mode = b.dataset.mode; trust.failed = null; paintTrust(); }); });
  $$('#house .unit').forEach(function (u) { u.addEventListener('click', function () { trust.failed = trust.failed === u.dataset.a ? null : u.dataset.a; paintTrust(); }); });
  hooks.s12 = { step: function (s, k) {
    trust.mode = k < 2 ? 'one' : 'four';
    trust.failed = (k === 1 || k === 3) ? 'claude' : null;
    paintTrust();
  } };
  // s13: persona cards turn to remit
  hooks.s13 = { step: function (s, k) { $$('.flip', s).forEach(function (f, i) {
    if (rm()) f.classList.toggle('turned', k >= 1);
    else later(function () { f.classList.toggle('turned', k >= 1); }, i * 110);
  }); } };
  // s14: timeline lights up left to right
  hooks.s14 = { enter: function (s, animate) {
    var ev = $$('.ev', s);
    ev.forEach(function (e, i) {
      if (animate && !rm()) { e.classList.remove('shown'); later(function () { e.classList.add('shown'); }, 150 + i * 140); }
      else e.classList.add('shown');
    });
  } };
  // s15: relay through real stacks
  var STACKS = [
    { name: 'Khazix split', lit: ['agent', 'spec'], note: 'One practitioner’s account.', steps: [
      { t: 'Human states the request', h: 1 }, { t: 'Claude delegates', a: 'claude' }, { t: 'Codex: fixed interfaces + acceptance criteria', a: 'gpt' },
      { t: 'Claude reads the diff, runs tests', a: 'claude' }, { t: 'Human signs off', h: 1 }] },
    { name: 'Tech Demos bot', lit: ['agent', 'flow'], note: 'A scheduled bot waits for approval.', steps: [
      { t: 'Weekday routine' }, { t: 'Named scout bot reads bookmarks' }, { t: 'Drafts a prompt' }, { t: 'Waits for approval', h: 1 }, { t: 'Calls a Cursor Cloud Agent' }] },
    { name: 'Orca user stack', lit: ['agent', 'spec'], note: 'A first-person report. We count the shared record as a spec.', steps: [
      { t: 'Grok Bot as PM', a: 'grok' }, { t: 'Notion as the shared record' }, { t: 'Claude Code / Codex workers in Orca', a: 'claude', b: 'gpt' }, { t: 'Human approves actions', h: 1 }] },
    { name: 'Dify support Chatflow', lit: ['agent', 'flow'], note: 'A documented support tutorial.', steps: [
      { t: 'Customer message' }, { t: 'Fixed classifier branch' }, { t: 'Stock reply, or retrieval + generation' }] }
  ];
  function miniMark(a) { return '<i class="mk xs chat ' + a + '" data-a="' + a + '" role="img" aria-label="' + NAME[a] + '">' + SVG[a] + '</i>'; }
  function paintStack(k) {
    var st = STACKS[k], relay = $('#relay');
    $$('#s15 [data-stack]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.stack === k)); });
    $$('#s15 .col').forEach(function (c) { var on = st.lit.indexOf(c.dataset.k) >= 0; c.classList.toggle('lit', on); c.classList.toggle('unlit', !on); });
    relay.innerHTML = st.steps.map(function (x, i) {
      return (i ? '<span class="arrow" aria-hidden="true">→</span>' : '') +
        '<span class="stepc' + (x.h ? ' human' : '') + '" style="animation-delay:' + (i * 170) + 'ms">' +
        (x.a ? miniMark(x.a) : '') + (x.b ? miniMark(x.b) : '') + '<span></span></span>';
    }).join('');
    $$('.stepc > span:last-child', relay).forEach(function (sp, i) { sp.textContent = st.steps[i].t; });
    $('#stacknote').innerHTML = '<span class="stamp src">SOURCED</span> ';
    $('#stacknote').appendChild(document.createTextNode(st.name + ': ' + st.note));
  }
  $$('#s15 [data-stack]').forEach(function (b) { b.addEventListener('click', function () { show(14, +b.dataset.stack); }); });
  hooks.s15 = { step: function (s, k) { paintStack(k); } };
  // s16: arena stages
  hooks.s16 = { step: function (s, k) {
    $('#floor').dataset.s = String(k);
    $$('.stage', s).forEach(function (g) { var i = +g.dataset.i; g.classList.toggle('now', i === k); g.classList.toggle('done', i < k); });
  } };

  /* ---------- presenter window ---------- */
  var pw = null, t0 = Date.now();
  function fmt(ms) { var s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  setInterval(function () {
    var t = fmt(Date.now() - t0);
    $('#hudtimer').textContent = t; $('#notes-timer').textContent = t;
    if (pw && !pw.closed) { var e = pw.document.getElementById('t'); if (e) e.textContent = t; }
  }, 1000);
  function openPresenter() {
    try {
      pw = window.open('', 'wts-presenter', 'width=960,height=640');
      if (!pw) return;
      var d = pw.document;
      d.open();
      d.write('<!doctype html><meta charset="utf-8"><title>Presenter · Who\'s wearing the suit?</title>' +
        '<style>body{font:16px/1.5 system-ui,sans-serif;margin:0;padding:20px;background:#0b1017;color:#eae6dc}h1{font-size:26px;margin:0 0 4px}#nx{color:#a9b4bf}#nt{font-size:20px;line-height:1.5;margin:16px 0;max-width:70ch}button{font:inherit;padding:8px 16px;margin-right:8px;background:#121a24;color:inherit;border:2px solid #3b526b;border-radius:6px;cursor:pointer}#t{font:700 28px ui-monospace,monospace;float:right}</style>' +
        '<span id="t">00:00</span><h1 id="ti"></h1><div id="st"></div><p id="nt"></p><p id="nx"></p><button id="p">← Prev</button><button id="n">Next →</button>');
      d.close();
      d.getElementById('p').addEventListener('click', prev);
      d.getElementById('n').addEventListener('click', next);
      d.addEventListener('keydown', onKey);
      renderPresenter();
    } catch (e) { pw = null; }
  }
  function renderPresenter() {
    if (!pw || pw.closed) return;
    try {
      var d = pw.document, s = slides[cur], n = stepsOf(s);
      d.getElementById('ti').textContent = (cur + 1) + ' / ' + N + ' · ' + title(s);
      d.getElementById('st').textContent = n ? 'build ' + step + ' of ' + n : '';
      var notes = $('aside.notes', s); d.getElementById('nt').textContent = notes ? notes.textContent : '';
      d.getElementById('nx').textContent = cur < N - 1 ? 'Next slide: ' + title(slides[cur + 1]) : 'Last slide.';
    } catch (e) {}
  }
  $('#b-pres').addEventListener('click', openPresenter);

  /* ---------- keyboard ---------- */
  function onKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = e.target && e.target.tagName;
    var inRange = tag === 'INPUT';
    var k = e.key;
    if (inRange && /^Arrow|^Page|^Home$|^End$/.test(k)) return;
    switch (k) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Spacebar':
        if (k === ' ' && tag === 'BUTTON') return;
        e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
        e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); show(0, 0); break;
      case 'End': e.preventDefault(); show(N - 1, 0); break;
      case 'Escape': closeAll(); break;
      case 'n': case 'N': toggle('notes'); break;
      case 'e': case 'E': toggle('evidence'); break;
      case 'o': case 'O': toggle('overview'); break;
      case '?': toggle('help'); break;
      case 'd': case 'D': toggleTheme(); break;
      case 'p': case 'P': openPresenter(); break;
      case 'f': case 'F':
        try { if (document.fullscreenElement) document.exitFullscreen(); else root.requestFullscreen(); } catch (x) {}
        break;
      case 'r': case 'R': applyStep(slides[cur], step, true); enter(slides[cur], true); break;
      case '0': clearSpot(slides[cur]); break;
      case '1': case '2': case '3': case '4': spot(AG[+k - 1]); break;
    }
  }
  document.addEventListener('keydown', onKey);

  /* touch swipe */
  var sx = null, sy = null;
  document.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (sx == null) return;
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && !(e.target.closest && e.target.closest('input'))) { if (dx < 0) next(); else prev(); }
    sx = null;
  }, { passive: true });

  /* ---------- deep links ---------- */
  function fromHash() {
    var m = /^#(\d+)$/.exec(location.hash || '');
    return m ? Math.max(0, Math.min(N - 1, +m[1] - 1)) : 0;
  }
  window.addEventListener('hashchange', function () { var n = fromHash(); if (n !== cur) show(n, 0); });
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { show(cur, step, { force: true, instant: true }); });

  cur = -1;
  slides.forEach(function (s) { s.classList.remove('active'); });
  show(fromHash(), 0, { instant: false });
  window.__deck = { next: next, prev: prev, show: function (n, k) { show(n, k || 0); }, state: function () { return { slide: cur + 1, step: step, steps: stepsOf(slides[cur]) }; } };
})();
