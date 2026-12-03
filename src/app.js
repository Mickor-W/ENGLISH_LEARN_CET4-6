/* ============ 核心：状态、存储、路由、通用 UI ============ */
(function () {
"use strict";

/* ---------- 图标 ---------- */
const P = {
  home:'M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  book:'M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5A2.5 2.5 0 0 0 4 20.5zM4 4.5v16',
  paper:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5',
  alert:'M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  chart:'M3 3v18h18M8 17V9m5 8V5m5 12v-5',
  gear:'M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7zm7.4-3.5c0 .5-.1 1-.2 1.5l2 1.6-2 3.4-2.4-1a7.6 7.6 0 0 1-2.6 1.5L13.8 22h-3.6l-.4-2.5a7.6 7.6 0 0 1-2.6-1.5l-2.4 1-2-3.4 2-1.6a7.7 7.7 0 0 1 0-3l-2-1.6 2-3.4 2.4 1a7.6 7.6 0 0 1 2.6-1.5L10.2 3h3.6l.4 2.5c.9.3 1.8.8 2.6 1.5l2.4-1 2 3.4-2 1.6c.1.5.2 1 .2 1.5z',
  volume:'M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14',
  moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
  sun:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2m0 18v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M1 12h2m18 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  flame:'M12 22c4 0 7-2.7 7-6.5 0-4.5-4-6-4-11.5-2 1.5-3 3.5-3 5.5-1-.5-2-2-2-4C7 7 5 10 5 15.5 5 19.3 8 22 12 22z',
  target:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-4.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0-3.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  check:'m5 13 4 4L19 7',
  x:'M18 6 6 18M6 6l12 12',
  star:'m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.8l6.5-.9z',
  clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2',
  play:'m6 3 14 9-14 9z',
  refresh:'M21 12a9 9 0 1 1-3-6.7M21 4v5h-5',
  right:'M9 6l6 6-6 6',
  left:'m15 6-6 6 6 6',
  upload:'M12 16V4m0 0L7 9m5-5 5 5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2',
  download:'M12 4v12m0 0 5-5m-5 5-5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2',
  trash:'M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6',
  edit:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  flag:'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
  layers:'m12 2 9 5-9 5-9-5zM3 12l9 5 9-5M3 17l9 5 9-5',
  zap:'M13 2 4 14h7l-1 8 9-12h-7z',
  eye:'M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7zm11 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16v-5m0-3h.01',
  pen:'M12 19l7-7-4-4-7 7v4zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6M11 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  translate:'M4 5h11M9 3v2c0 4.4-2.2 8.4-5.6 10.8M6.5 9.5c.9 3 3.3 5.4 6.4 6.4M13 21l4.5-10L22 21m-7.5-3h6'
};
function svg(name, size) {
  const d = P[name] || P.info;
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"' +
    (size ? ' width="' + size + '" height="' + size + '"' : '') + '><path d="' + d + '"/></svg>';
}
window.ico = svg;
window.svg = svg;

/* ---------- 工具 ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
window.$ = $; window.$$ = $$;

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
window.esc = esc;

function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = r[i]; r[i] = r[j]; r[j] = t;
  }
  return r;
}
window.shuffle = shuffle;
window.pick = (a, n) => shuffle(a).slice(0, n);
window.rand = a => a[Math.floor(Math.random() * a.length)];
window.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
window.pct = (a, b) => (b ? Math.round(a / b * 100) : 0);

function toast(msg, kind) {
  const wrap = $('#toast-wrap');
  const el = document.createElement('div');
  el.className = 'toast' + (kind ? ' ' + kind : '');
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(10px)'; el.style.transition = '.25s'; }, 2000);
  setTimeout(() => el.remove(), 2300);
}
window.toast = toast;

function fmtSec(s) {
  s = Math.max(0, Math.round(s));
  const m = Math.floor(s / 60), r = s % 60;
  return m + ':' + String(r).padStart(2, '0');
}
window.fmtSec = fmtSec;

function modal(opts) {
  const root = $('#modal-root');
  root.innerHTML =
    '<div class="modal-mask" data-mask>' +
      '<div class="modal" role="dialog" aria-modal="true">' +
        '<div class="modal-head"><div class="grow"><h3>' + esc(opts.title) + '</h3>' +
          (opts.sub ? '<p class="small dim mt8" style="line-height:1.6">' + esc(opts.sub) + '</p>' : '') +
        '</div><button class="icon-btn" data-close aria-label="关闭">' + svg('x') + '</button></div>' +
        '<div class="modal-body">' + (opts.body || '') + '</div>' +
        '<div class="modal-foot">' +
          (opts.cancelText === null ? '' : '<button class="btn" data-close>' + esc(opts.cancelText || '取消') + '</button>') +
          '<button class="btn ' + (opts.danger ? 'btn-bad' : 'btn-pri') + '" data-ok>' + esc(opts.okText || '确定') + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  const close = () => { root.innerHTML = ''; document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  $$('[data-close],[data-mask]', root).forEach(el =>
    el.addEventListener('click', e => { if (e.target === el || el.hasAttribute('data-close')) close(); }));
  $('[data-ok]', root).addEventListener('click', () => { const keep = opts.onOk && opts.onOk(root); if (!keep) close(); });
  const f = $('.input,textarea,.select', root); if (f && opts.focus !== false) setTimeout(() => f.focus(), 60);
  return { close, root };
}
window.modal = modal;

function ring(value, size, stroke, color, label) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - clamp(value, 0, 100) / 100);
  return '<svg class="ring" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
    '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke="rgba(255,255,255,.28)" stroke-width="' + stroke + '"/>' +
    '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke="' + (color || '#fff') + '" stroke-width="' + stroke + '"' +
    ' stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' +
    (label ? '<text x="50%" y="50%" dy=".35em" text-anchor="middle" fill="' + (color || '#fff') + '" font-size="' + Math.round(size * 0.26) + '" font-weight="800">' + label + '</text>' : '') +
    '</svg>';
}
window.ring = ring;

function ringDark(value, size, stroke, label) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - clamp(value, 0, 100) / 100);
  return '<svg class="ring" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
    '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke="var(--line-2)" stroke-width="' + stroke + '"/>' +
    '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke="url(#gRing)" stroke-width="' + stroke + '"' +
    ' stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' +
    (label ? '<text x="50%" y="50%" dy=".35em" text-anchor="middle" fill="var(--tx)" font-size="' + Math.round(size * 0.24) + '" font-weight="800">' + label + '</text>' : '') +
    '<defs><linearGradient id="gRing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--brand)"/><stop offset="1" stop-color="var(--brand-2)"/></linearGradient></defs>' +
    '</svg>';
}
window.ringDark = ringDark;

/* ---------- 数据 ---------- */
const RAW = window.CET_WORDS || [];
const WORDS = RAW.map((r, i) => ({ i, w: r[0], ph: r[1], def: r[2], lv: r[3], ex: r[4], excn: r[5] }));
const BY_WORD = Object.create(null);
WORDS.forEach(o => { BY_WORD[o.w.toLowerCase()] = o; });
window.WORDS = WORDS; window.BY_WORD = BY_WORD;
window.EXAMS = window.CET_EXAMS || [];
window.examById = id => window.EXAMS.find(e => e.id === id);

/* ---------- 状态存储 ---------- */
const KEY = 'cet_study_v1';
const DEF = {
  settings: { level: 4, theme: 'light', dailyNew: 20, voice: 'en-GB', rate: 0.9, autoSpeak: true, quizSize: 15 },
  ws: {},          // word -> {iv,due,reps,ease,lapses,stage,learned}
  stars: {},       // word -> 1
  days: {},        // 'YYYY-MM-DD' -> {nw,rv,ok,ng,ex,sec}
  streak: { last: '', n: 0 },
  exams: {},       // examId -> {best, tries:[{d,ok,tot,sec,score}]}
  wrongQ: {},      // examId+'|'+qid -> {n, ts}
  wrongW: {},      // word -> {n, ts}
  drafts: {},      // examId -> {text, checks}
  imported: { words: [], exams: [] }
};
let S = null;

function migrate(o) {
  const out = JSON.parse(JSON.stringify(DEF));
  Object.keys(o || {}).forEach(k => {
    if (k === 'settings') out.settings = Object.assign(out.settings, o.settings || {});
    else if (out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) out[k] = Object.assign(out[k], o[k] || {});
    else out[k] = o[k];
  });
  (o && o.imported && o.imported.exams || []).forEach(e => {
    if (!window.EXAMS.some(x => x.id === e.id)) window.EXAMS.push(e);
  });
  (o && o.imported && o.imported.words || []).forEach(r => {
    if (!BY_WORD[String(r[0]).toLowerCase()]) {
      const o2 = { i: WORDS.length, w: r[0], ph: r[1] || '', def: r[2] || '', lv: r[3] || 4, ex: r[4] || '', excn: r[5] || '' };
      WORDS.push(o2); BY_WORD[o2.w.toLowerCase()] = o2;
    }
  });
  return out;
}
function load() {
  try { S = migrate(JSON.parse(localStorage.getItem(KEY) || 'null')); }
  catch (e) { S = migrate(null); }
  return S;
}
let saveT = 0;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('本地存储写入失败：' + e.message, 'bad'); }
  }, 180);
}
window.S = () => S;
window.save = save;

