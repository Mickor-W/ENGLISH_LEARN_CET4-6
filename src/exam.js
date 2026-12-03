/* ============ 真题演练模块 ============ */
(function () {
"use strict";
const { $, $$, esc, svg, toast, pct, clamp, fmtSec, modal, save, speak } = window;
const S = () => window.S();

const TYPE_TXT = { reading: '仔细阅读', cloze: '选词填空', matching: '长篇阅读匹配', translation: '段落翻译', writing: '短文写作' };
const TYPE_SHORT = { reading: '阅读', cloze: '选词', matching: '匹配', translation: '翻译', writing: '写作' };
const OBJECTIVE = { reading: 1, cloze: 1, matching: 1 };
window.TYPE_TXT = TYPE_TXT; window.TYPE_SHORT = TYPE_SHORT;

function isObj(ex) { return !!OBJECTIVE[ex.type]; }
function totalPct(ex) { return isObj(ex) ? ex.weight * ex.questions.length : ex.weight; }
function maxScore(ex) { return Math.round(totalPct(ex) / 100 * 710 * 10) / 10; }
window.examMaxScore = maxScore;

/* ---------------- 试卷列表 ---------------- */
window.VIEWS.examList = function () {
  const st = S();
  let lv = String(st.settings.level), tp = 'all';

  $('#view').innerHTML =
  '<div class="page-head"><h1>真题演练</h1>' +
    '<div class="sub">按四六级题型命题风格编写，限时作答、交卷后逐题精讲，错题自动进错题本。</div></div>' +
  '<div class="card card-pad mb16">' +
    '<div class="row-wrap">' +
      '<div class="seg" id="f-lv">' +
        [['4', 'CET-4'], ['6', 'CET-6'], ['0', '全部']].map(a => '<button data-v="' + a[0] + '"' + (a[0] === lv ? ' class="on"' : '') + '>' + a[1] + '</button>').join('') +
      '</div>' +
      '<div class="row-wrap" id="f-tp">' +
        ['all', 'reading', 'cloze', 'matching', 'translation', 'writing']
          .map(t => '<button class="chip' + (t === 'all' ? ' on' : '') + '" data-v="' + t + '">' + (t === 'all' ? '全部题型' : TYPE_TXT[t]) + '</button>').join('') +
      '</div>' +
    '</div>' +
    '<div class="tiny dim mt12">评分折算按官方权重：仔细阅读每题 2%、长篇匹配每题 1%、选词填空每题 0.5%、翻译与写作各占 15%（满分 710）。</div>' +
  '</div>' +
  '<div class="paper-list" id="list"></div>';

  function paint() {
    let arr = window.EXAMS.slice();
    if (lv !== '0') arr = arr.filter(e => String(e.level) === lv);
    if (tp !== 'all') arr = arr.filter(e => e.type === tp);
    const list = $('#list');
    if (!arr.length) { list.innerHTML = '<div class="card"><div class="empty"><h4>没有符合条件的题目</h4><p class="small">换个级别或题型试试。</p></div></div>'; return; }
    list.innerHTML = arr.map(e => {
      const rec = st.exams[e.id], best = rec && rec.best;
      const tries = rec ? rec.tries.length : 0;
      const n = isObj(e) ? e.questions.length : (e.type === 'translation' ? e.points.length : e.checklist.length);
      return '<div class="paper" data-go="' + e.id + '">' +
        '<div class="paper-ico t-' + e.type + '">' + TYPE_SHORT[e.type] + '</div>' +
        '<div class="paper-main"><h4>' + esc(e.title) + '</h4>' +
          '<div class="paper-meta"><span class="tag">CET-' + e.level + '</span><span>' + esc(e.tag) + '</span>' +
          '<span>' + svg('grid', 12) + ' ' + n + ' ' + (isObj(e) ? '题' : '个评分点') + '</span>' +
          '<span>' + svg('clock', 12) + ' 建议 ' + e.minutes + ' 分钟</span>' +
          '<span>' + svg('target', 12) + ' 折合 ' + maxScore(e) + ' 分</span>' +
          (tries ? '<span class="tag tag-ok">已练 ' + tries + ' 次</span>' : '') + '</div>' +
        '</div>' +
        '<div class="paper-score">' + (best != null
          ? '<b>' + best + '%</b><div class="tiny dim">最佳正确率</div>'
          : '<span class="tag tag-gray">未开始</span>') + '</div>' +
      '</div>';
    }).join('');
    $$('.paper', list).forEach(p => p.addEventListener('click', () => { location.hash = '#/exam/run/' + p.dataset.go; }));
  }

  $$('#f-lv button').forEach(b => b.addEventListener('click', () => {
    $$('#f-lv button').forEach(x => x.classList.remove('on')); b.classList.add('on'); lv = b.dataset.v; paint();
  }));
  $$('#f-tp .chip').forEach(b => b.addEventListener('click', () => {
    $$('#f-tp .chip').forEach(x => x.classList.remove('on')); b.classList.add('on'); tp = b.dataset.v; paint();
  }));
  paint();
};

/* ---------------- 作答 ---------------- */
function bankOf(ex, v) {
  const i = Number(v);
  return (v == null || v === '' || isNaN(i) || !ex.bank[i]) ? null : ex.bank[i];
}
function bankLabel(ex, v) {
  const b = bankOf(ex, v);
  return b ? b[0] + '. ' + b[1] : '';
}
/* 取出选词填空第 n 空所在的句子，用于错题本回顾 */
function blankCtx(ex, n) {
  const p = ex.passage, m = p.indexOf('_' + n + '_');
  if (m < 0) return '';
  let e = p.indexOf('.', m + 3); if (e < 0) e = p.length - 1;
  const s = Math.max(p.lastIndexOf('.', m), p.lastIndexOf('\n', m));
  return p.slice(s + 1, e + 1).replace(/\s+/g, ' ').replace('_' + n + '_', '______').trim();
}
window.bankLabel = bankLabel; window.blankCtx = blankCtx;

function renderPassage(ex, ans, mode) {
  if (ex.type === 'matching') {
    return ex.paragraphs.map(p =>
      '<p><span class="para-tag">' + p[0] + '.</span>' + esc(p[1]) + '</p>').join('');
  }
  const paras = ex.passage.split(/\n{2,}/);
  if (ex.type !== 'cloze') return paras.map(p => '<p>' + esc(p) + '</p>').join('');
  return paras.map(p => '<p>' + esc(p).replace(/_(\d+)_/g, (m, n) => {
    const q = ex.questions.find(x => x.id === n);
    const sel = ans[n];
    if (mode === 'run') {
      return '<select class="blank-sel' + (sel == null ? ' empty' : '') + '" data-blank="' + n + '">' +
        '<option value="">' + n + ' 选择…</option>' +
        ex.bank.map((b, i) => '<option value="' + i + '"' + (Number(sel) === i ? ' selected' : '') + '>' + b[0] + '. ' + esc(b[1]) + '</option>').join('') +
        '</select>';
    }
    const right = q && Number(sel) === q.answer;
    const mineB = bankOf(ex, sel), rightB = q ? ex.bank[q.answer] : null;
    const txt = mineB ? mineB[0] + '. ' + mineB[1] : '（未作答）';
    return '<span class="blank-sel ' + (right ? 'right' : 'wrong') + '">' + n + ' ' + esc(txt) + '</span>' +
      (right || !rightB ? '' : '<span class="blank-sel right" title="正确答案">✓ ' + esc(rightB[0] + '. ' + rightB[1]) + '</span>');
  }) + '</p>').join('');
}

window.VIEWS.examRun = function (ctx) {
  const st = S();
  const ex = window.examById(ctx.args[0]);
  if (!ex) { $('#view').innerHTML = '<div class="empty"><h4>题目不存在</h4><a class="btn mt16" href="#/exam">返回列表</a></div>'; return; }

  const draft = st.drafts[ex.id] || {};
  const RUN = { ans: Object.assign({}, draft.ans || {}), flags: {}, text: draft.text || '', checks: (draft.checks || []).slice(), sheet: false };
  if (!isObj(ex) && !RUN.checks.length) RUN.checks = (ex.type === 'translation' ? ex.points : ex.checklist).map(() => false);

  const obj = isObj(ex);
  const total = obj ? ex.questions.length : RUN.checks.length;
  let left = ex.minutes * 60, t0 = Date.now(), tid = 0, subTimer = 0;

  $('#view').innerHTML =
  '<div class="exam-bar">' +
    '<a class="btn btn-sm" id="quit">' + svg('left') + ' 退出</a>' +
    '<div class="grow" style="min-width:120px"><div style="font-size:13px;font-weight:600">' + esc(ex.title) + '</div>' +
      '<div class="progress thin mt8"><i id="bar-prog" style="width:0%"></i></div></div>' +
    '<div class="timer" id="timer">' + svg('clock') + ' <span></span></div>' +
    (obj ? '<button class="btn btn-sm" id="sheet-btn">' + svg('grid') + ' 答题卡</button>' : '') +
    '<button class="btn btn-sm btn-pri" id="submit">' + svg('check') + ' 交卷</button>' +
  '</div>' +
  (obj ? '<div class="card card-pad mb16 hide" id="sheet"></div>' : '') +
  '<div id="exam-body"></div>';

  const bodyEl = $('#exam-body');

  /* --- 计时 --- */
  function renderTimer() {
    const el = $('#timer'); if (!el) return false;
    const sp = $('span', el);
    sp.textContent = left > 0 ? fmtSec(left) : '0:00';
    el.className = 'timer' + (left <= 0 ? ' over' : left < 60 ? ' warn' : '');
    return true;
  }
  function tick() {
    left--;
    if (!renderTimer()) return clearInterval(tid);
    if (left <= 0) { clearInterval(tid); toast('时间到，已自动交卷', 'bad'); submit(true); }
  }
  tid = setInterval(tick, 1000);
  renderTimer();

  /* --- 渲染题目 --- */
  function paint() {
    if (obj) paintObjective(); else paintSubjective();
    paintSheet();
    updateBar();
  }

  function paintObjective() {
    const leftCol =
      '<div class="card exam-passage">' +
        (ex.type === 'cloze'
          ? '<div class="tiny dim mb12">从下方 15 个选项中选出能填入各空的最佳答案，每个选项最多使用一次。</div>' +
            '<div class="bank-grid">' + ex.bank.map((b, i) => {
              const used = Object.keys(RUN.ans).some(k => Number(RUN.ans[k]) === i);
              return '<div class="bank-item' + (used ? ' used' : '') + '"><b>' + b[0] + ')</b><span>' + esc(b[1]) + '</span></div>';
            }).join('') + '</div><hr class="divider">'
          : '') +
        (ex.type === 'matching' ? '<div class="tiny dim mb12">' + esc(ex.note || '') + '</div>' : '') +
        renderPassage(ex, RUN.ans, 'run') +
      '</div>';

    const rightCol = '<div>' + ex.questions.map((q, i) => qCard(q, i)).join('') + '</div>';
    bodyEl.innerHTML = '<div class="exam-layout"><div>' + leftCol + '</div>' + rightCol + '</div>';
    bindQuestions();
  }

  function qCard(q, i) {
    if (ex.type === 'cloze') {
      const b = bankOf(ex, RUN.ans[q.id]);
      return '<div class="q-card" id="q-' + q.id + '">' +
        '<div class="q-head"><span class="q-no">' + q.id + '</span><div class="q-stem">第 ' + q.id + ' 空</div>' +
          flagBtn(q.id) + '</div>' +
        '<div class="row-wrap" style="gap:8px">' +
          '<span class="tag ' + (b ? 'tag-ok' : 'tag-gray') + '" style="font-size:13px;padding:6px 10px">' +
            (b ? esc(b[0] + '. ' + b[1]) : '未作答') + '</span>' +
          '<span class="tiny dim">在左侧文章的空格处选择答案</span>' +
        '</div>' +
      '</div>';
    }
    if (ex.type === 'matching') {
      const labels = ex.paragraphs.map(p => p[0]);
      return '<div class="q-card" id="q-' + q.id + '">' +
        '<div class="q-head"><span class="q-no">' + (i + 1) + '</span><div class="q-stem">' + esc(q.stem) + '</div>' +
          flagBtn(q.id) + '</div>' +
        '<div class="q-opts" style="grid-template-columns:repeat(5,1fr)">' + labels.map(L =>
          '<button class="q-opt' + (RUN.ans[q.id] === L ? ' on' : '') + '" data-q="' + q.id + '" data-v="' + L + '" style="justify-content:center;padding:9px 4px"><span class="k" style="width:auto;padding:0 6px">' + L + '</span></button>').join('') +
        '</div>' +
        (RUN.flags[q.id] ? '' : '') +
      '</div>';
    }
    return '<div class="q-card" id="q-' + q.id + '">' +
      '<div class="q-head"><span class="q-no">' + (i + 1) + '</span><div class="q-stem">' + esc(q.stem) + '</div>' +
        flagBtn(q.id) + '</div>' +
      '<div class="q-opts">' + q.options.map((o, k) =>
        '<button class="q-opt' + (Number(RUN.ans[q.id]) === k ? ' on' : '') + '" data-q="' + q.id + '" data-v="' + k + '">' +
        '<span class="k">' + 'ABCD'[k] + '</span><span>' + esc(o.replace(/^[A-D]\)\s*/, '')) + '</span></button>').join('') +
      '</div>' +
    '</div>';
  }

  function flagBtn(qid) {
    return '<button class="icon-btn q-flag" data-flag="' + qid + '" title="标记待检查" style="' +
      (RUN.flags[qid] ? 'color:var(--warn);border-color:var(--warn);background:var(--warn-soft)' : '') + '">' + svg('flag') + '</button>';
  }

  function bindQuestions() {
    $$('.q-opt', bodyEl).forEach(b => b.addEventListener('click', () => {
      const qid = b.dataset.q;
      RUN.ans[qid] = b.dataset.v.length === 1 && isNaN(Number(b.dataset.v)) ? b.dataset.v : Number(b.dataset.v);
      st.drafts[ex.id] = { ans: RUN.ans, text: RUN.text }; save();
      const card = b.closest('.q-card');
      $$('.q-opt', card).forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      paintSheet(); updateBar();
    }));
    $$('[data-flag]', bodyEl).forEach(b => b.addEventListener('click', () => {
      const q = b.dataset.flag;
      if (RUN.flags[q]) delete RUN.flags[q]; else RUN.flags[q] = 1;
      b.style.cssText = RUN.flags[q] ? 'color:var(--warn);border-color:var(--warn);background:var(--warn-soft)' : '';
      paintSheet();
    }));
    $$('[data-blank]', bodyEl).forEach(s => s.addEventListener('change', () => {
      RUN.ans[s.dataset.blank] = s.value === '' ? undefined : Number(s.value);
      if (s.value === '') delete RUN.ans[s.dataset.blank];
      st.drafts[ex.id] = { ans: RUN.ans, text: RUN.text }; save();
      s.classList.toggle('empty', s.value === '');
      /* 同步右侧「第 n 空」卡片，并标记选项库里已被占用的词 */
      const b = bankOf(ex, RUN.ans[s.dataset.blank]);
      const tag = $('#q-' + s.dataset.blank + ' .tag');
      if (tag) {
        tag.className = 'tag ' + (b ? 'tag-ok' : 'tag-gray');
        tag.textContent = b ? b[0] + '. ' + b[1] : '未作答';
      }
      const used = {};
      Object.keys(RUN.ans).forEach(k => { used[Number(RUN.ans[k])] = 1; });
      $$('.bank-item', bodyEl).forEach((el, i) => el.classList.toggle('used', !!used[i]));
      paintSheet(); updateBar();
    }));
  }

  function paintSubjective() {
    const isT = ex.type === 'translation';
    const items = isT ? ex.points : ex.checklist;
    const wc = wordCount(RUN.text);
    bodyEl.innerHTML =
    '<div class="card card-pad">' +
      '<div class="row-wrap mb12"><span class="tag">' + (isT ? '段落翻译' : '短文写作') + '</span>' +
        '<span class="tag tag-gray">建议 ' + ex.minutes + ' 分钟</span>' +
        (isT ? '' : '<span class="tag ' + (wc >= ex.words[0] && wc <= ex.words[1] ? 'tag-ok' : 'tag-warn') + '" id="wc">字数 ' + wc + ' / ' + ex.words[0] + '-' + ex.words[1] + '</span>') + '</div>' +
      '<div class="ref-block mb16" style="white-space:pre-wrap">' + esc(ex.prompt) + '</div>' +
      (isT ? '' : '<div class="mb16"><div class="small muted mb8"><b>写作提纲参考</b></div>' +
        '<ul class="small muted" style="margin:0;padding-left:20px;line-height:2">' + ex.outline.map(o => '<li>' + esc(o) + '</li>').join('') + '</ul></div>') +
      '<textarea class="input" id="ans-text" rows="12" placeholder="' + (isT ? '在此输入你的英文译文…' : 'Type your essay here…') + '">' + esc(RUN.text) + '</textarea>' +
      '<div class="row-wrap mt12 spread">' +
        '<div class="tiny dim">草稿会自动保存在本机，刷新不丢失。</div>' +
        '<div class="row-wrap">' +
          '<button class="btn btn-sm" id="btn-example">' + svg('eye') + ' 先看范文/参考译文</button>' +
          '<button class="btn btn-sm btn-pri" id="btn-self">' + svg('check') + ' 对照评分点自评</button>' +
        '</div>' +
      '</div>' +
      '<div id="sub-area"></div>' +
    '</div>';

    const ta = $('#ans-text');
    ta.addEventListener('input', () => {
      RUN.text = ta.value;
      st.drafts[ex.id] = { ans: RUN.ans, text: RUN.text }; save();
      const w = wordCount(RUN.text);
      const el = $('#wc');
      if (el) { el.textContent = '字数 ' + w + ' / ' + ex.words[0] + '-' + ex.words[1]; el.className = 'tag ' + (w >= ex.words[0] && w <= ex.words[1] ? 'tag-ok' : 'tag-warn'); }
      clearTimeout(subTimer); subTimer = setTimeout(updateBar, 400);
    });
    $('#btn-example').addEventListener('click', () => showRef(ex, false));
    $('#btn-self').addEventListener('click', () => showSelf(items));
    updateBar();
  }

  function showSelf(items) {
    modal({
      title: '对照评分点自评', sub: '逐项核对自己的答案，勾选已经做到的要点。系统按勾选比例折算得分。',
      okText: '完成自评并交卷',
      body: '<div class="check-list">' + items.map((p, i) =>
        '<div class="check-item' + (RUN.checks[i] ? ' on' : '') + '" data-i="' + i + '"><span class="check-box">' + svg('check') + '</span><span>' + esc(p) + '</span></div>').join('') + '</div>',
      onOk(root) {
        $$('.check-item', root).forEach(el => { RUN.checks[Number(el.dataset.i)] = el.classList.contains('on'); });
        st.drafts[ex.id] = { ans: RUN.ans, text: RUN.text, checks: RUN.checks }; save();
        submit(false);
      }
    });
    $$('.check-item', $('#modal-root')).forEach(el => el.addEventListener('click', () => el.classList.toggle('on')));
  }

  function paintSheet() {
    if (!obj) return;
    const box = $('#sheet');
    box.innerHTML = '<div class="spread mb12"><b class="small">答题卡</b><span class="tiny dim">已答 ' + answeredCount() + ' / ' + total + '</span></div>' +
      '<div class="sheet">' + ex.questions.map((q, i) =>
        '<button class="sheet-btn' + (RUN.ans[q.id] != null && RUN.ans[q.id] !== '' ? ' done' : '') + (RUN.flags[q.id] ? ' flag' : '') + '" data-jump="' + q.id + '">' + (i + 1) + '</button>').join('') + '</div>';
    $$('[data-jump]', box).forEach(b => b.addEventListener('click', () => {
      const el = document.getElementById('q-' + b.dataset.jump);
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.style.boxShadow = '0 0 0 3px var(--brand-soft)'; setTimeout(() => el.style.boxShadow = '', 1400); }
    }));
  }

  function answeredCount() {
    if (!obj) return RUN.text.trim() ? 1 : 0;
    return ex.questions.filter(q => RUN.ans[q.id] != null && RUN.ans[q.id] !== '').length;
  }
  function updateBar() {
    const el = $('#bar-prog'); if (!el) return;   /* 视图已切换时忽略延迟回调 */
    const c = answeredCount();
    el.style.width = pct(obj ? c : (c ? 100 : 0), total) + '%';
    const sh = $('#sheet .tiny'); if (sh) sh.textContent = '已答 ' + c + ' / ' + total;
  }

  /* --- 交卷 --- */
  function submit(auto) {
    clearInterval(tid);
    const c = answeredCount();
    const doSubmit = () => {
      const sec = Math.round((Date.now() - t0) / 1000);
      let ok = 0;
      if (obj) {
        ex.questions.forEach(q => {
          const key = ex.id + '|' + q.id;
          const mine = RUN.ans[q.id];
          const good = String(mine) === String(q.answer);
          if (good) { ok++; delete st.wrongQ[key]; }
          else st.wrongQ[key] = { n: (st.wrongQ[key] ? st.wrongQ[key].n : 0) + 1, ts: Date.now() };
        });
      } else ok = RUN.checks.filter(Boolean).length;

      const p = pct(ok, total);
      const est = Math.round((obj ? ok * ex.weight : p / 100 * ex.weight) / 100 * 710 * 10) / 10;
      if (!st.exams[ex.id]) st.exams[ex.id] = { best: 0, tries: [] };
      const rec = { d: Date.now(), ok, tot: total, p, est, sec, ans: RUN.ans, text: RUN.text, checks: RUN.checks };
      st.exams[ex.id].tries.push(rec);
      if (st.exams[ex.id].tries.length > 15) st.exams[ex.id].tries.shift();
      st.exams[ex.id].best = Math.max(st.exams[ex.id].best || 0, p);
      delete st.drafts[ex.id];
      window.day().ex++; window.touchStreak(); save();
      location.hash = '#/exam/result/' + ex.id;
    };

    if (auto) { doSubmit(); return; }
    const missing = obj ? ex.questions.filter(q => RUN.ans[q.id] == null || RUN.ans[q.id] === '').length : (RUN.text.trim() ? 0 : 1);
    if (!missing) { doSubmit(); return; }
    modal({
      title: '确认交卷？',
      sub: obj ? ('还有 ' + missing + ' 题未作答，未作答按错误计算。') : '你还没有写内容，交卷将记为 0 分。确定现在交卷吗？',
      okText: '仍然交卷', cancelText: '继续作答', onOk: doSubmit
    });
  }

  $('#submit').addEventListener('click', () => submit(false));
  $('#quit').addEventListener('click', () => {
    modal({
      title: '退出本次作答？', sub: '草稿已自动保存，下次进入可继续（计时会重新开始）。',
      okText: '退出', danger: true, onOk() { location.hash = '#/exam'; }
    });
  });
  if (obj) $('#sheet-btn').addEventListener('click', () => {
    const s = $('#sheet'); s.classList.toggle('hide'); $('#sheet-btn').classList.toggle('btn-pri');
  });

  paint();
  return { destroy() { clearInterval(tid); clearTimeout(subTimer); } };
};

