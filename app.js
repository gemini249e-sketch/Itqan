// Itqan prototype engine: Stage 1, Level 1, Unit 1. Plain script, no build step.
{
const $ = s => document.querySelector(s);
const app = $('#app');
const IMG = n => `img/${n}.jpg`;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SPK = '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

// ---------- saved progress (this phone only) ----------
const KEY = 'itqan-s1-u1-v1';
let P = { done:{}, xp:0, stars:0, streak:0, day:'', review:[] };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) P = Object.assign(P, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`; };

// ---------- voice (phone's own English voice) ----------
let voice = null;
const pickVoice = () => { try { const vs = speechSynthesis.getVoices(); voice = vs.find(v => /en[-_]GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null; } catch (e) {} };
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
function say(text, then) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : 'en-GB'; if (voice) u.voice = voice; u.rate = 0.8;
    if (then) u.onend = then;
    speechSynthesis.speak(u);
  } catch (e) { if (then) then(); }
}
const sayBtn = (text, cls = '') => `<button class="say ${cls}" data-say="${esc(text)}" aria-label="اسمع">${SPK}${cls.includes('bigsay') ? '' : `<span class="en">${esc(text)}</span>`}</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say); });

// ---------- mascot and palm ----------
function mascot(size = 64, sad = false) {
  const mouth = sad ? 'M28 47 Q32 44 36 47' : 'M27 45 Q32 50 37 45';
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linecap="round" fill="none">
  <path d="M32 18 Q20 8 6 12" stroke="#22c55e" stroke-width="5"/><path d="M32 18 Q44 8 58 12" stroke="#16a34a" stroke-width="5"/>
  <path d="M32 18 Q18 16 10 26" stroke="#4ade80" stroke-width="5"/><path d="M32 18 Q46 16 54 26" stroke="#15803d" stroke-width="5"/>
  <path d="M32 18 Q31 8 34 3" stroke="#86efac" stroke-width="5"/></g>
  <rect x="21" y="20" width="22" height="36" rx="10" fill="#d6a46c"/><path d="M23 30h18M23 38h18M24 46h16" stroke="#b9854e" stroke-width="2"/>
  <circle cx="28" cy="37" r="2.6" fill="#3b2412"/><circle cx="36" cy="37" r="2.6" fill="#3b2412"/>
  <path d="${mouth}" stroke="#3b2412" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="25" cy="42" r="2" fill="#f9a8a8" opacity=".7"/><circle cx="39" cy="42" r="2" fill="#f9a8a8" opacity=".7"/>
  <ellipse cx="32" cy="58" rx="16" ry="3.5" fill="#e7d9c6"/></svg>`;
}
// palm that grows one leaf per finished lesson (blueprint: "each lesson adds a leaf")
function palm(n, size = 90) {
  const leaves = [['M40 26 Q22 12 4 18','#22c55e'],['M40 26 Q58 12 76 18','#16a34a'],['M40 26 Q20 22 10 38','#4ade80'],['M40 26 Q60 22 70 38','#15803d'],['M40 26 Q34 8 28 2','#86efac'],['M40 26 Q46 8 52 2','#65a30d']];
  return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" aria-hidden="true"><path d="M38 28 Q36 52 34 74 h10 Q42 52 42 28z" fill="#c08a52"/>
  ${leaves.map((l, i) => `<path d="${l[0]}" stroke="${i < n ? l[1] : '#e5e7eb'}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}
  <ellipse cx="39" cy="75" rx="18" ry="3" fill="#e7d9c6"/></svg>`;
}

// ---------- home ----------
function home() {
  try { window.speechSynthesis.cancel(); } catch (e) {}
  const nDone = Object.keys(P.done).length;
  app.innerHTML = `
  <div class="top">${mascot(56)}<div><h1 class="en">Itqan English</h1><div class="ar">المرحلة الأولى · المستوى الأول (الأول الابتدائي)</div></div></div>
  <div class="stats">
    <div><b>${P.xp}</b><small>نقاط XP</small></div>
    <div><b>${P.streak}</b><small>أيام متتالية</small></div>
    <div><b>${P.stars}</b><small>نجوم صوت</small></div>
    <div><b>${nDone}/6</b><small>أوراق السعفة</small></div>
  </div>
  <div class="unit"><div><small class="en">Stage 1 · Level 1 · Unit 1</small><b class="en">Hello</b><div class="ar">عنوان الوحدة من كتاب الطالب ص 8</div></div>${palm(nDone, 70)}</div>
  <div class="path">${LESSONS.map(L => `
    <div class="node ${P.done[L.id] ? 'done' : ''}" style="--c1:${L.color[0]};--c2:${L.color[1]}">
      <button data-go="${L.id}" aria-label="Lesson ${L.id}">${P.done[L.id] ? '✓' : L.id}</button>
      <div class="en">${esc(L.en)}</div><div class="ar">${esc(L.ar)}</div>
    </div>`).join('')}
  </div>
  <div class="grove">${palm(nDone, 64)}<div><p class="ar">كل درس يضيف ورقة للسعفة. من تخلص الدروس الستة تكمل نخلة الوحدة.</p></div></div>
  <div class="note ar">
    <p><b>تشغيله مثل تطبيق:</b> افتح الرابط بكروم على الموبايل ← اضغط ⋮ ← «إضافة إلى الشاشة الرئيسية».</p>
    <p>الصوت من صوت الإنكليزي الموجود بالموبايل. إذا ما طلع صوت: الإعدادات ← اللغة ← تحويل النص إلى كلام.</p>
  </div>
  <div class="foot">نموذج أولي. الجمل والصور من كتاب English for Iraq الأول الابتدائي، الوحدة 1 فقط. التقدّم محفوظ على هذا الجهاز.
    <button class="say" id="reset" style="font-size:13px;min-height:36px;margin-top:6px">مسح التقدّم</button></div>`;
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => startLesson(+b.dataset.go));
  $('#reset').onclick = () => { P = { done:{}, xp:0, stars:0, streak:0, day:'', review:[] }; save(); home(); };
}

// ---------- lesson runner ----------
let L, si, run;
function startLesson(id) {
  L = LESSONS.find(x => x.id === id); si = 0;
  run = { right:0, total:0, stars:0, xp:0, wrong:[] };
  screen();
}
function frame(inner) {
  const S = SCREENS[si];
  app.style.setProperty('--c1', L.color[0]); app.style.setProperty('--c2', L.color[1]);
  app.innerHTML = `
  <div class="bar"><button class="x" id="quit" aria-label="خروج">×</button>
    <div class="prog">${SCREENS.map((_, i) => `<i class="${i < si ? 'on' : i === si ? 'now' : ''}"></i>`).join('')}</div>
    <span class="xp">${run.xp} XP</span></div>
  <div class="sname"><span class="en">${si + 1}. ${S.en}</span><span class="ar">${S.ar}</span></div>
  <div class="body" id="body">${inner}</div>
  <div class="next"><button class="btn" id="next" disabled>التالي</button></div>`;
  $('#quit').onclick = home;
  $('#next').onclick = () => { si++; si < SCREENS.length ? screen() : home(); };
  window.scrollTo(0, 0);
  return $('#body');
}
const ready = (label) => { const b = $('#next'); if (b) { b.disabled = false; if (label) b.textContent = label; } };
const score = (ok, item) => { run.total++; if (ok) { run.right++; run.xp += 10; } else if (item) run.wrong.push(item); updXP(); };
const updXP = () => { const x = app.querySelector('.xp'); if (x) x.textContent = run.xp + ' XP'; };
const star = () => { run.stars++; run.xp += 5; updXP(); };

function screen() {
  const k = SCREENS[si].k, d = L[k];
  ({ remember, guess, listen, match, notice, practise, talk, check })[k](d);
}

// 1. Remember
function remember(d) {
  if (d.first) {
    const b = frame(`<div class="res">${mascot(110)}<p class="ar" style="font-size:16px">أهلاً! أنا <b>سَعَفة</b>. هذا أول درس، فما عندنا شي نتذكره بعد.</p>
      ${sayBtn('Hello.')}<p class="ar">اضغط واسمع.</p></div>`);
    b.querySelector('[data-say]').addEventListener('click', () => ready());
    return;
  }
  items(d.items, 'تذكّر من الدرس اللي فات، وخذ نقاط زيادة.');
}

// 2. Look and guess (no penalty)
function guess(d) {
  let top;
  if (d.colour) top = `<div class="ballwrap">${balloon(COLOURS[d.show].c)}</div>`;
  else top = `<img class="pic${WORDS[d.img] ? ' sm' : ''}" src="${IMG(d.img)}" alt="">`;
  const opt = o => d.pics ? `<button class="opt" data-o="${o}"><img src="${IMG(o)}" alt=""></button>`
                          : `<button class="opt ${d.big ? 'letter' : ''} en" data-o="${esc(o)}">${esc(o)}</button>`;
  const b = frame(`${top}<p class="ar q">${esc(d.q)}</p><div class="opts">${d.opts.map(opt).join('')}</div><div id="fb"></div>`);
  b.querySelectorAll('[data-o]').forEach(x => x.onclick = () => {
    b.querySelectorAll('[data-o]').forEach(y => { y.disabled = true; if (y.dataset.o === d.a) y.classList.add('right'); });
    say(d.a);
    $('#fb').innerHTML = `<div class="fb ok">${x.dataset.o === d.a ? 'تخمين صحيح!' : 'خلّينا نشوف سوية.'}</div>`;
    ready();
  });
}
function balloon(c) {
  return `<svg viewBox="0 0 120 160" width="150"><ellipse cx="60" cy="62" rx="44" ry="54" fill="${c}"/><ellipse cx="44" cy="40" rx="9" ry="14" fill="#fff" opacity=".35"/>
  <path d="M56 116 l4 8 l4 -8z" fill="${c}"/><path d="M60 124 q-8 14 2 34" stroke="#9ca3af" stroke-width="2" fill="none"/></svg>`;
}

// 3. Look and listen
function listen(d) {
  let html = `<p class="instr en">${esc(d.instr)}</p>`, need = 0;
  if (d.cards) {
    need = d.cards.length;
    html += `<div class="cards">${d.cards.map((c, i) => `<button class="card" data-i="${i}" data-txt="${esc(c.join('. '))}">
      <span class="L en">${c[0]}</span><span class="ws">${c.slice(1).map(w => `<div><img src="${IMG(w)}" alt=""><span class="en"><span class="k">${w[0]}</span>${w.slice(1)}</span></div>`).join('')}</span></button>`).join('')}</div>`;
  } else if (d.dialogs) {
    need = d.dialogs.length;
    html += d.dialogs.map((g, i) => `<div class="dlg"><img class="pic sm" src="${IMG(g.img)}" alt="">
      ${g.turns.map(t => `<div class="turn en"><small>${esc(t[0])}</small>${esc(t[1])}</div>`).join('')}
      <button class="say" data-play="${i}">${SPK}<span class="ar" style="color:inherit">اسمع الحوار</span></button></div>`).join('');
  } else if (d.colours) {
    need = d.colours.length;
    html += `<div class="cols">${d.colours.map((c, i) => `<button data-i="${i}" data-txt="${c}"><span class="sw" style="background:${COLOURS[c].c}"></span><span class="en">${c}</span><span class="ar">${COLOURS[c].ar}</span></button>`).join('')}</div>`;
  } else if (d.steps) {
    need = d.steps.length;
    html += `<img class="pic sm" src="${IMG('pr_1')}" alt=""><img class="pic sm" src="${IMG('pr_2')}" alt="">
      <div class="cols" style="grid-template-columns:repeat(4,minmax(0,1fr))">${d.steps.map((s, i) => `<button data-i="${i}" data-txt="${s[0]}"><b style="font-size:22px">${i + 1}</b><span class="en">${s[0]}</span><span class="ar">${s[2]}</span></button>`).join('')}</div>`;
  }
  html += `<div class="dlg"><p class="en" style="margin:0;font-size:17px">${esc(d.repeat)}</p>
    <button class="say" id="rep">⭐ <span class="ar" style="color:inherit">كرّرتها بصوت عالي</span></button></div>
    <p class="ar">اضغط على كل واحدة حتى تسمعها.</p>`;
  const b = frame(html), heard = new Set();
  const mark = i => { heard.add(i); if (heard.size >= need) ready(); };
  b.querySelectorAll('[data-txt]').forEach(x => x.onclick = () => { say(x.dataset.txt); x.classList.add('heard'); mark(x.dataset.i); });
  b.querySelectorAll('[data-play]').forEach(x => x.onclick = () => {
    const g = d.dialogs[+x.dataset.play], rows = x.parentElement.querySelectorAll('.turn'); let n = 0;
    const step = () => { rows.forEach(r => r.classList.remove('on')); if (n >= g.turns.length) return; rows[n].classList.add('on'); say(g.turns[n][1], () => { n++; setTimeout(step, 350); }); };
    step(); mark(x.dataset.play);
  });
  const rep = $('#rep'); rep.onclick = () => { if (rep.disabled) return; rep.disabled = true; star(); rep.innerHTML = '⭐ <span class="star">حصلت نجمة صوت</span>'; };
}

// 4. Word cards (match)
function match(d) {
  if (d.steps) return orderScreen(d.steps, 'رتّب خطوات المشروع.');
  let left, right;
  if (d.pairs) { left = d.pairs.map(w => [w, `<span class="en">${w}</span>`]); right = d.pairs.map(w => [w, `<img src="${IMG(w)}" alt="">`]); }
  else if (d.lines) { left = d.lines.map(k => [k, `<span class="en" style="font-size:18px">${esc(LINES[k].t)}</span>`]); right = d.lines.map(k => [k, `<img src="${IMG(LINES[k].img)}" alt="">`]); }
  else { left = d.colours.map(c => [c, `<span class="en">${c}</span>`]); right = d.colours.map(c => [c, `<span class="sw" style="background:${COLOURS[c].c};width:44px;height:44px"></span>`]); }
  const b = frame(`<p class="ar q">اضغط على الكلمة، بعدين على الصورة اللي تناسبها.</p>
    <div class="mt"><div class="col">${shuffle(left).map(x => `<button class="opt" data-l="${x[0]}">${x[1]}</button>`).join('')}</div>
    <div class="col">${shuffle(right).map(x => `<button class="opt" data-r="${x[0]}">${x[1]}</button>`).join('')}</div></div><div id="fb"></div>`);
  let pick = null, left_n = left.length, miss = 0;
  b.querySelectorAll('[data-l]').forEach(x => x.onclick = () => {
    b.querySelectorAll('[data-l]').forEach(y => y.classList.remove('picked')); x.classList.add('picked'); pick = x;
    const k = x.dataset.l; say(d.lines ? LINES[k].t : k);
  });
  b.querySelectorAll('[data-r]').forEach(x => x.onclick = () => {
    if (!pick) { $('#fb').innerHTML = '<div class="fb no">اختار كلمة أول.</div>'; return; }
    if (pick.dataset.l === x.dataset.r) {
      pick.classList.add('gone'); x.classList.add('gone'); pick = null; left_n--; $('#fb').innerHTML = '';
      if (left_n === 0) { score(miss < 2); $('#fb').innerHTML = '<div class="fb ok">أحسنت! كلها صحيحة.</div>'; ready(); }
    } else { miss++; x.classList.add('wrong'); setTimeout(() => x.classList.remove('wrong'), 400); }
  });
}

// 5. Notice the pattern
function notice(d) {
  let html = '';
  if (d.type === 'letters') html = d.rows.map(r => `<div class="nrow en"><b style="font-size:34px;color:var(--c2)">${r[0]}</b>
      ${r.slice(1).map(w => `<span><span class="k">${w[0]}</span>${w.slice(1)}</span>`).join('')}${sayBtn(r.join('. '), 'bigsay').replace('bigsay', '" style="width:48px;height:48px;justify-content:center;padding:0')}</div>`).join('');
  else if (d.type === 'lines') html = d.rows.concat(d.extra || []).map(r => `<div class="nrow"><span class="en">${esc(LINES[r[0]].t)}</span><span class="ar">${esc(r[1])}</span></div>`).join('');
  else if (d.type === 'pattern') html = d.rows.map(t => `<div class="nrow en"><span><span class="k">${esc(d.word)}</span>${esc(t.slice(d.word.length))}</span>${sayBtn(t, 'bigsay').replace('bigsay', '" style="width:48px;height:48px;justify-content:center;padding:0')}</div>`).join('');
  else if (d.type === 'steps') html = L.listen.steps.map((s, i) => `<div class="nrow"><span class="en"><b>${i + 1}</b> ${s[0]}</span><span class="ar">${s[2]}</span></div>`).join('')
      + `<p class="en" style="font-size:20px;margin:4px 0"><span class="k">Draw</span> and <span class="k">colour</span> a <span class="k">ball</span>.</p>`;
  else if (d.type === 'grid') html = `<div class="grid en">${d.grid.map((g, i) => `<button data-g="${g}" data-i="${i}">${g}</button>`).join('')}</div>`;
  const b = frame(`<p class="ar q" style="font-size:16px">${esc(d.ar)}</p>${html}`);
  if (d.type === 'grid') {
    let left = d.grid.filter(g => g === d.l).length;
    b.querySelectorAll('[data-g]').forEach(x => x.onclick = () => {
      if (x.dataset.g === d.l && !x.classList.contains('found')) { x.classList.add('found'); say(d.l); if (--left === 0) ready(); }
      else if (x.dataset.g !== d.l) { x.classList.add('opt', 'wrong'); setTimeout(() => x.classList.remove('opt', 'wrong'), 400); }
    });
  } else ready();
}

// 6. Practise
function practise(d) {
  if (d[0] && d[0].k === 'race') return race();
  items(d, 'تمرّن: كل جواب صح يعطيك 10 نقاط.');
}

// shared: run a list of quick items one by one inside one screen
function items(list, intro) {
  let n = 0;
  const b = frame(`<p class="ar q">${esc(intro)}</p><div id="it"></div>`);
  const next = () => { if (n >= list.length) { $('#it').innerHTML = `<div class="res">${mascot(90)}<div class="fb ok">خلصت! ${run.right} من ${run.total} صحيحة لحد الآن.</div></div>`; ready(); return; }
    renderItem(list[n], $('#it'), ok => { score(ok, list[n]); n++; setTimeout(next, ok ? 700 : 1300); }, n + 1, list.length); };
  next();
}
function renderItem(it, el, done, i, of) {
  const head = `<p class="ar" style="margin:0">${i} / ${of}</p>`;
  let html = head, correct, opts;
  const textOpt = (val, label) => `<button class="opt en" data-o="${esc(val)}">${esc(label)}</button>`;
  switch (it.k) {
    case 'pic':
      correct = it.say;
      html += `<div class="row" style="justify-content:center">${sayBtn(it.say, 'bigsay')}</div><p class="ar q" style="text-align:center">اسمع واختار الصورة.</p>
        <div class="opts">${shuffle(it.opts).map(o => `<button class="opt" data-o="${o}"><img src="${IMG(o)}" alt=""></button>`).join('')}</div>`; break;
    case 'first':
      correct = WORDS[it.w].l;
      html += `<img class="pic sm" src="${IMG(it.w)}" alt=""><p class="ar q">هاي الصورة تبدأ بأي حرف؟</p>
        <div class="opts">${shuffle(it.opts).map(o => `<button class="opt letter en" data-o="${o}">${o}</button>`).join('')}</div>`; break;
    case 'miss':
      correct = it.w[0];
      html += `<img class="pic sm" src="${IMG(it.w)}" alt=""><p class="en" style="font-size:34px;text-align:center;margin:0;letter-spacing:2px"><span class="k">_</span>${it.w.slice(1)}</p>
        <p class="ar q">شنو الحرف الناقص؟</p><div class="opts">${shuffle(it.opts).map(o => `<button class="opt letter en" data-o="${o}">${o}</button>`).join('')}</div>`; break;
    case 'scene':
      correct = it.say;
      html += `<div class="row" style="justify-content:center">${sayBtn(LINES[it.say].t)}</div><p class="ar q" style="text-align:center">اسمع واختار الصورة.</p>
        <div class="opts">${shuffle(it.opts).map(o => `<button class="opt" data-o="${o}"><img src="${IMG(LINES[o].img)}" alt=""></button>`).join('')}</div>`; break;
    case 'reply':
      correct = it.a;
      html += `<img class="pic sm" src="${IMG(LINES[it.line].img)}" alt="">
        <div class="turn en on"><small>${esc(it.who)}</small>${esc(LINES[it.line].t)} <button class="say" data-say="${esc(LINES[it.line].t)}" style="min-height:40px;padding:4px 10px">${SPK}</button></div>
        <p class="ar q">${esc(it.q || 'شنو الجواب؟')}</p><div class="opts" style="grid-template-columns:1fr">${shuffle(it.opts).map(o => textOpt(o, LINES[o].t)).join('')}</div>`; break;
    case 'gap':
      correct = it.a;
      html += (it.img ? `<img class="pic sm" src="${IMG(it.img)}" alt="">` : '') + `<p class="en" style="font-size:28px;text-align:center;margin:0">${esc(it.text).replace('___', '<span class="k">___</span>')}</p>
        <p class="ar q">اختار الكلمة الناقصة.</p><div class="opts">${shuffle(it.opts).map(o => textOpt(o, o)).join('')}</div>`; break;
    case 'colour':
      correct = it.say;
      html += `<div class="row" style="justify-content:center">${sayBtn(it.say, 'bigsay')}</div><p class="ar q" style="text-align:center">اسمع واختار اللون.</p>
        <div class="cols">${shuffle(it.opts).map(o => `<button class="opt" data-o="${o}" style="border-radius:50%;width:84px;height:84px;padding:0"><span class="sw" style="background:${COLOURS[o].c}"></span></button>`).join('')}</div>`; break;
    case 'order': return orderItem(it, el, done, head);
    case 'findl': return findItem(it, el, done, head);
  }
  el.innerHTML = html;
  if (it.k === 'pic' || it.k === 'colour') say(it.say); else if (it.k === 'scene') say(LINES[it.say].t);
  el.querySelectorAll('[data-o]').forEach(x => x.onclick = () => {
    const ok = x.dataset.o === correct;
    el.querySelectorAll('[data-o]').forEach(y => { y.disabled = true; if (y.dataset.o === correct) y.classList.add('right'); });
    if (!ok) x.classList.add('wrong');
    if (it.k === 'reply' || it.k === 'gap') say(it.k === 'reply' ? LINES[correct].t : correct);
    el.insertAdjacentHTML('beforeend', `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'أحسنت!' : 'الجواب الصحيح ملوّن بالأخضر.'}</div>`);
    done(ok);
  });
}
function orderItem(it, el, done, head) {
  const parts = shuffle(it.parts); let built = [];
  el.innerHTML = `${head}<p class="ar q">رتّب الكلمات حتى تصير جملة الكتاب.</p><div class="tiles en" id="ans"></div>
    <div class="tiles en" id="bank">${parts.map((p, i) => `<button class="tile" data-i="${i}">${esc(p)}</button>`).join('')}</div>`;
  el.querySelectorAll('#bank .tile').forEach(t => t.onclick = () => {
    t.style.visibility = 'hidden'; built.push(parts[+t.dataset.i]);
    el.querySelector('#ans').insertAdjacentHTML('beforeend', `<span class="tile">${esc(parts[+t.dataset.i])}</span>`);
    if (built.length === parts.length) {
      const ok = built.join(' ') === it.a; say(it.a);
      el.insertAdjacentHTML('beforeend', `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'أحسنت!' : 'الجملة الصحيحة:'} <span class="en" style="font-size:20px">${esc(it.a)}</span></div>`);
      done(ok);
    }
  });
}
function findItem(it, el, done, head) {
  let left = it.grid.filter(g => g === it.l).length, miss = 0;
  el.innerHTML = `${head}<div class="row" style="align-items:center">${sayBtn(it.l, 'bigsay')}<p class="ar q">اضغط على كل حرف <b class="en" style="font-size:24px">${it.l}</b></p></div>
    <div class="grid en">${it.grid.map(g => `<button data-g="${g}">${g}</button>`).join('')}</div>`;
  el.querySelectorAll('[data-g]').forEach(x => x.onclick = () => {
    if (x.dataset.g === it.l) { if (x.classList.contains('found')) return; x.classList.add('found'); if (--left === 0) { el.insertAdjacentHTML('beforeend', `<div class="fb ok">أحسنت!</div>`); done(miss < 2); } }
    else { miss++; x.classList.add('opt', 'wrong'); setTimeout(() => x.classList.remove('opt', 'wrong'), 400); }
  });
}
function orderScreen(steps, q) {
  const b = frame(`<p class="ar q">${esc(q)}</p><div class="tiles en" id="ans"></div><div class="tiles en" id="bank">${shuffle(steps).map(s => `<button class="tile" data-s="${s}">${s}</button>`).join('')}</div><div id="fb"></div>`);
  let k = 0, miss = 0;
  b.querySelectorAll('[data-s]').forEach(t => t.onclick = () => {
    if (t.dataset.s === steps[k]) { k++; t.remove(); say(t.dataset.s); $('#ans').insertAdjacentHTML('beforeend', `<span class="tile">${k}. ${t.dataset.s}</span>`);
      if (k === steps.length) { score(miss < 2); $('#fb').innerHTML = '<div class="fb ok">أحسنت! هذا ترتيب الكتاب.</div>'; ready(); } }
    else { miss++; t.classList.add('wrong'); setTimeout(() => t.classList.remove('wrong'), 400); }
  });
}

// Unit challenge: word race (blueprint T054/T056), 45 seconds
function race() {
  const all = Object.keys(WORDS); let left = 45, got = 0, tmr;
  const b = frame(`<p class="ar q" style="font-size:16px"><b>سباق الكلمات:</b> 45 ثانية. اسمع واختار الصورة بسرعة.</p>
    <button class="btn ghost" id="go">ابدأ السباق</button><div id="rc"></div>`);
  const round = () => {
    const w = all[Math.floor(Math.random() * all.length)], opts = shuffle([w, ...shuffle(all.filter(x => x !== w)).slice(0, 3)]);
    $('#rc').innerHTML = `<p class="timer">⏱ ${left} · ✓ ${got}</p><div class="row" style="justify-content:center">${sayBtn(w, 'bigsay')}</div>
      <div class="opts" style="grid-template-columns:repeat(2,minmax(0,1fr))">${opts.map(o => `<button class="opt" data-o="${o}"><img src="${IMG(o)}" alt=""></button>`).join('')}</div>`;
    say(w);
    $('#rc').querySelectorAll('[data-o]').forEach(x => x.onclick = () => {
      if (x.dataset.o === w) { got++; run.xp += 5; updXP(); round(); } else { x.classList.add('wrong'); }
    });
  };
  $('#go').onclick = () => {
    $('#go').remove(); round();
    tmr = setInterval(() => { left--; const t = app.querySelector('.timer'); if (t) t.textContent = `⏱ ${left} · ✓ ${got}`;
      if (left <= 0) { clearInterval(tmr); run.total++; run.right++; $('#rc').innerHTML = `<div class="res">${mascot(90)}<div class="fb ok">جمعت ${got} كلمة!</div></div>`; ready(); } }, 1000);
  };
  $('#quit').addEventListener('click', () => clearInterval(tmr));
}

// 7. Talk or write
function talk(d) {
  if (d.mode === 'trace') return trace(d);
  if (d.mode === 'role') return role(d);
  if (d.mode === 'name') return nameTalk(d);
  if (d.mode === 'ball') return ball(d);
}
function trace(d) {
  let n = 0;
  const b = frame(`<p class="instr en">${esc(d.instr)}</p><p class="ar">مرّر إصبعك فوق الحرف الرمادي. (تدريب من الكتاب العراقي)</p>
    <canvas id="cv" width="600" height="600"></canvas>
    <div class="row"><button class="btn ghost" id="clr" style="flex:1">امسح</button><button class="btn" id="chk" style="flex:1">تحقّق</button></div><div id="fb"></div>`);
  const cv = $('#cv'), cx = cv.getContext('2d'); let mask = null, drawing = false, last = null;
  const setup = () => {
    cx.clearRect(0, 0, 600, 600);
    cx.font = '430px Andika, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
    cx.fillStyle = '#000'; cx.fillText(d.letters[n], 300, 450);
    mask = cx.getImageData(0, 0, 600, 600).data;
    cx.clearRect(0, 0, 600, 600);
    cx.fillStyle = '#e5e7eb'; cx.fillText(d.letters[n], 300, 450);
    $('#fb').innerHTML = `<div class="ar" style="text-align:center">${n + 1} / ${d.letters.length}</div>`;
  };
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.height]; };
  cv.onpointerdown = e => { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (!drawing) return; const p = pos(e); cx.strokeStyle = L.color[0]; cx.lineWidth = 38; cx.lineCap = 'round';
    cx.beginPath(); cx.moveTo(...last); cx.lineTo(...p); cx.stroke(); last = p; };
  cv.onpointerup = cv.onpointercancel = () => drawing = false;
  $('#clr').onclick = setup;
  $('#chk').onclick = () => {
    const px = cx.getImageData(0, 0, 600, 600).data; let inL = 0, cov = 0, ink = 0, out = 0;
    for (let i = 3; i < px.length; i += 16) {
      const isL = mask[i] > 100, inked = px[i] > 100 && !(px[i - 3] === 229 && px[i - 2] === 231);
      if (isL) { inL++; if (inked) cov++; } else if (inked) out++;
      if (inked) ink++;
    }
    const c = cov / Math.max(1, inL), stray = out / Math.max(1, ink);
    if (c > 0.55 && stray < 0.6) { star(); score(true); say(d.letters[n]); n++;
      if (n < d.letters.length) { $('#fb').innerHTML = '<div class="fb ok">أحسنت! الحرف الجاي.</div>'; setTimeout(setup, 900); }
      else { $('#fb').innerHTML = '<div class="fb ok">أحسنت! خلصت كل الحروف.</div>'; $('#chk').disabled = true; ready(); } }
    else $('#fb').innerHTML = '<div class="fb no">غطّي الحرف كله بإصبعك، وحاول مرة ثانية.</div>';
  };
  (document.fonts && document.fonts.load ? document.fonts.load('430px Andika') : Promise.resolve()).then(setup, setup);
}
function role(d) {
  let n = 0;
  const b = frame(`<p class="instr en">${esc(d.instr)}</p><p class="ar">روبي يحچي، وانت جاوبه بصوت عالي.</p><div id="rl"></div>${d.placeholder ? `<div class="ph">${esc(d.placeholder)}</div>` : ''}`);
  const turn = () => {
    if (n >= d.turns.length) { $('#rl').innerHTML = `<div class="res">${mascot(90)}<div class="fb ok">حوار كامل! أحسنت.</div></div>`; ready(); return; }
    const [who, line, ans] = d.turns[n];
    $('#rl').innerHTML = `<img class="pic sm" src="${IMG(LINES[line].img)}" alt="">
      <div class="turn en on"><small>${esc(who)}</small>${esc(LINES[line].t)}</div>
      <div class="turn en"><small>You</small><span class="k">${esc(LINES[ans].t)}</span> <button class="say" data-say="${esc(LINES[ans].t)}" style="min-height:40px;padding:4px 10px">${SPK}</button></div>
      <button class="btn" id="said">⭐ قلتها</button>`;
    say(LINES[line].t);
    $('#said').onclick = () => { star(); score(true); n++; turn(); };
  };
  turn();
}
function nameTalk(d) {
  const b = frame(`<img class="pic sm" src="${IMG('sc_name')}" alt=""><div class="turn en on"><small>Robbie</small>${esc(d.instr)} ${sayBtn(d.instr).replace('class="say ', 'class="say" style="min-height:40px;padding:4px 10px" data-x="')}</div>
    <p class="ar">اكتب اسمك بالإنكليزي، وبعدين كول الجملة بصوت عالي. (مثل أغنية الكتاب: كل طالب يكول اسمه)</p>
    <input class="nm" id="nm" maxlength="20" autocomplete="off" placeholder="Ahmed" aria-label="Your name">
    <p class="en" style="font-size:30px;text-align:center;margin:4px 0" id="sent"><span class="k">I'm</span> ___.</p>
    <div class="row"><button class="btn ghost" id="hear" style="flex:1">اسمع</button><button class="btn" id="said" style="flex:1" disabled>⭐ قلتها</button></div>`);
  say(d.instr);
  const nm = $('#nm'), clean = () => nm.value.replace(/[^A-Za-z \-']/g, '').trim();
  nm.oninput = () => { const v = clean(); $('#sent').innerHTML = `<span class="k">I'm</span> ${v ? esc(v) : '___'}.`; $('#said').disabled = !v; };
  $('#hear').onclick = () => { const v = clean(); if (v) say(`I'm ${v}.`); };
  $('#said').onclick = () => { star(); score(true); $('#said').disabled = true; $('#said').textContent = 'أحسنت!'; ready(); };
}
function ball(d) {
  let n = 0, sel = null;
  const pal = Object.keys(COLOURS);
  const b = frame(`<p class="instr en">${esc(d.instr)}</p><p class="ar">اسمع اللون، اختاره، وبعدين لوّن جزء من الكرة.</p>
    <div class="row" style="justify-content:center" id="ask"></div>
    <div class="ballwrap"><svg viewBox="0 0 200 200" id="bl"><defs><clipPath id="cl"><circle cx="100" cy="100" r="92"/></clipPath></defs>
      <g clip-path="url(#cl)">${[0, 1, 2, 3].map(i => `<rect data-p="${i}" x="0" y="${8 + i * 46}" width="200" height="46" fill="#fff" stroke="#374151" stroke-width="2"/>`).join('')}</g>
      <circle cx="100" cy="100" r="92" fill="none" stroke="#374151" stroke-width="4"/></svg></div>
    <div class="pal">${pal.map(c => `<button data-c="${c}" style="background:${COLOURS[c].c}" aria-label="${c}"></button>`).join('')}</div><div id="fb"></div>`);
  const ask = () => { if (n >= d.say.length) { $('#ask').innerHTML = ''; $('#fb').innerHTML = '<div class="fb ok">كرتك جاهزة! Draw and colour a ball.</div>'; say('Draw and colour a ball.'); ready(); return; }
    $('#ask').innerHTML = sayBtn(d.say[n]); say(d.say[n]); };
  b.querySelectorAll('[data-c]').forEach(x => x.onclick = () => { sel = x.dataset.c; b.querySelectorAll('[data-c]').forEach(y => y.classList.toggle('sel', y === x)); say(sel); });
  b.querySelectorAll('[data-p]').forEach(r => r.onclick = () => {
    if (n >= d.say.length || r.dataset.done) return;
    if (!sel) { $('#fb').innerHTML = '<div class="fb no">اختار لون أول.</div>'; return; }
    if (sel === d.say[n]) { r.setAttribute('fill', COLOURS[sel].c); r.dataset.done = 1; score(true); $('#fb').innerHTML = '<div class="fb ok">أحسنت!</div>'; n++; setTimeout(ask, 600); }
    else { score(false); $('#fb').innerHTML = `<div class="fb no">اسمع مرة ثانية: هذا مو <span class="en">${sel}</span>.</div>`; }
  });
  ask();
}