function today() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
window.today = today;

function day(key) {
  key = key || today();
  if (!S.days[key]) S.days[key] = { nw: 0, rv: 0, ok: 0, ng: 0, ex: 0, sec: 0 };
  return S.days[key];
}
window.day = day;

function touchStreak() {
  const t = today();
  if (S.streak.last === t) return;
  const y = new Date(Date.now() - 864e5);
  const ys = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
  S.streak.n = (S.streak.last === ys) ? S.streak.n + 1 : 1;
  S.streak.last = t;
  save();
}
window.touchStreak = touchStreak;

/* ---------- 发音 ---------- */
let voices = [];
function loadVoices() { voices = (window.speechSynthesis && speechSynthesis.getVoices()) || []; }
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text, opts) {
  if (!window.speechSynthesis) { toast('当前浏览器不支持语音合成', 'bad'); return; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = S.settings.voice === 'en-US' ? 'en-US' : 'en-GB';
    u.rate = (opts && opts.rate) || S.settings.rate || 0.9;
    const v = voices.find(x => x.lang && x.lang.toLowerCase().startsWith(u.lang.toLowerCase().slice(0, 2)) &&
      ((S.settings.voice === 'en-GB' && /en[-_]GB/i.test(x.lang)) || (S.settings.voice === 'en-US' && /en[-_]US/i.test(x.lang))));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) { /* 忽略发音失败 */ }
}
window.speak = speak;

