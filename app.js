/* Itqan English: Stage 1 reading-based lessons (S1-01 to S1-10, Checkpoints 1-2). Data in data.js (window.ITQAN_S1). */
(function () {
  'use strict';
  var D = window.ITQAN_S1;
  var KEY = 'itqan_s1_v1';
  var STAGES = [
    { n: 1, en: 'Starters', ar: 'المرحلة الأولى: الأول – الثالث الابتدائي', on: true },
    { n: 2, en: 'Explorers', ar: 'المرحلة الثانية: الرابع – السادس الابتدائي', on: false },
    { n: 3, en: 'Communicators', ar: 'المرحلة الثالثة: الأول – الثالث المتوسط', on: false },
    { n: 4, en: 'Achievers', ar: 'المرحلة الرابعة: الرابع – السادس الإعدادي', on: false }
  ];
  var FUNC = { a: 1, an: 1, the: 1, i: 1, be: 1, and: 1, at: 1, to: 1, for: 1, on: 1, in: 1, with: 1, of: 1, or: 1, this: 1, what: 1, who: 1, you: 1, your: 1, it: 1, after: 1, only: 1, own: 1, odd: 1, out: 1, up: 1, down: 1, around: 1, here: 1, again: 1, another: 1, back: 1 };

  // ---------- sequence ----------
  var SEQ = [];
  D.passages.forEach(function (p) {
    SEQ.push({ kind: 'p', id: p.id, data: p });
    D.checkpoints.forEach(function (c) { if (c.after === p.id) SEQ.push({ kind: 'c', id: c.id, data: c }); });
  });

  // ---------- state ----------
  function blank() { return { name: '', cls: '', xp: 0, streak: 0, lastDay: '', p: {}, c: {}, missed: {}, done: 0, placement: null, created: Date.now() }; }
  var S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || blank(); } catch (e) { S = blank(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function touchStreak() {
    var t = today(); if (S.lastDay === t) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    var ys = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
    S.streak = (S.lastDay === ys) ? S.streak + 1 : 1; S.lastDay = t;
  }
  function isDone(item) { return item.kind === 'p' ? !!S.p[item.id] : !!(S.c[item.id] && S.c[item.id].passed); }
  function known(id) { return !!(S.placement && S.placement.open.indexOf(id) >= 0); }
  function unlocked(i) {
    if (i === 0) return true;
    for (var j = 0; j < i; j++) { if (SEQ[j].kind === 'c' && !isDone(SEQ[j])) return false; } // a checkpoint not passed closes everything after it
    var prev = SEQ[i - 1];
    if (isDone(prev)) return true;
    if (prev.kind === 'p' && known(prev.id)) return true; // placement: known passages count as passed, checkpoints never do
    return false;
  }
  function stageProgress() { var n = 0; SEQ.forEach(function (it) { if (isDone(it)) n++; }); return n; }
  function crownsTotal() { var n = 0; Object.keys(S.p).forEach(function (k) { n += S.p[k].crowns || 0; }); return n; }
  function wordsLearned() { var n = 0; D.passages.forEach(function (p) { if (S.p[p.id]) n += p.new.length; }); return n; }

  // ---------- speech ----------
  var voice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return;
    var vs = speechSynthesis.getVoices();
    voice = vs.filter(function (v) { return /en-GB/i.test(v.lang); })[0] || vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function clean(t) { return t.replace(/\(([^)]*)\)/g, function (m, x) { return /[\u0600-\u06FF]/.test(x) ? '' : x; }).replace(/[\u0600-\u06FF،]+/g, '').trim(); }
  function speak(text, rate) {
    if (!window.speechSynthesis) return;
    var t = clean(text); if (!t) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = rate || 0.85; if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }
  function speakQueue(list, done) {
    if (!window.speechSynthesis) { if (done) done(); return; }
    speechSynthesis.cancel();
    var i = 0;
    (function next() {
      if (i >= list.length) { if (done) done(); return; }
      var t = clean(list[i++]); if (!t) { next(); return; }
      var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.85; if (voice) u.voice = voice;
      u.onend = function () { setTimeout(next, 350); }; u.onerror = function () { next(); };
      speechSynthesis.speak(u);
    })();
  }

  // ---------- tiny DOM helpers ----------
  var app = document.getElementById('app');
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'on') Object.keys(attrs.on).forEach(function (ev) { e.addEventListener(ev, attrs.on[ev]); });
      else if (k === 'html') e.innerHTML = attrs.html;
      else if (k === 'cls') e.className = attrs.cls;
      else e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c == null) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function en(t, cls) { return h('div', { cls: 'en' + (cls ? ' ' + cls : '') }, [t]); }
  function ar(t) { return h('div', { cls: 'ar' }, [t]); }
  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function highlight(text, words) {
    var set = {}; words.forEach(function (w) { set[w] = 1; });
    if (set.be) { set.am = set.is = set.are = 1; }
    return esc(text).replace(/[A-Za-z]+(?:['’][A-Za-z]+)?/g, function (w) {
      var b = w.toLowerCase().split(/['’]/)[0];
      var base = b.replace(/(es|s)$/, '');
      return (set[b] || set[base] || (b === 'children' && set.child)) ? '<span class="k">' + w + '</span>' : w;
    });
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function mixed(q) { // Arabic part + English part shown on two lines
    var m = q.search(/[A-Za-z_]/), n = q.search(/[\u0600-\u06FF]/);
    if (m < 0) return [ar(q)];
    if (n < 0) return [en(q)];
    if (n > m) return [ar(q.slice(n).replace(/^[\s—:-]+/, '')), en(q.slice(0, n).replace(/[\s—:-]+$/, ''))];
    return [ar(q.slice(0, m).replace(/[\s:—-]+$/, '')), en(q.slice(m))];
  }

  // ---------- name screen ----------
  function nameScreen() {
    var n = h('input', { cls: 'typed', placeholder: 'Your name / اسمك', value: S.name || '' });
    var c = h('input', { cls: 'typed', placeholder: 'Class / الصف والشعبة', value: S.cls || '' });
    n.style.direction = c.style.direction = 'rtl';
    render([
      h('div', { cls: 'top' }, [h('h1', null, ['Itqan English'])]),
      h('div', { cls: 'card' }, [ar('أهلًا بك في إتقان. اكتب اسمك وصفّك حتى يتابع المعلم تقدّمك.'), h('div', { style: 'height:10px' }), n, h('div', { style: 'height:8px' }), c]),
      h('button', { cls: 'btn wide', on: { click: function () { if (!n.value.trim()) { n.focus(); return; } S.name = n.value.trim(); S.cls = c.value.trim(); save(); home(); } } }, ['ابدأ'])
    ]);
  }

  // ---------- home ----------
  function render(kids) { app.innerHTML = ''; kids.forEach(function (k) { if (k) app.appendChild(k); }); window.scrollTo(0, 0); }
  function home() {
    if (!S.name) { nameScreen(); return; }
    var total = SEQ.length, done = stageProgress();
    var kids = [
      h('div', { cls: 'top' }, [h('h1', null, ['Itqan English']), h('div', { cls: 'who' }, [S.name + (S.cls ? ' · ' + S.cls : '')])]),
      h('div', { cls: 'stats' }, [
        h('div', null, [h('b', null, [String(S.xp)]), h('small', null, ['نقاط XP'])]),
        h('div', null, [h('b', null, ['🔥 ' + S.streak]), h('small', null, ['أيام متتالية'])]),
        h('div', null, [h('b', null, ['👑 ' + crownsTotal()]), h('small', null, ['تيجان'])]),
        h('div', null, [h('b', null, [String(wordsLearned())]), h('small', null, ['كلمة'])])
      ])
    ];
    STAGES.forEach(function (st) {
      var bar = st.on ? h('div', { cls: 'bar' }, [h('i', { style: 'width:' + Math.round(100 * done / total) + '%' })]) : null;
      kids.push(h('button', { cls: 'stage ' + (st.on ? 'on' : 'off'), on: { click: function () { if (st.on) stage1(); } } }, [
        h('h2', null, [st.ar]), en('Stage ' + st.n + ' · ' + st.en),
        st.on ? ar('القطع 1–10 والمحطتان 1–2 جاهزة للتجربة · ' + done + ' من ' + total) : ar('قريبًا'), bar
      ]));
    });
    kids.push(h('div', { cls: 'row' }, [
      h('button', { cls: 'btn ghost', on: { click: shareScreen } }, ['أرسل تقدّمي للمعلم']),
      h('a', { cls: 'btn ghost', href: 'teacher.html' }, ['لوحة المعلم'])
    ]));
    render(kids);
  }

  // ---------- stage 1 path ----------
  function stage1() {
    var kids = [h('div', { cls: 'hdr' }, [h('button', { cls: 'x', on: { click: home } }, ['→']), h('b', null, ['Stage 1 · Starters'])])];
    if (!S.placement && stageProgress() === 0) {
      kids.push(h('div', { cls: 'card' }, [ar('اختبار تحديد المستوى: 20 كلمة سريعة. الكلمات اللي تعرفها ما تعيدها، وتبدأ من أول قطعة بيها كلمات جديدة عليك.'),
        h('div', { cls: 'row', style: 'margin:10px 0 0' }, [h('button', { cls: 'btn', on: { click: placement } }, ['ابدأ الاختبار']), h('button', { cls: 'btn ghost', on: { click: function () { S.placement = { open: [], known: [] }; save(); stage1(); } } }, ['أبدأ من الأول'])])]));
    }
    var path = h('div', { cls: 'path' });
    SEQ.forEach(function (it, i) {
      var open = unlocked(i), done = isDone(it);
      var label, sub, right = '';
      if (it.kind === 'p') {
        label = it.id + '  ' + it.data.title; sub = it.data.topic;
        if (S.p[it.id]) right = '👑'.repeat(S.p[it.id].crowns) + ' ' + S.p[it.id].score + '%';
        else if (S.placement && S.placement.open.indexOf(it.id) >= 0) right = 'تعرفها';
      } else {
        label = it.id.replace('Checkpoint', 'المحطة'); sub = 'اختبار شامل: النجاح 70% ، والإملاء 60%';
        var r = S.c[it.id]; if (r) right = (r.passed ? '✔ ' : '✖ ') + r.a + '/25 · ' + r.f + '/10';
      }
      path.appendChild(h('button', { cls: 'node' + (done ? ' done' : '') + (open ? '' : ' lock') + (it.kind === 'c' ? ' cp' : ''), on: { click: function () { if (!open) return; if (it.kind === 'p') lesson(it.data); else checkpoint(it.data); } } }, [
        h('div', { cls: 'dot' }, [done ? '✔' : (open ? (it.kind === 'c' ? '★' : String(i + 1 - SEQ.slice(0, i).filter(function (x) { return x.kind === 'c'; }).length)) : '🔒')]),
        h('div', null, [en(label), ar(sub)]), h('div', { cls: 'crowns' }, [right])
      ]));
    });
    kids.push(path);
    var due = dueWords(50);
    if (due.length) kids.push(h('button', { cls: 'btn ghost wide', on: { click: function () { practice(); } } }, ['مراجعة الكلمات (' + due.length + ')']));
    render(kids);
  }

  // ---------- spaced review ----------
  function addMissed(words) {
    words.forEach(function (w) { if (!D.lexicon[w] || FUNC[w]) return; var m = S.missed[w] || { box: 0 }; m.box = 0; m.next = S.done + 1; S.missed[w] = m; });
  }
  function dueWords(max) {
    var out = [];
    Object.keys(S.missed).forEach(function (w) { if (S.missed[w].next <= S.done + 1) out.push(w); });
    // words from passages 1, 3 and 7 back
    var order = D.passages.filter(function (p) { return S.p[p.id]; }).map(function (p) { return p.id; });
    [1, 3, 7].forEach(function (back) {
      var id = order[order.length - back]; if (!id) return;
      var p = D.passages.filter(function (x) { return x.id === id; })[0];
      p.new.forEach(function (w) { if (!FUNC[w] && D.lexicon[w] && out.indexOf(w) < 0) out.push(w); });
    });
    return out.slice(0, max);
  }
  var GAPS = [1, 3, 7];
  function reviewed(w, ok) {
    var m = S.missed[w]; if (!m) return;
    if (ok) { m.box++; if (m.box >= GAPS.length) delete S.missed[w]; else m.next = S.done + GAPS[m.box]; }
    else { m.box = 0; m.next = S.done + 1; }
  }
  function meaningItem(w) {
    var others = shuffle(Object.keys(D.lexicon).filter(function (x) { return x !== w && D.lexicon[x] !== D.lexicon[w] && !FUNC[x]; })).slice(0, 2);
    var opts = shuffle([w].concat(others));
    return { kind: 'mc', q: w, qEn: true, speakQ: true, options: opts.map(function (o) { return D.lexicon[o]; }), answer: opts.indexOf(w), optAr: true, word: w };
  }

  // ---------- generic runner (lesson, review, placement) ----------
  function runner(cfg) {
    var screens = cfg.screens, i = 0, hearts = cfg.hearts || 0, right = 0, graded = 0, wrongWords = [];
    function bar() {
      return h('div', { cls: 'hdr' }, [
        h('button', { cls: 'x', on: { click: function (ev) { var b = ev.currentTarget; if (b.getAttribute('data-sure')) { if (window.speechSynthesis) speechSynthesis.cancel(); cfg.quit(); } else { b.setAttribute('data-sure', '1'); b.textContent = '✕ اضغط مرة ثانية للخروج'; b.style.fontSize = '14px'; } } } }, ['✕']),
        h('div', { cls: 'prog' }, [h('i', { style: 'width:' + Math.round(100 * i / screens.length) + '%' })]),
        hearts ? h('div', { cls: 'hearts' }, ['❤ ' + hearts]) : null
      ]);
    }
    function next() { i++; if (i >= screens.length) { cfg.finish({ right: right, graded: graded, wrong: wrongWords }); return; } show(); }
    function result(ok, sc, correctText) {
      if (sc.graded !== false) { graded++; if (ok) right++; else { if (hearts) hearts--; (sc.words || []).forEach(function (w) { wrongWords.push(w); }); } }
      if (sc.word && cfg.onWord) cfg.onWord(sc.word, ok);
      if (cfg.onResult) cfg.onResult(sc, ok);
      var f = h('div', { cls: 'feed ' + (ok ? 'ok' : 'bad') }, [
        h('b', null, [ok ? 'أحسنت! ✔' : 'الجواب الصحيح:']),
        ok ? null : en(correctText),
        h('button', { cls: 'btn wide', style: 'margin:10px 0 0;width:100%;background:' + (ok ? 'var(--ok)' : 'var(--bad)'), on: { click: function () { if (hearts === 0 && cfg.hearts) { cfg.outOfHearts(); return; } next(); } } }, ['متابعة'])
      ]);
      app.appendChild(f); f.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
    function show() {
      var sc = screens[i], body = [bar()];
      if (sc.step) body.push(h('div', { cls: 'step' }, [sc.step]));
      var card = h('div', { cls: 'card' });
      body.push(card);
      if (sc.kind === 'info') {
        sc.build(card);
        body.push(h('button', { cls: 'btn wide', on: { click: next } }, [sc.btn || 'متابعة']));
        render(body); if (sc.onShow) sc.onShow(); return;
      }
      if (sc.kind === 'mc') {
        if (sc.intro) card.appendChild(ar(sc.intro));
        var qbox = h('div', { cls: 'q' });
        if (sc.qEn) { qbox.appendChild(h('div', { cls: 'en', style: 'font-size:24px;font-weight:700' }, [sc.q, ' ', h('button', { cls: 'spk', on: { click: function () { speak(sc.q); } } }, ['🔊'])])); }
        else mixed(sc.q).forEach(function (e) { qbox.appendChild(e); });
        card.appendChild(qbox);
        var opts = h('div', { cls: 'opts' }), answered = false;
        sc.options.forEach(function (o, j) {
          var b = h('button', { cls: 'opt', style: sc.optAr ? 'direction:rtl;text-align:right;font-family:Tajawal,sans-serif' : '', on: { click: function () {
            if (answered) return; answered = true;
            b.classList.add(j === sc.answer ? 'ok' : 'bad');
            if (j !== sc.answer) opts.children[sc.answer].classList.add('ok');
            if (!sc.optAr) speak(sc.options[sc.answer]);
            result(j === sc.answer, sc, sc.options[sc.answer]);
          } } }, [o]);
          opts.appendChild(b);
        });
        card.appendChild(opts); render(body);
        if (sc.speakQ) speak(sc.q);
        return;
      }
      if (sc.kind === 'pairs') {
        card.appendChild(ar(sc.intro || 'صِل الكلمة بمعناها'));
        var L = shuffle(sc.pairs.map(function (p, k) { return { t: p.en, k: k, side: 'en' }; }));
        var R2 = shuffle(sc.pairs.map(function (p, k) { return { t: p.ar, k: k, side: 'ar' }; }));
        var grid = h('div', { cls: 'pairs', style: 'margin-top:10px' }), sel = null, left = sc.pairs.length, mistakes = 0;
        for (var r = 0; r < L.length; r++) {
          [L[r], R2[r]].forEach(function (cell) {
            var b = h('button', { cls: 'pair', style: cell.side === 'en' ? 'direction:ltr;font-family:Andika,sans-serif;font-size:17px' : '' , on: { click: function () {
              if (b.classList.contains('gone')) return;
              if (cell.side === 'en') speak(cell.t);
              if (!sel) { sel = { b: b, c: cell }; b.classList.add('sel'); return; }
              if (sel.c.side === cell.side) { sel.b.classList.remove('sel'); sel = { b: b, c: cell }; b.classList.add('sel'); return; }
              if (sel.c.k === cell.k) { sel.b.classList.add('gone'); b.classList.add('gone'); sel = null; left--; if (left === 0) { var ok = mistakes === 0; result(ok, sc, sc.pairs.map(function (p) { return p.en + ' = ' + p.ar; }).join('   ')); } }
              else { mistakes++; b.classList.add('bad'); var sb = sel.b; setTimeout(function () { b.classList.remove('bad'); sb.classList.remove('sel'); }, 400); sel = null; }
            } } }, [cell.t]);
            grid.appendChild(b);
          });
        }
        card.appendChild(grid); render(body); return;
      }
      if (sc.kind === 'build') {
        card.appendChild(ar(sc.intro || 'رتّب الكلمات'));
        var ansRow = h('div', { cls: 'tiles' }), bank = h('div', { cls: 'tiles', style: 'border-bottom:0' }), chosen = [];
        shuffle(sc.tiles).forEach(function (t) {
          var tb = h('button', { cls: 'tile', on: { click: function () {
            if (tb.parentNode === bank) { ansRow.appendChild(tb); chosen.push(t); } else { bank.appendChild(tb); chosen.splice(chosen.indexOf(t), 1); }
          } } }, [t]);
          bank.appendChild(tb);
        });
        card.appendChild(ansRow); card.appendChild(bank);
        var chk = h('button', { cls: 'btn wide', on: { click: function () {
          chk.disabled = true;
          var said = chosen.join(' ').replace(/\s+([?.!,])/g, '$1');
          var ok = said.replace(/\s+/g, ' ') === sc.answer;
          speak(sc.answer); result(ok, sc, sc.answer);
        } } }, ['تحقّق']);
        body.push(chk); render(body); return;
      }
      if (sc.kind === 'type') {
        if (sc.intro) card.appendChild(ar(sc.intro));
        if (sc.pattern) card.appendChild(h('div', { cls: 'en big' }, [sc.pattern]));
        if (sc.listen) card.appendChild(h('div', { cls: 'center' }, [h('button', { cls: 'btn', on: { click: function () { speak(sc.answer, 0.7); } } }, ['🔊 استمع'])]));
        var inp = h('input', { cls: 'typed', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', style: 'margin-top:10px' });
        card.appendChild(inp);
        var go = h('button', { cls: 'btn wide', on: { click: function () {
          go.disabled = true; var ok = inp.value.trim().toLowerCase() === sc.answer.toLowerCase(); result(ok, sc, sc.answer);
        } } }, ['تحقّق']);
        body.push(go); render(body); if (sc.listen) setTimeout(function () { speak(sc.answer, 0.7); }, 300); return;
      }
    }
    show();
  }

  // ---------- lesson builder ----------
  function itemsWords(p, texts) { // which new words appear in an item, for spaced review
    var t = texts.join(' ').toLowerCase(); return p.new.filter(function (w) { return !FUNC[w] && new RegExp('\\b' + w).test(t); });
  }
  function lesson(p) {
    var sc = [];
    // review station
    var due = dueWords(5);
    due.forEach(function (w, k) { var it = meaningItem(w); it.step = 'محطة المراجعة · ' + (k + 1) + '/' + due.length; it.graded = false; sc.push(it); });
    // 1 read
    sc.push({ kind: 'info', step: '1. اقرأ واستمع', build: function (card) {
      card.appendChild(h('div', { cls: 'en', style: 'font-size:22px;font-weight:700' }, [p.id + '  ' + p.title]));
      card.appendChild(ar(p.topic));
      card.appendChild(h('button', { cls: 'btn ghost say', on: { click: function () { speakQueue(p.text.map(function (l) { return l.t; })); } } }, ['🔊 استمع للقطعة كلها']));
      p.text.forEach(function (l) {
        var row = h('button', { cls: 'line', on: { click: function () { speak(l.t); } } }, [h('b', null, [l.s + ':']), h('div', { cls: 'en', html: highlight(l.t, p.new) })]);
        card.appendChild(row);
      });
      card.appendChild(h('div', { cls: 'mut', style: 'margin-top:8px' }, ['اضغط على أي سطر لتسمعه. الكلمات الملوّنة جديدة.']));
    } });
    // 2 understand
    p.comp.forEach(function (c, k) { sc.push({ kind: 'mc', step: '2. افهم · ' + (k + 1) + '/' + p.comp.length, q: c.q, options: c.options, answer: c.answer, words: itemsWords(p, c.options.concat([c.q])) }); });
    // 3 words
    sc.push({ kind: 'info', step: '3. الكلمات', build: function (card) {
      var g = h('div', { cls: 'gl' });
      p.glosses.forEach(function (x) { g.appendChild(h('div', { cls: 'en' }, [x.en])); g.appendChild(ar(x.ar)); g.appendChild(h('button', { cls: 'spk', on: { click: function () { speak(x.en.replace(/'m = am|'s = is/, '')); } } }, ['🔊'])); });
      card.appendChild(g);
    } });
    sc.push({ kind: 'pairs', step: '3. الكلمات · صِل', pairs: p.match, words: p.match.map(function (m) { return m.en.toLowerCase(); }) });
    p.box.items.forEach(function (it, k) {
      var label = it.replace(/\s*\(([\u0600-\u06FF ]+)\)\s*/, function (m, x) { return '  — ' + x; });
      sc.push({ kind: 'mc', step: '3. الكلمات · أكمل من الصندوق ' + (k + 1) + '/4', intro: 'الصندوق: ' + p.box.words.join(' · '), q: label, options: p.box.words, answer: p.box.words.indexOf(p.box.answers[k]), words: [p.box.answers[k].toLowerCase()] });
    });
    // 4 grammar
    sc.push({ kind: 'info', step: '4. القواعد', build: function (card) {
      p.rule.forEach(function (r) { card.appendChild(ar(r.ar)); card.appendChild(h('div', { cls: 'en', style: 'font-weight:700;color:var(--blue);margin:2px 0 10px' }, [r.en])); });
    } });
    p.gitems.forEach(function (g, k) {
      var st = '4. القواعد · ' + (k + 1) + '/' + p.gitems.length;
      if (g.type === 'build') sc.push({ kind: 'build', step: st, intro: p.task, tiles: g.tiles, answer: g.answer });
      else sc.push({ kind: 'mc', step: st, intro: p.task, q: g.frame || '—', options: g.options, answer: g.options.indexOf(g.answer) });
    });
    // 5 function
    p.func.forEach(function (f, k) { sc.push({ kind: 'mc', step: '5. ماذا تقول؟ · ' + (k + 1) + '/' + p.func.length, intro: p.fname, q: f.q, options: f.options, answer: f.answer }); });
    // 6 dialogue and role-play
    sc.push({ kind: 'info', step: '6. المحاورة: استمع', build: function (card) {
      p.dialogue.forEach(function (l) { card.appendChild(h('button', { cls: 'line', on: { click: function () { speak(roleText(l, 'app')); } } }, [h('b', null, [l.s + ':']), h('div', { cls: 'en' }, [l.t])])); });
      card.appendChild(h('div', { style: 'height:8px' }));
      p.analysis.forEach(function (a) { card.appendChild(ar('• ' + a)); });
    }, onShow: function () { speakQueue(p.dialogue.map(function (l) { return roleText(l, 'app'); })); } });
    sc.push(rolePlay(p, 'You', '6. لعب الأدوار: أنتَ You والتطبيق Itqan'));
    sc.push(rolePlay(p, 'Itqan', '6. بدّلوا الأدوار: أنتَ Itqan والتطبيق You'));
    runner({ screens: sc, hearts: 5, quit: stage1,
      onWord: function (w, ok) { reviewed(w, ok); },
      outOfHearts: function () { render([h('div', { cls: 'card center' }, [h('div', { cls: 'big' }, ['💔']), ar('خلصت القلوب. راجع القطعة وجرّب مرة ثانية.'), h('button', { cls: 'btn wide', on: { click: function () { lesson(p); } } }, ['أعِد الدرس']), h('button', { cls: 'btn ghost wide', on: { click: stage1 } }, ['رجوع'])])]); addMissed(p.new); save(); },
      finish: function (r) {
        var score = r.graded ? Math.round(100 * r.right / r.graded) : 100;
        var crowns = score >= 90 ? 3 : score >= 75 ? 2 : 1;
        var prev = S.p[p.id];
        if (!prev) S.done++;
        S.p[p.id] = { score: prev ? Math.max(prev.score, score) : score, crowns: prev ? Math.max(prev.crowns, crowns) : crowns, last: score, tries: (prev ? prev.tries : 0) + 1, date: Date.now() };
        addMissed(r.wrong); touchStreak(); var xp = 10 + Math.round(score / 10); S.xp += xp; save();
        render([h('div', { cls: 'card center' }, [h('div', { cls: 'big' }, ['👑'.repeat(crowns)]), h('h2', null, ['أحسنت يا ' + S.name + '!']), en(p.id + '  ' + p.title, 'center'),
          ar('الدرجة: ' + score + '% · +' + xp + ' XP · 🔥 ' + S.streak), r.wrong.length ? ar('كلمات للمراجعة: ' + r.wrong.filter(function (w, k, a) { return a.indexOf(w) === k; }).join('، ')) : null,
          h('button', { cls: 'btn wide', on: { click: stage1 } }, ['متابعة'])])]);
      } });
  }
  function roleText(l, who) { // the app speaks: placeholders become its own answers
    var t = l.t;
    if (l.s === 'You' && who === 'app') t = t.replace(/\(اسمك\)/g, 'Itqan').replace(/\(اسم صديقك\)/g, 'Hani');
    return t;
  }
  function rolePlay(p, mine, step) {
    return { kind: 'info', step: step, btn: 'أكملت المحاورة', build: function (card) {
      var lines = p.dialogue, k = 0;
      var box = h('div');
      card.appendChild(ar(mine === 'You' ? 'التطبيق يقول سطور Itqan. أنتَ تقول سطور You بصوت عالٍ ثم تضغط «قلتها».' : 'الآن أنتَ Itqan. قل سطور Itqan، والتطبيق يجاوب بسطور You.'));
      card.appendChild(box);
      function step2() {
        if (k >= lines.length) { box.appendChild(h('div', { cls: 'center', style: 'margin-top:10px' }, [h('b', null, ['✔ أحسنت'])])); S.xp += 2; save(); return; }
        var l = lines[k++], meLine = l.s === mine;
        var row = h('div', { cls: 'line', style: meLine ? 'background:#f5f3ff;border-radius:10px;padding:8px' : '' }, [h('b', null, [l.s + ':']), h('div', { cls: 'en' }, [l.t])]);
        box.appendChild(row);
        if (meLine) {
          var b = h('button', { cls: 'btn say', on: { click: function () { b.remove(); step2(); } } }, ['🎤 قلتها']);
          var hear = h('button', { cls: 'btn ghost say', style: 'margin-inline-start:8px', on: { click: function () { speak(roleText(l, 'app')); } } }, ['🔊 كيف أقولها؟']);
          var w = h('div', { style: 'margin:4px 0 8px' }, [b, hear]); box.appendChild(w);
          b.addEventListener('click', function () { w.remove(); });
        } else {
          speakQueue([roleText(l, 'app')], function () { step2(); });
        }
      }
      setTimeout(step2, 300);
    } };
  }

  // ---------- practice (spaced review on its own) ----------
  function practice() {
    var words = dueWords(10); if (!words.length) { stage1(); return; }
    var sc = words.map(function (w, k) { var it = meaningItem(w); it.step = 'مراجعة · ' + (k + 1) + '/' + words.length; return it; });
    runner({ screens: sc, quit: stage1, onWord: function (w, ok) { reviewed(w, ok); }, finish: function (r) { touchStreak(); S.xp += 5; save();
      render([h('div', { cls: 'card center' }, [h('div', { cls: 'big' }, ['🌴']), ar('خلصت المراجعة: ' + r.right + ' من ' + r.graded), h('button', { cls: 'btn wide', on: { click: stage1 } }, ['متابعة'])])]); } });
  }

  // ---------- placement test ----------
  function placement() {
    var sc = [], map = [];
    D.passages.forEach(function (p) {
      var ws = p.new.filter(function (w) { return !FUNC[w] && D.lexicon[w]; }).slice(0, 2);
      ws.forEach(function (w) { var it = meaningItem(w); it.step = 'تحديد المستوى · ' + p.id; it.graded = true; it.pid = p.id; sc.push(it); map.push(p.id); });
    });
    var known = {}; var wrongBy = {};
    runner({ screens: sc, quit: stage1, onWord: function (w, ok) { var pid = sc.filter(function (s) { return s.word === w; })[0].pid; if (!ok) wrongBy[pid] = 1; else known[w] = 1; },
      finish: function () {
        var open = [];
        for (var i = 0; i < D.passages.length; i++) { var id = D.passages[i].id; if (wrongBy[id]) break; open.push(id); }
        S.placement = { open: open, known: Object.keys(known), date: Date.now() }; save();
        render([h('div', { cls: 'card center' }, [h('div', { cls: 'big' }, ['🎯']),
          ar(open.length ? 'تعرف كلمات ' + open.length + ' قطع. هاي القطع مفتوحة لك، والمحطات تبقى لازم تنجح بيها حتى تعبر.' : 'نبدأ من القطعة الأولى.'),
          h('button', { cls: 'btn wide', on: { click: stage1 } }, ['متابعة'])])]);
      } });
  }

  // ---------- checkpoint ----------
  function checkpoint(c) {
    var sc = [];
    sc.push({ kind: 'info', step: 'A. اقرأ', build: function (card) {
      card.appendChild(ar(c.id.replace('Checkpoint', 'المحطة') + ' · النجاح 70% (' + c.passmark + ' من 25)، والإملاء 60% (' + c.spell_pass + ' من 10)'));
      c.reading.forEach(function (l) { card.appendChild(h('button', { cls: 'line', on: { click: function () { speak(l.t); } } }, [h('b', null, [l.s + ':']), h('div', { cls: 'en' }, [l.t])])); });
    } });
    c.read_items.forEach(function (it, k) { sc.push({ kind: 'mc', part: 'A', step: 'A. اقرأ · ' + (k + 1) + '/5', q: it.q, options: it.options, answer: it.answer }); });
    sc.push({ kind: 'pairs', part: 'A', four: true, step: 'B. صِل (1)', pairs: c.words.slice(0, 4) });
    sc.push({ kind: 'pairs', part: 'A', four: true, step: 'B. صِل (2)', pairs: c.words.slice(4, 8) });
    c.box.items.forEach(function (it, k) { sc.push({ kind: 'mc', part: 'A', step: 'C. الصندوق · ' + (k + 1) + '/4', intro: 'الصندوق: ' + c.box.words.join(' · '), q: it, options: c.box.words, answer: c.box.words.indexOf(c.box.answers[k]) }); });
    c.grammar.forEach(function (it, k) { sc.push({ kind: 'mc', part: 'A', step: 'D. القواعد · ' + (k + 1) + '/4', q: it.q, options: it.options, answer: it.answer }); });
    c.func.forEach(function (it, k) { sc.push({ kind: 'mc', part: 'A', step: 'E. ماذا تقول؟ · ' + (k + 1) + '/4', q: it.q, options: it.options, answer: it.answer }); });
    c.spell.forEach(function (it, k) { sc.push({ kind: 'type', part: 'F', step: 'F. الإملاء · ' + (k + 1) + '/10', intro: 'اكتب الكلمة كاملة:', pattern: it.pattern, answer: it.answer, words: [it.answer] }); });
    c.dictation.forEach(function (w, k) { sc.push({ kind: 'type', part: 'F', step: 'F. الإملاء · ' + (k + 6) + '/10', intro: 'استمع واكتب الكلمة:', listen: true, answer: w, words: [w] }); });
    var a = 0, f = 0, missedW = [];
    runner({ screens: sc, quit: stage1,
      onResult: function (sx, ok) {
        if (sx.part === 'F') { if (ok) f++; else missedW.push(sx.answer.toLowerCase()); }
        else if (sx.part === 'A') { if (sx.kind === 'pairs') a += ok ? 4 : 2; else if (ok) a++; }
      },
      finish: function () {
        var passed = a >= c.passmark && f >= c.spell_pass;
        var prev = S.c[c.id];
        S.c[c.id] = { a: prev && prev.passed && prev.a > a ? prev.a : a, f: prev && prev.passed && prev.f > f ? prev.f : f, passed: passed || !!(prev && prev.passed), tries: ((prev && prev.tries) || 0) + 1, date: Date.now(), lastA: a, lastF: f };
        if (!passed) addMissed(missedW);
        touchStreak(); if (passed) S.xp += 30; save();
        render([h('div', { cls: 'card center' }, [h('div', { cls: 'big' }, [passed ? '🏆' : '📘']),
          h('h2', null, [passed ? 'نجحت! انفتحت القطع التالية' : 'ما عبرت المحطة هالمرة']),
          ar('الأقسام A–E: ' + a + ' من 25 (النجاح ' + c.passmark + ') · الإملاء: ' + f + ' من 10 (النجاح ' + c.spell_pass + ')'),
          passed ? null : ar('الكلمات اللي غلطت بيها راحت للمراجعة. راجعها ثم أعِد المحطة.'),
          h('button', { cls: 'btn wide', on: { click: stage1 } }, ['متابعة'])])]);
      } });
  }

  // ---------- share progress ----------
  function progressCode() {
    var o = { n: S.name, c: S.cls, xp: S.xp, st: S.streak, t: Date.now(), p: {}, k: {}, m: Object.keys(S.missed), pl: S.placement ? S.placement.open.length : null };
    Object.keys(S.p).forEach(function (id) { o.p[id] = [S.p[id].score, S.p[id].crowns, S.p[id].tries, S.p[id].date]; });
    Object.keys(S.c).forEach(function (id) { o.k[id] = [S.c[id].a, S.c[id].f, S.c[id].passed ? 1 : 0, S.c[id].tries, S.c[id].date]; });
    return 'ITQ1:' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  }
  function shareScreen() {
    var code = progressCode();
    var ta = h('textarea', { readonly: 'readonly' }, [code]);
    render([h('div', { cls: 'hdr' }, [h('button', { cls: 'x', on: { click: home } }, ['→']), h('b', null, ['أرسل تقدّمي للمعلم'])]),
      h('div', { cls: 'card' }, [ar('هذا رمز تقدّمك. أرسله لمعلمك (واتساب أو تيليگرام)، والمعلم يلصقه بلوحة المعلم.'), h('div', { style: 'height:8px' }), ta,
        h('div', { cls: 'row', style: 'margin:10px 0 0' }, [
          h('button', { cls: 'btn', on: { click: function () { if (navigator.share) navigator.share({ text: code }).catch(function () {}); else { ta.select(); document.execCommand('copy'); } } } }, ['مشاركة']),
          h('button', { cls: 'btn ghost', on: { click: function () { ta.select(); try { navigator.clipboard.writeText(code); } catch (e) { document.execCommand('copy'); } } } }, ['نسخ'])
        ])])]);
  }

  window.__itqan = { S: function () { return S; }, SEQ: SEQ };
  home();
})();