function wordCount(t) {
  const m = String(t || '').trim().match(/[A-Za-z0-9'’-]+/g);
  return m ? m.length : 0;
}
window.wordCount = wordCount;

function showRef(ex, withScore) {
  const isT = ex.type === 'translation';
  modal({
    title: isT ? '参考译文' : '参考范文', okText: '知道了', cancelText: null,
    body: '<div class="ref-block" style="white-space:pre-wrap">' + esc(isT ? ex.reference : ex.sample) + '</div>' +
      (isT && ex.tip ? '<div class="q-explain mt12"><b>评分提示</b><br>' + esc(ex.tip) + '</div>' : '') +
      '<div class="mt12"><b class="small">核心得分点</b><div class="check-list mt8">' +
      (isT ? ex.points : ex.checklist).map(p => '<div class="check-item" style="cursor:default"><span class="check-box" style="border-color:var(--brand)"></span><span>' + esc(p) + '</span></div>').join('') +
      '</div></div>',
    focus: false
  });
}
window.showRef = showRef;

/* ---------------- 成绩与精讲 ---------------- */
window.VIEWS.examResult = function (ctx) {
  const st = S();
  const ex = window.examById(ctx.args[0]);
  if (!ex) { $('#view').innerHTML = '<div class="empty"><h4>题目不存在</h4><a class="btn mt16" href="#/exam">返回列表</a></div>'; return; }
  const rec = (st.exams[ex.id] && st.exams[ex.id].tries.slice(-1)[0]) || null;
  if (!rec) { location.hash = '#/exam/run/' + ex.id; return; }

  const obj = isObj(ex);
  const ans = rec.ans || {};
  const color = rec.p >= 80 ? 'var(--ok)' : rec.p >= 60 ? 'var(--warn)' : 'var(--bad)';
  const word = rec.p >= 90 ? '几乎满分，非常稳' : rec.p >= 75 ? '掌握良好，继续保持' : rec.p >= 60 ? '及格水平，仍有提升空间' : '需要重点复盘';

  let reviewHtml = '';
  if (obj) {
    reviewHtml =
    '<div class="card card-pad mb16">' +
      '<div class="spread mb12"><b style="font-size:15px">原文回顾</b><button class="btn btn-sm" id="toggle-passage">' + svg('eye') + ' 展开 / 收起</button></div>' +
      '<div id="passage-box" class="hide">' +
        (ex.type === 'cloze' ? '<div class="bank-grid">' + ex.bank.map(b => '<div class="bank-item"><b>' + b[0] + ')</b><span>' + esc(b[1]) + '</span></div>').join('') + '</div><hr class="divider">' : '') +
        '<div class="exam-passage" style="position:static;max-height:none;padding:0">' + renderPassage(ex, ans, 'review') + '</div>' +
      '</div>' +
    '</div>' +
    ex.questions.map((q, i) => {
      const mine = ans[q.id], good = String(mine) === String(q.answer);
      return '<div class="q-card">' +
        '<div class="q-head"><span class="q-no">' + (i + 1) + '</span><div class="q-stem">' + esc(ex.type === 'cloze' ? '第 ' + q.id + ' 空' : q.stem) + '</div>' +
          '<span class="tag ' + (good ? 'tag-ok' : 'tag-bad') + '" style="margin-left:auto">' + (good ? '答对' : '答错') + '</span></div>' +
        (q.options
          ? '<div class="q-opts">' + q.options.map((o, k) =>
              '<div class="q-opt' + (k === q.answer ? ' right' : (k === Number(mine) && !good ? ' wrong' : '')) + '" style="cursor:default">' +
              '<span class="k">' + 'ABCD'[k] + '</span><span>' + esc(o.replace(/^[A-D]\)\s*/, '')) + '</span></div>').join('') + '</div>'
          : ex.type === 'matching'
          ? '<div class="q-opts" style="grid-template-columns:repeat(5,1fr)">' + ex.paragraphs.map(p =>
              '<div class="q-opt' + (p[0] === q.answer ? ' right' : (p[0] === mine && !good ? ' wrong' : '')) + '" style="cursor:default;justify-content:center;padding:9px 4px"><span class="k" style="width:auto;padding:0 6px">' + p[0] + '</span></div>').join('') + '</div>'
          : '<div class="row-wrap" style="gap:8px"><span class="tag ' + (good ? 'tag-ok' : 'tag-bad') + '" style="font-size:13px;padding:6px 10px">你的答案：' + esc(bankLabel(ex, mine) || '未作答') + '</span>' +
              '<span class="tag tag-ok" style="font-size:13px;padding:6px 10px">正确答案：' + esc(bankLabel(ex, q.answer)) + '</span></div>') +
        '<div class="q-explain"><b>' + (good ? '解析' : '正确答案 ' + (q.options ? 'ABCD'[q.answer] : bankLabel(ex, q.answer) || q.answer) + ' · 解析') + '</b><br>' + esc(q.explain) + '</div>' +
      '</div>';
    }).join('');
  } else {
    const isT = ex.type === 'translation';
    const items = isT ? ex.points : ex.checklist;
    reviewHtml =
    '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">' +
      '<div class="card card-pad"><b style="font-size:15px">你的' + (isT ? '译文' : '作文') + '</b>' +
        '<div class="ref-block mt12" style="white-space:pre-wrap">' + (rec.text ? esc(rec.text) : '<span class="dim">（未作答）</span>') + '</div>' +
        (isT ? '' : '<div class="tiny dim mt8">字数：' + wordCount(rec.text) + '（要求 ' + ex.words[0] + '–' + ex.words[1] + '）</div>') +
      '</div>' +
      '<div class="card card-pad"><b style="font-size:15px">' + (isT ? '参考译文' : '参考范文') + '</b>' +
        '<div class="ref-block mt12" style="white-space:pre-wrap;color:var(--tx-2)">' + esc(isT ? ex.reference : ex.sample) + '</div>' +
        '<button class="btn btn-sm mt12" id="speak-ref">' + svg('volume') + ' 朗读范文</button>' +
      '</div>' +
    '</div>' +
    '<div class="card card-pad mt16"><b style="font-size:15px">评分点核对（' + rec.checks.filter(Boolean).length + ' / ' + items.length + '）</b>' +
      '<div class="check-list mt12">' + items.map((p, i) =>
        '<div class="check-item' + (rec.checks[i] ? ' on' : '') + '" style="cursor:default"><span class="check-box">' + svg('check') + '</span><span>' + esc(p) + '</span></div>').join('') + '</div>' +
      (ex.tip ? '<div class="q-explain mt12"><b>评分提示</b><br>' + esc(ex.tip) + '</div>' : '') +
    '</div>';
  }

  $('#view').innerHTML =
  '<div class="card score-hero mb16">' +
    '<div class="dim small">' + esc(ex.title) + ' · ' + esc(ex.tag) + '</div>' +
    '<div class="score-big mt8" style="color:' + color + '">' + rec.p + '<span style="font-size:22px">%</span></div>' +
    '<div class="small muted mt8">' + word + '</div>' +
    '<div class="result-stats">' +
      '<div class="rs-cell"><b>' + rec.ok + ' / ' + rec.tot + '</b><span>' + (obj ? '答对题数' : '达成评分点') + '</span></div>' +
      '<div class="rs-cell"><b>' + rec.est + '</b><span>折合分（满分 ' + maxScore(ex) + '）</span></div>' +
      '<div class="rs-cell"><b>' + fmtSec(rec.sec) + '</b><span>用时（建议 ' + ex.minutes + ':00）</span></div>' +
      '<div class="rs-cell"><b>' + ((st.exams[ex.id] && st.exams[ex.id].tries.length) || 1) + '</b><span>累计练习次数</span></div>' +
    '</div>' +
    '<div class="row-wrap mt20" style="justify-content:center">' +
      '<a class="btn btn-pri" href="#/exam/run/' + ex.id + '">' + svg('refresh') + ' 再做一遍</a>' +
      '<a class="btn" href="#/exam">' + svg('paper') + ' 题目列表</a>' +
      '<a class="btn" href="#/wrong">' + svg('alert') + ' 错题本</a>' +
      '<a class="btn" href="#/">' + svg('home') + ' 首页</a>' +
    '</div>' +
  '</div>' +
  (obj ? '<h3 style="font-size:17px;margin:0 0 12px">逐题精讲</h3>' : '<h3 style="font-size:17px;margin:0 0 12px">对照批改</h3>') +
  reviewHtml;

  const tp = $('#toggle-passage');
  if (tp) tp.addEventListener('click', () => $('#passage-box').classList.toggle('hide'));
  const sr = $('#speak-ref');
  if (sr) sr.addEventListener('click', () => speak(ex.type === 'translation' ? ex.reference : ex.sample));
};

})();