/* ---------- 间隔重复 (SRS) ---------- */
function ws(word) {
  if (!S.ws[word]) S.ws[word] = { iv: 0, due: 0, reps: 0, ease: 2.5, lapses: 0, stage: 0, learned: 0 };
  return S.ws[word];
}
window.ws = ws;

/* g: 0 不认识  1 模糊  2 认识 */
function gradeWord(word, g) {
  const st = ws(word), now = Date.now();
  if (!st.learned) { st.learned = now; day().nw++; } else day().rv++;
  if (g === 0) {
    st.reps = 0; st.stage = 0; st.lapses++;
    st.ease = Math.max(1.3, st.ease - 0.2);
    st.iv = 0; st.due = now + 6 * 60 * 1000;
    day().ng++;
  } else {
    st.reps++;
    if (g === 1) st.ease = Math.max(1.3, st.ease - 0.08);
    else st.ease = Math.min(2.8, st.ease + 0.02);
    if (st.reps === 1) st.iv = g === 1 ? 1 : 1;
    else if (st.reps === 2) st.iv = g === 1 ? 2 : 4;
    else st.iv = Math.max(1, Math.round(st.iv * (g === 1 ? 1.25 : st.ease)));
    st.iv = Math.min(st.iv, 180);
    st.stage = st.iv >= 21 ? 3 : st.iv >= 7 ? 2 : 1;
    st.due = now + st.iv * 864e5;
    day().ok++;
  }
  touchStreak(); save();
  return st;
}
window.gradeWord = gradeWord;