// 8. Check and win
function check() {
  const pct = run.total ? Math.round(100 * run.right / run.total) : 100;
  const bonus = 20; run.xp += bonus;
  const first = !P.done[L.id];
  P.xp += run.xp; P.stars += run.stars; P.done[L.id] = true;
  const t = today(); if (P.day !== t) { const y = new Date(); y.setDate(y.getDate() - 1);
    P.streak = (P.day === `${y.getFullYear()}-${y.getMonth()+1}-${y.getDate()}`) ? P.streak + 1 : 1; P.day = t; }
  P.review = P.review.concat(run.wrong).slice(-30); save();
  const nDone = Object.keys(P.done).length;
  const b = frame(`<div class="res">${palm(nDone, 120)}
    <h2>${pct >= 80 ? 'ممتاز!' : pct >= 50 ? 'زين، كمّل!' : 'حاول مرة ثانية!'}</h2>
    <p class="ar">${first ? 'ورقة جديدة نبتت بالسعفة.' : 'عدت الدرس، وزادت نقاطك.'} ${nDone === 6 ? '<b>كملت نخلة الوحدة الأولى!</b>' : ''}</p>
    <div class="big"><div><b>${pct}%</b><small>صحيح</small></div><div><b>+${run.xp}</b><small>XP</small></div><div><b>${run.stars}</b><small>نجوم صوت</small></div></div>
    ${run.wrong.length ? `<p class="ar">${run.wrong.length} أسئلة راح ترجع بالمراجعة.</p>` : ''}
    ${mascot(70)}</div>`);
  ready('رجوع للوحدة');
  $('#next').onclick = home;
}

// keep place if the page reloads
try { const h = window.claude && window.claude.hot; if (h) h.snapshot(() => ({ P })); } catch (e) {}
home();

// offline support when hosted on its own site (does nothing inside claude.ai)
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude\.ai|claudeusercontent/.test(location.host)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
}
