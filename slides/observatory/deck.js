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

  /* Keep the English document as the source, including a usable no-JS deck.
     Bind static copy once, before the marks, notes and builds are populated. */
  var en = new URLSearchParams(location.search).get('lang') === 'en';
  function t(english, zh) { return en ? english : (zh || chinese[english] || english); }
  var bindings = [];
  function bindText(container) {
    var walk = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    for (let node = walk.nextNode(); node; node = walk.nextNode()) {
      if (node.parentElement.closest('code, .english, .orig, [data-v], script')) continue;
      const original = node.nodeValue, key = original.trim();
      if (Object.hasOwn(chinese, key)) bindings.push(function () {
        node.nodeValue = original.replace(key, t(key));
      });
    }
  }
  // On phones, let readers expand long supporting material in place.
  // Keep the same source nodes, bindings and click targets at both widths.
  var phone = matchMedia('(max-width: 560px)');
  function disclosure(nodes, label) {
    var details = document.createElement('details');
    details.className = 'support';
    var summary = document.createElement('summary');
    summary.textContent = label;
    details.appendChild(summary);
    nodes[0].before(details);
    nodes.forEach(function (node) { details.appendChild(node); });
  }
  $$('#s3 .lane').forEach(function (lane) {
    var labels = document.createElement('div');
    labels.className = 'types';
    labels.textContent = $$('.chip b', lane).map(function (el) { return el.textContent; }).join(' · ');
    $('.who', lane).after(labels);
    disclosure($$('.chips, .q', lane), 'Versions');
  });
  disclosure([$('#s11 .voices')], 'Three practitioner perspectives');
  disclosure([$('#s13 .voices')], 'Anthropic and aistudy8 on roles');
  disclosure([$('#receipts')], 'Sources by slide');
  function adjustSupport() {
    $$('.support').forEach(function (el) { el.open = !phone.matches; });
  }
  adjustSupport();
  phone.addEventListener('change', adjustSupport);
  bindText(document.body);
  // Preserve the source and locator together. Only the adjacent editorial
  // translation changes visibility. Keep the repeated highlight in slide 9.
  $$('[data-v][lang="en"]').forEach(function (source) {
    var copy = source.cloneNode(true);
    copy.removeAttribute('data-v');
    copy.className = 'translated';
    copy.lang = 'zh-CN';
    copy.title = chinese['OUR TRANSLATION'];
    var walk = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      var text = walk.currentNode;
      var key = text.nodeValue.trim();
      text.nodeValue = chinese[key] || ({ '.': '。', '?': '？' }[key] ?? key);
    }
    source.after(copy);
  });
  ['aria-label', 'title', 'data-title'].forEach(function (attr) {
    $$('[' + attr + ']').forEach(function (el) {
      var key = el.getAttribute(attr);
      if (Object.hasOwn(chinese, key)) bindings.push(function () { el.setAttribute(attr, t(key)); });
    });
  });
  var language = $('#b-lang');
  function localize() {
    root.lang = en ? 'en' : 'zh-CN';
    $$('header, .slide, .slide :is(h1,h2,h3,p,article,aside,blockquote,ol), .slide > div, .bar, .panel, dialog').forEach(function (block) {
      block.lang = root.lang;
    });
    bindings.forEach(function (update) { update(); });
    language.lang = en ? 'zh-CN' : 'en';
    language.textContent = en ? '中文' : 'EN';
  }
  localize();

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
    var seat = t(STLABEL[st], { cli: '编程工位', chat: '聊天', unk: '工位未知', off: '假想撤掉工位' }[st]);
    mk.setAttribute('aria-label', NAME[mk.dataset.a] + ' · ' + seat + (mk.classList.contains('dim') ? t(', greyed', '，变灰') : '') + t(' · Read answers and posts', ' · 查看三轮回答和原帖'));
    mk.title = t('Read answers and posts', '查看三轮回答和原帖');
    mk.setAttribute('role', 'button');
    mk.setAttribute('aria-haspopup', 'dialog');
    mk.tabIndex = 0;
  }
  function setState(mk, st, animate) {
    if (stateOf(mk) === st) return;
    STATES.forEach(function (s) { mk.classList.remove(s); });
    mk.classList.add(st);
    labelMark(mk);
    if (animate && !rm()) {
      mk.classList.remove('shed'); void mk.offsetWidth; mk.classList.add('shed');
      setTimeout(function () { mk.classList.remove('shed'); }, 350);
    }
  }
  $$('i.mk').forEach(function (mk) {
    mk.innerHTML = SVG[mk.dataset.a];
    mk.dataset.st0 = stateOf(mk);
    labelMark(mk);
  });

  /* ---------- split-flap letters ---------- */
  function setFlaps(el, word, animate) {
    if (!el.childElementCount) {
      for (var i = 0; i < 4; i++) el.appendChild(document.createElement('span'));
    }
    el.setAttribute('aria-label', word.replace(/\?/g, t(' blank ', ' 空白 ')));
    el.setAttribute('role', 'img');
    $$('span', el).forEach(function (f, i) {
      var ch = word[i], changed = ch !== f.textContent;
      var state = ch === '?' ? 'gone' : ch !== el.dataset.w[i] ? 'chg' : '';
      f.className = 'flap ' + state;
      if (changed) f.textContent = ch;
      if (el.dataset.weak === String(i)) f.classList.add('weak');
      if (changed && animate && !rm()) f.classList.add('turn-letter');
    });
  }
  $$('.flaps').forEach(function (el) { setFlaps(el, el.dataset.w, false); });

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
    updateSteps(s, k);
  }
  function updateSteps(s, k) {
    var st = $('#steps'); var n = stepsOf(s);
    st.textContent = n ? t('Step ', '步骤 ') + (k + 1) + '/' + (n + 1) : '';
  }
  function enter(s, animate) {
    $$('.flaps:not([data-w1])', s).forEach(function (el) {
      setFlaps(el, el.dataset.w, animate);
    });
    var h = hooks[s.id]; if (h && h.enter) h.enter(s, animate);
  }
  function leave(s) { var h = hooks[s.id]; if (h && h.leave) h.leave(s); clearSpot(s); }

  function setVT(s, on) {
    $$('i.mk', s).forEach(function (mk) { mk.style.viewTransitionName = on ? 'vt-' + mk.dataset.a : ''; });
  }

  // cur and step track the requested destination immediately, even while Chrome
  // is capturing the old view. Only the latest request can commit a slide.
  var vtRunning = null, request = 0;
  function show(n, k, opts) {
    opts = opts || {};
    n = Math.max(0, Math.min(N - 1, n));
    var id = ++request;
    cur = n;
    step = k;
    var from = $('.slide.active'), s = slides[n];
    var cast = '#s1,#s5,#s6,#s7';
    var shared = from && from.matches(cast) && s.matches(cast);
    if (vtRunning) vtRunning.skipTransition();
    if (from === s && !opts.force) {
      applyStep(s, k, true);
      syncUI();
    } else {
      var swap = function () {
        if (id !== request) return;
        clearLater();
        if (from) { leave(from); from.classList.remove('active'); setVT(from, false); }
        s.classList.add('active'); s.scrollTop = 0;
        $$('details', s).forEach(function (el) {
          el.open = el.classList.contains('support') && !phone.matches;
        });
        if (shared) setVT(s, true);
        applyStep(s, k, false);
        enter(s, !opts.instant);
        syncUI();
      };
      if (from && !vtRunning && document.startViewTransition && !rm() && !opts.instant) {
        if (shared) setVT(from, true);
        var transition = vtRunning = document.startViewTransition(swap);
        // Skipping rejects ready even when the DOM update succeeds.
        transition.ready.catch(function (error) {
          if (error.name !== 'AbortError') throw error;
        });
        transition.finished.finally(function () {
          if (shared) { setVT(from, false); setVT(s, false); }
          vtRunning = null;
        });
      } else swap();
    }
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
    document.title = (cur + 1) + '. ' + title(s) + ' · ' + title(slides[0]);
    $('#live').textContent = t('Slide ' + (cur + 1) + ' of ' + N, '第 ' + (cur + 1) + ' 页，共 ' + N + ' 页') + ' · ' + title(s);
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
  function renderReceipts() {
    var rc = $('#receipts');
    var expanded = $$('details', rc).map(function (item) { return item.open; });
    rc.replaceChildren();
    slides.forEach(function (s, i) {
      var src = $('ol.src', s); if (!src || s.id === 's18') return;
      var sec = document.createElement('details');
      sec.lang = root.lang;
      sec.open = !!expanded[i];
      sec.innerHTML = '<summary></summary><ol></ol>';
      sec.querySelector('summary').textContent = (i + 1) + '. ' + title(s);
      sec.querySelector('ol').innerHTML = src.innerHTML;
      rc.appendChild(sec);
    });
  }
  renderReceipts();

  language.addEventListener('click', function () {
    en = !en;
    var url = new URL(location.href);
    if (en) url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
    localize();
    $$('.mk').forEach(labelMark);
    $$('#ov-body button span').forEach(function (el, i) { el.textContent = title(slides[i]); });
    renderReceipts();
    var s = slides[cur];
    if (s.id === 's10') setDial(+dial.value);
    else if (s.id === 's12') paintTrust();
    else if (s.id === 's15') paintStack(stackIndex);
    else if (s.id === 's7') hooks.s7.step(s, step);
    updateSteps(s, step);
    syncUI();
  });

  /* ---------- theme ---------- */
  var THEME_KEY = 'wts-theme';
  try { var theme = localStorage.getItem(THEME_KEY); if (theme === 'light' || theme === 'dark') root.dataset.theme = theme; } catch (e) {}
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
  /* ---------- agent evidence: the four original exchanges and community posts ---------- */
  var dialog = /** @type {HTMLDialogElement} */ ($('#agent'));
  var record = $('#record'), tabs = $$('#agent [role=tab]');
  var agentIndex = 0;
  function evidenceTab(index, postIndex) {
    var agent = agents[agentIndex];
    $('#agent-title').textContent = agent.name;
    tabs.forEach(function (tab, i) {
      tab.tabIndex = i === index ? 0 : -1;
      tab.setAttribute('aria-selected', String(i === index));
    });
    record.setAttribute('aria-labelledby', tabs[index].id);
    record.replaceChildren();
    function add(parent, tag, text, lang) {
      var el = document.createElement(tag);
      el.textContent = text;
      el.lang = lang || root.lang;
      parent.appendChild(el);
      return el;
    }
    if (!index) {
      add(record, 'p', t('Community impressions · harness unstated', '网友印象 · 原帖均未注明运行环境。'));
      agent.posts.forEach(function (post) {
        var item = add(record, 'article', '');
        var version = post.version + (post.unstated ? t(' · version unstated', ' · 未注明版本') : '');
        add(item, 'h3', post.label + ' · ' + version);
        add(item, 'span', t('SOURCED')).className = 'stamp src';
        if (['zh-CN', 'ja', 'ko'].includes(post.lang)) {
          add(item, 'span', t('CJK original')).className = 'stamp cjk';
        }
        add(item, 'blockquote', post.quote, post.lang);
        var link = add(item, 'a', post.author + ' ↗');
        link.href = post.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        add(item, 'small', post.date + ' · sources/community-quotes-2026-12-02.md:' + post.line + (post.also || ''), 'en');
        if ('metrics' in post) {
          var metrics = t(post.metrics, post.metrics.replace('views', '次浏览').replace('likes', '次点赞').replace(/bookmarks?/, '次收藏'));
          add(item, 'small', t('Snapshot', '数据快照') + ' 2026-12-02 · ' + metrics);
        }
      });
    } else {
      var answer = agent.answers[index - 1];
      add(record, 'p', t('Our run', '本次实验') + ' · ' + agent.model + ' · 2026-12-02').className = 'run';
      add(record, 'span', t('SELF-REPORT')).className = 'stamp self';
      if (!en) add(record, 'small', '提问和回答均保留英文原文，未作改写。');
      var prompt = add(record, 'details', '');
      add(prompt, 'summary', t('Original prompt', '查看原始问题'));
      add(prompt, 'p', prompts[index - 1], 'en');
      add(record, 'blockquote', answer.text, 'en');
      add(record, 'small', 'sources/three-round-transcripts-2026-12-02.md:' + (5 + index) + ', ' + answer.line, 'en');
    }
    if (!dialog.open) dialog.showModal();
    tabs[index].focus({ preventScroll: true });
    record.scrollTop = 0;
    if (postIndex > 0) record.children[postIndex + 1].scrollIntoView({ block: 'nearest' });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { evidenceTab(i); });
    tab.addEventListener('keydown', function (event) {
      var target = { Home: 0, End: 3, ArrowLeft: (i + 3) % 4, ArrowRight: (i + 1) % 4 }[event.key];
      if (target == null) return;
      event.preventDefault();
      evidenceTab(target);
    });
  });
  $('#agent-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) {
    if (e.target !== dialog) return;
    var r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  // Delegate so the relay marks created on slide 15 work like the static ones.
  $('#deck').addEventListener('click', function (event) {
    if (!(event.target instanceof Element) || event.target.closest('summary')) return;
    var trigger = event.target.closest('.mk, .lane');
    if (!trigger) return;
    var mark = trigger.matches('.mk') ? trigger : $('.mk', trigger);
    mark.focus({ preventScroll: true });
    agentIndex = AG.indexOf(mark.dataset.a);
    var postIndex = $$('.chip', trigger).indexOf(event.target.closest('.chip'));
    var round = { s3: 0, s6: 2, s7: 3, s8: 3, s9: 3 }[trigger.closest('.slide').id] ?? 1;
    evidenceTab(round, postIndex);
  });

  /* ---------- per-slide hooks ---------- */
  // s3: labels shuffle in, one column at a time
  hooks.s3 = { enter: function (s, animate) {
    $$('.chip', s).forEach(function (c, i) {
      c.classList.remove('shuffle');
      if (animate && !rm()) { void c.offsetWidth; c.style.animationDelay = (i * 4) + 'ms'; c.classList.add('shuffle'); }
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
  hooks.s7 = { step: function (s, k) { ht.setAttribute('aria-pressed', String(k < 1)); ht.textContent = k < 1 ? t('Harness: on') : t('Harness: imagined away', '假想撤掉编程环境'); } };
  // s10: the resolution dial
  var TYPES = { grok: ['INTJ', 'INTP'], claude: ['INTJ', 'INFJ', 'INFP'], gemini: ['INTJ', 'ENTP'], gpt: ['INTJ', '?NT?'] };
  var dial = $('#dial'), field = $('#s10 .field'), tick = null;
  function stopTick() { clearInterval(tick); tick = null; }
  function setDial(v) {
    dial.value = v;
    var z = v < 25 ? 'void' : v > 75 ? 'fine' : 'coarse';
    field.dataset.z = z;
    $('#dialread').textContent = t({ void: 'blank box', coarse: 'coarse handle', fine: 'false precision' }[z]);
    $('#dialtext').textContent = t({
      void: 'One all-purpose box. Nothing to point at, so nothing obvious to hand off.',
      coarse: 'A rough, honest handle: enough to say “that one, for this job”, and loose enough to revise.',
      fine: 'Pretend the label is exact and it never sits still: these are the types each agent gave itself across three rounds.'
    }[z]);
    dial.setAttribute('aria-valuetext', $('#dialread').textContent);
    $$('.slot', field).forEach(function (slot) { slot.inert = z === 'void'; });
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
  hooks.s10 = { enter: function () { setDial(+dial.defaultValue); }, leave: stopTick };
  // s11: one box splits into four roles
  function splitRoles(split) {
    $('#s11 .splitstage').classList.toggle('split', split);
    $$('#s11 .m').forEach(function (m) { m.inert = !split; });
    $$('#s11 [data-split]').forEach(function (b) {
      b.setAttribute('aria-pressed', String((b.dataset.split === 'four') === split));
    });
  }
  $$('#s11 [data-split]').forEach(function (b) {
    b.addEventListener('click', function () { splitRoles(b.dataset.split === 'four'); });
  });
  hooks.s11 = { enter: function () { splitRoles(true); } };
  // s12: trust rig (Lopez et al. illustration)
  var trust = { mode: 'one', failed: null };
  function paintTrust() {
    var house = $('#house');
    house.classList.toggle('merged', trust.mode === 'one');
    house.classList.toggle('failed', trust.mode === 'one' && !!trust.failed);
    $$('#s12 [data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === trust.mode)); });
    $$('#house .unit').forEach(function (u) {
      var bad = !!trust.failed && (trust.mode === 'one' || trust.failed === u.dataset.a);
      u.parentElement.classList.toggle('affected', bad);
      var mk = $('i.mk', u.parentElement);
      mk.classList.toggle('dim', bad); labelMark(mk);
      var failed = trust.failed === u.dataset.a;
      u.setAttribute('aria-pressed', String(failed));
      u.setAttribute('aria-label', t('Simulate failure for ', '模拟故障，') + $('.task', u.parentElement).textContent);
      $('span', u).textContent = failed ? t('Reset', '恢复') : t('Fail');
      $('.meter', u).textContent = bad ? t('trust ↓', '信任 ↓') : t('trusted');
    });
    $('#housemeter').textContent = trust.mode === 'one'
      ? (trust.failed ? t('one assistant · one part failed · trust ↓ for every part', '一个助手 · 一处出错，所有组件的信任度都下降') : t('one assistant · trusted'))
      : (trust.failed ? t('four assistants · trust ↓ for ' + NAME[trust.failed] + ' only', '四个助手 · 只有 ' + NAME[trust.failed] + ' 的信任度下降') : t('four assistants · all trusted', '四个助手 · 全部信任'));
  }
  $$('#s12 [data-mode]').forEach(function (b) { b.addEventListener('click', function () { trust.mode = b.dataset.mode; paintTrust(); }); });
  $$('#house .unit').forEach(function (u) { u.addEventListener('click', function () { trust.failed = trust.failed === u.dataset.a ? null : u.dataset.a; paintTrust(); }); });
  hooks.s12 = { enter: function () {
    trust.mode = 'one';
    trust.failed = null;
    paintTrust();
  } };
  // Toggle one remit by hand, or use the single slide build for all four.
  function turnCard(card, back, animate) {
    var frontFace = $('.face', card), backFace = $('.back', card);
    var focus = card.contains(document.activeElement);
    card.classList.toggle('animate', animate && !rm());
    card.classList.toggle('turned', back);
    frontFace.inert = back;
    backFace.inert = !back;
    if (focus) $('.turn', back ? backFace : frontFace).focus({ preventScroll: true });
  }
  $$('.flip').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('.mk')) return;
      turnCard(card, !card.classList.contains('turned'), true);
    });
  });
  hooks.s13 = { step: function (s, k, animate) {
    $$('.flip', s).forEach(function (card) { turnCard(card, k === 1, animate); });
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
  function miniMark(a) { return '<i class="mk xs chat ' + a + '" data-a="' + a + '">' + SVG[a] + '</i>'; }
  var stackIndex = 0;
  function paintStack(k) {
    stackIndex = k;
    var st = STACKS[k], relay = $('#relay');
    $$('#s15 [data-stack]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.stack === k)); });
    $$('#s15 .col').forEach(function (c) { var on = st.lit.indexOf(c.dataset.k) >= 0; c.classList.toggle('lit', on); c.classList.toggle('unlit', !on); });
    relay.innerHTML = st.steps.map(function (x, i) {
      return (i ? '<span class="arrow" aria-hidden="true">→</span>' : '') +
        '<span class="stepc' + (x.h ? ' human' : '') + '" style="animation-delay:' + (i * 20) + 'ms">' +
        (x.a ? miniMark(x.a) : '') + (x.b ? miniMark(x.b) : '') + '<span></span></span>';
    }).join('');
    $$('.mk', relay).forEach(labelMark);
    $$('.stepc > span:last-child', relay).forEach(function (sp, i) { sp.textContent = t(st.steps[i].t); });
    $('#stacknote').textContent = t(st.name) + ' · ' + t(st.note);
  }
  $$('#s15 [data-stack]').forEach(function (b) {
    b.addEventListener('click', function () { paintStack(+b.dataset.stack); });
  });
  hooks.s15 = { enter: function () { paintStack(0); } };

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
      d.documentElement.lang = root.lang;
      d.title = t('Presenter') + ' · ' + title(slides[0]);
      d.getElementById('p').textContent = '← ' + t('Previous');
      d.getElementById('n').textContent = t('Next') + ' →';
      d.getElementById('ti').textContent = (cur + 1) + ' / ' + N + ' · ' + title(s);
      d.getElementById('st').textContent = n ? t('build ', '步骤 ') + step + ' / ' + n : '';
      var notes = $('aside.notes', s); d.getElementById('nt').textContent = notes ? notes.textContent : '';
      d.getElementById('nx').textContent = cur < N - 1 ? t('Next slide: ', '下一页 · ') + title(slides[cur + 1]) : t('Last slide.', '最后一页。');
    } catch (e) {}
  }
  $('#b-pres').addEventListener('click', openPresenter);

  /* ---------- keyboard ---------- */
  function onKey(e) {
    if (dialog.open || e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = e.target && e.target.tagName;
    var inRange = tag === 'INPUT';
    var k = e.key;
    if ((k === 'Enter' || k === ' ') && e.target?.matches?.('.mk')) {
      e.preventDefault(); e.target.click(); return;
    }
    if (inRange && /^Arrow|^Page|^Home$|^End$/.test(k)) return;
    switch (k) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Spacebar':
        if (k === ' ' && (tag === 'BUTTON' || tag === 'SUMMARY')) return;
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
    if (dialog.open || sx == null) { sx = null; return; }
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && !(e.target instanceof Element && e.target.closest('input'))) { if (dx < 0) next(); else prev(); }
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
  Object.assign(window, { __deck: { next: next, prev: prev, show: function (n, k) { show(n, k || 0); }, state: function () { return { slide: cur + 1, step: step, steps: stepsOf(slides[cur]) }; } } });
})();