/* 词库筛选 */
function pool(level) {
  const lv = level || S.settings.level;
  return lv === 0 ? WORDS : WORDS.filter(o => o.lv === lv);
}
window.pool = pool;

function queue(level) {
  const now = Date.now(), p = pool(level);
  const due = [], fresh = [];
  p.forEach(o => {
    const st = S.ws[o.w];
    if (!st || !st.learned) fresh.push(o);
    else if (st.due <= now) due.push(o);
  });
  due.sort((a, b) => S.ws[a.w].due - S.ws[b.w].due);
  const dn = S.settings.dailyNew;
  const takeNew = fresh.slice(0, dn);
  // 交错排列：每 3 个复习词插入 1 个新词
  const out = []; let i = 0;
  while (i < due.length || takeNew.length) {
    for (let k = 0; k < 3 && i < due.length; k++) out.push(due[i++]);
    if (takeNew.length) out.push(takeNew.shift());
  }
  while (i < due.length) out.push(due[i++]);
  return out;
}
window.queue = queue;

function vocabStat(level) {
  const p = pool(level), now = Date.now();
  let learned = 0, due = 0, fresh = 0, master = 0;
  p.forEach(o => {
    const st = S.ws[o.w];
    if (!st || !st.learned) { fresh++; return; }
    learned++;
    if (st.due <= now) due++;
    if (st.stage >= 3) master++;
  });
  return { total: p.length, learned, due, fresh, master, pctLearn: pct(learned, p.length), pctMaster: pct(master, p.length) };
}
window.vocabStat = vocabStat;

/* ---------- 主题 ---------- */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', S.settings.theme);
  const b = $('#btn-theme');
  if (b) b.innerHTML = svg(S.settings.theme === 'dark' ? 'sun' : 'moon');
}
window.applyTheme = applyTheme;

/* ---------- 路由 ---------- */
window.VIEWS = window.VIEWS || {};

const ROUTES = [
  [/^\/?$/, 'home', 'home'],
  [/^\/vocab\/?$/, 'vocabSetup', 'vocab'],
  [/^\/vocab\/cards$/, 'vocabCards', 'vocab'],
  [/^\/vocab\/quiz$/, 'vocabQuiz', 'vocab'],
  [/^\/vocab\/list$/, 'vocabList', 'vocab'],
  [/^\/exam\/?$/, 'examList', 'exam'],
  [/^\/exam\/run\/([\w.-]+)$/, 'examRun', 'exam'],
  [/^\/exam\/result\/([\w.-]+)$/, 'examResult', 'exam'],
  [/^\/wrong\/?$/, 'wrongBook', 'wrong'],
  [/^\/stats\/?$/, 'stats', 'stats'],
  [/^\/settings\/?$/, 'settings', 'settings']
];
const NAVS = [
  { k: 'home', t: '首页', h: '#/', i: 'home' },
  { k: 'vocab', t: '背单词', h: '#/vocab', i: 'book' },
  { k: 'exam', t: '真题演练', h: '#/exam', i: 'paper' },
  { k: 'wrong', t: '错题本', h: '#/wrong', i: 'alert' },
  { k: 'stats', t: '统计', h: '#/stats', i: 'chart' }
];
window.NAVS = NAVS;

function currentNav(key) {
  $('#nav').innerHTML = NAVS.concat([{ k: 'settings', t: '设置', h: '#/settings', i: 'gear' }])
    .map(n => '<a href="' + n.h + '" data-nav="' + n.k + '"' + (n.k === key ? ' class="on"' : '') + '>' + esc(n.t) + '</a>').join('');
  $('#tabbar').innerHTML = NAVS
    .map(n => '<a href="' + n.h + '" data-nav="' + n.k + '"' + (n.k === key ? ' class="on"' : '') + '>' + svg(n.i) + '<span>' + esc(n.t) + '</span></a>').join('');
}

function parseHash() {
  let h = location.hash.replace(/^#/, '') || '/';
  const qi = h.indexOf('?');
  const q = {};
  if (qi >= 0) { h.slice(qi + 1).split('&').forEach(kv => { const [a, b] = kv.split('='); q[decodeURIComponent(a)] = decodeURIComponent(b || ''); }); h = h.slice(0, qi); }
  return { path: h, q };
}

let lastView = null;
function route() {
  const { path, q } = parseHash();
  for (const [re, view, nav] of ROUTES) {
    const m = path.match(re);
    if (!m) continue;
    const fn = window.VIEWS[view];
    if (!fn) break;
    if (lastView && lastView.destroy) { try { lastView.destroy(); } catch (e) {} }
    currentNav(nav);
    const ctx = { el: $('#view'), q, args: m.slice(1) };
    lastView = fn(ctx) || null;
    window.scrollTo(0, 0);
    return;
  }
  $('#view').innerHTML = '<div class="empty"><div class="empty-ico">' + svg('info') + '</div><h4>页面不存在</h4><p class="small">请从上方导航重新进入。</p><a class="btn btn-pri mt16" href="#/">回到首页</a></div>';
}
window.route = route;
window.go = h => { location.hash = h; };

/* ---------- 首页 ---------- */
window.VIEWS.home = function () {
  const vs = vocabStat(), t = day();
  const dueNow = vs.due;
  const planNew = S.settings.dailyNew, planRev = vs.due;
  const goalNew = Math.min(planNew, t.nw), goalRev = Math.min(planRev, t.rv);
  const goalPct = pct(goalNew + goalRev, planNew + Math.max(planRev, 1));
  const doneExams = Object.keys(S.exams).filter(k => (S.exams[k].tries || []).length).length;
  const wrongCnt = Object.keys(S.wrongQ).length + Object.keys(S.wrongW).length;
  const greet = (() => { const h = new Date().getHours(); return h < 6 ? '夜深了' : h < 11 ? '早上好' : h < 14 ? '中午好' : h < 18 ? '下午好' : '晚上好'; })();

  $('#view').innerHTML =
  '<div class="hero mb20"><div class="hero-in">' +
    '<div class="grow" style="min-width:240px">' +
      '<h2>' + greet + '，今天也要进步一点点</h2>' +
      '<p>当前备考目标：<b>CET-' + (S.settings.level === 0 ? '4 + 6' : S.settings.level) + '</b> · 词库共 ' + vs.total + ' 词 · 已学 ' + vs.learned + ' 词 · 待复习 ' + dueNow + ' 词</p>' +
      '<div class="hero-stats">' +
        '<div class="hero-stat"><b>' + S.streak.n + '</b><span>连续打卡（天）</span></div>' +
        '<div class="hero-stat"><b>' + vs.master + '</b><span>已熟练单词</span></div>' +
        '<div class="hero-stat"><b>' + doneExams + '</b><span>已练套题</span></div>' +
        '<div class="hero-stat"><b>' + wrongCnt + '</b><span>待攻克错题</span></div>' +
      '</div>' +
    '</div>' +
    '<div class="hero-ring">' + ring(goalPct, 108, 9, '#fff', goalPct + '%') +
      '<div class="center tiny" style="opacity:.85;margin-top:6px">今日目标完成度</div></div>' +
  '</div></div>' +

  '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">' +
    '<div class="card card-pad">' +
      '<div class="spread mb16"><h3 style="font-size:16px">今日学习</h3><span class="tag tag-gray">' + today() + '</span></div>' +
      '<div class="today-row">' +
        '<div class="today-cell"><div class="lbl">' + svg('layers', 13) + ' 新学单词</div><div class="val">' + t.nw + ' <small>/ ' + planNew + '</small></div></div>' +
        '<div class="today-cell"><div class="lbl">' + svg('refresh', 13) + ' 复习单词</div><div class="val">' + t.rv + '</div></div>' +
        '<div class="today-cell"><div class="lbl">' + svg('check', 13) + ' 答对题数</div><div class="val">' + t.ok + '</div></div>' +
        '<div class="today-cell"><div class="lbl">' + svg('clock', 13) + ' 学习时长</div><div class="val">' + Math.round(t.sec / 60) + ' <small>分钟</small></div></div>' +
      '</div>' +
      '<div class="mt16 progress"><i style="width:' + pct(t.nw, planNew) + '%"></i></div>' +
      '<div class="tiny dim mt8">新词进度 ' + pct(t.nw, planNew) + '%（目标每日 ' + planNew + ' 个）</div>' +
    '</div>' +

    '<div class="card card-pad">' +
      '<h3 style="font-size:16px" class="mb12">推荐开始</h3>' +
      (dueNow > 0
        ? '<div class="plan-item"><div class="plan-dot">' + svg('refresh') + '</div><div class="grow"><b class="small">有 ' + dueNow + ' 个单词到期复习</b><div class="tiny dim">按记忆曲线该复习了，先巩固再学新词</div></div><a class="btn btn-sm btn-pri" href="#/vocab/cards?src=due">去复习</a></div>'
        : '<div class="plan-item"><div class="plan-dot">' + svg('check') + '</div><div class="grow"><b class="small">暂无到期复习的单词</b><div class="tiny dim">可以直接开始学习新词</div></div><a class="btn btn-sm" href="#/vocab/cards?src=new">学新词</a></div>') +
      '<div class="plan-item"><div class="plan-dot">' + svg('paper') + '</div><div class="grow"><b class="small">CET-' + (S.settings.level || 4) + ' 真题演练</b><div class="tiny dim">阅读 / 选词填空 / 长篇匹配 / 翻译 / 写作</div></div><a class="btn btn-sm" href="#/exam">去刷题</a></div>' +
      (wrongCnt > 0
        ? '<div class="plan-item"><div class="plan-dot">' + svg('alert') + '</div><div class="grow"><b class="small">错题本有 ' + wrongCnt + ' 条记录</b><div class="tiny dim">错题反复练，才是提分最快的路径</div></div><a class="btn btn-sm" href="#/wrong">去攻克</a></div>'
        : '') +
      '<div class="plan-item"><div class="plan-dot">' + svg('zap') + '</div><div class="grow"><b class="small">快速测一测</b><div class="tiny dim">' + S.settings.quizSize + ' 题混合测验，检验记忆效果</div></div><a class="btn btn-sm" href="#/vocab/quiz">开始测验</a></div>' +
    '</div>' +
  '</div>' +

  '<h3 style="font-size:17px;margin:24px 0 12px">功能入口</h3>' +
  '<div class="quick-grid">' +
    qcard('book', '#/vocab/cards', '背单词（卡片）', '翻卡记忆 + 间隔重复算法，自动安排复习时间') +
    qcard('zap', '#/vocab/quiz', '单词测验', '英选中 / 中选英 / 听音 / 拼写，四种题型混合') +
    qcard('grid', '#/vocab/list', '词表浏览', '查看完整词库、掌握状态，一键收藏生词') +
    qcard('paper', '#/exam', '真题演练', '按题型限时作答，交卷后逐题精讲') +
    qcard('alert', '#/wrong', '错题本', '错题与错词自动归档，支持重练') +
    qcard('chart', '#/stats', '学习统计', '打卡热力图、掌握率、各题型正确率') +
  '</div>';

  function qcard(i, h, t, d) {
    return '<a class="quick" href="' + h + '"><span class="quick-ico">' + svg(i) + '</span><span><b>' + esc(t) + '</b><span>' + esc(d) + '</span></span></a>';
  }
};

/* ---------- 启动 ---------- */
function boot() {
  load();
  applyTheme();
  $('#btn-theme').addEventListener('click', () => {
    S.settings.theme = S.settings.theme === 'dark' ? 'light' : 'dark';
    applyTheme(); save(); route();
  });
  $('#btn-speak-test').innerHTML = svg('volume');
  $('#btn-speak-test').addEventListener('click', () => speak('Practice makes perfect.'));
  window.addEventListener('hashchange', route);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
  });
  route();
  // 每日计时
  setInterval(() => { if (document.visibilityState === 'visible') { day().sec += 5; save(); } }, 5000);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

})();
