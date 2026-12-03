/* ============ 背单词模块 ============ */
(function () {
"use strict";
const S = () => window.S();
const { $, $$, esc, svg, toast, shuffle, pick, clamp, pct, pool, queue, vocabStat, gradeWord, ws, speak, save, modal } = window;

const LV_TXT = { 4: 'CET-4 核心词', 6: 'CET-6 核心词', 0: 'CET-4 + CET-6 全部' };

function statusOf(w) {
  const st = S().ws[w];
  if (!st || !st.learned) return { k: 'new', t: '未学', c: 'tag-gray' };
  if (st.due <= Date.now()) return { k: 'due', t: '待复习', c: 'tag-warn' };
  if (st.stage >= 3) return { k: 'master', t: '已熟练', c: 'tag-ok' };
  return { k: 'learn', t: '学习中', c: '' };
}
function ivTxt(st) {
  if (!st || !st.iv) return '—';
  return st.iv >= 30 ? Math.round(st.iv / 30) + ' 个月' : st.iv + ' 天';
}

/* ---------------- 学习入口设置 ---------------- */
window.VIEWS.vocabSetup = function () {
  const st = S();
  const vs4 = vocabStat(4), vs6 = vocabStat(6);
  $('#view').innerHTML =
  '<div class="page-head"><h1>背单词</h1><div class="sub">基于间隔重复（SRS）安排复习，越熟的词出现得越少，生词反复出现直到记住。</div></div>' +

  '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">' +
    '<div class="card card-pad">' +
      '<h3 style="font-size:16px" class="mb16">1. 选择词库</h3>' +
      '<div class="seg" style="width:100%" id="seg-level">' +
        segBtn(4, 'CET-4', 'CET-4 核心词 ' + vs4.total) +
        segBtn(6, 'CET-6', 'CET-6 核心词 ' + vs6.total) +
        segBtn(0, '全部', '全部词库 ' + (vs4.total + vs6.total)) +
      '</div>' +
      '<div class="mt16 today-row" style="grid-template-columns:1fr 1fr">' +
        cell('已学 / 总数', cur().learned + ' / ' + cur().total, pct(cur().learned, cur().total) + '%') +
        cell('待复习', cur().due, cur().due ? '今天该复习了' : '暂无到期') +
      '</div>' +
      '<div class="mt16 progress"><i style="width:' + cur().pctLearn + '%"></i></div>' +
      '<div class="tiny dim mt8">已熟练（间隔≥21天）：' + cur().master + ' 词 · 掌握率 ' + cur().pctMaster + '%</div>' +
    '</div>' +

    '<div class="card card-pad">' +
      '<h3 style="font-size:16px" class="mb16">2. 每日计划</h3>' +
      '<div class="field"><label>每日新学单词数：<b id="dn-val">' + st.settings.dailyNew + '</b> 个</label>' +
        '<input type="range" id="dn" min="5" max="80" step="5" value="' + st.settings.dailyNew + '" class="input" style="padding:4px 0"></div>' +
      '<div class="field"><label>测验题量：<b id="qs-val">' + st.settings.quizSize + '</b> 题</label>' +
        '<input type="range" id="qs" min="5" max="50" step="5" value="' + st.settings.quizSize + '" class="input" style="padding:4px 0"></div>' +
      '<div class="tiny dim">复习量由算法自动决定，不需要手动设置。按当前进度，今日需要复习 <b>' + cur().due + '</b> 个词。</div>' +
    '</div>' +
  '</div>' +

  '<h3 style="font-size:17px;margin:24px 0 12px">3. 选择学习方式</h3>' +
  '<div class="mode-grid">' +
    modeCard('book', '#/vocab/cards', '卡片记忆', '看词回忆释义，翻面对答案，按「认识 / 模糊 / 不认识」自评。系统据此安排下次复习时间。', 'btn-pri') +
    modeCard('zap', '#/vocab/quiz', '混合测验', '英选中、中选英、听音辨词、看释义拼写四种题型随机出题，检验真实记忆效果。') +
    modeCard('grid', '#/vocab/list', '词表浏览', '按掌握状态筛选、搜索单词、收藏生词，随时听发音看例句。') +
    modeCard('star', '#/vocab/list?filter=star', '生词本', '收藏的难词集中训练，' + Object.keys(st.stars).length + ' 个已收藏。') +
  '</div>' +

  '<div class="card card-pad mt20">' +
    '<div class="spread row-wrap"><div><b style="font-size:15px">快捷键提示</b><div class="tiny dim mt8">卡片模式：<span class="mono">空格</span> 翻面 · <span class="mono">1</span> 不认识 · <span class="mono">2</span> 模糊 · <span class="mono">3</span> 认识 &nbsp;|&nbsp; 测验模式：<span class="mono">A/B/C/D</span> 或 <span class="mono">1-4</span> 选择 · <span class="mono">回车</span> 下一题</div></div></div>' +
  '</div>';

  function segBtn(v, t, sub) {
    return '<button data-lv="' + v + '" class="' + (st.settings.level === v ? 'on' : '') + '" style="flex:1;display:flex;flex-direction:column;gap:1px;padding:9px 8px">' +
      '<span>' + t + '</span><span style="font-size:10.5px;font-weight:500;opacity:.72">' + sub + '</span></button>';
  }
  function cell(l, v, s) {
    return '<div class="today-cell"><div class="lbl">' + esc(l) + '</div><div class="val">' + v + '</div><div class="tiny dim">' + esc(s) + '</div></div>';
  }
  function modeCard(i, h, t, d, cls) {
    return '<a class="mode-card" href="' + h + '"><h4><span class="quick-ico" style="width:32px;height:32px;border-radius:10px">' + svg(i) + '</span>' + esc(t) + '</h4><p>' + esc(d) + '</p></a>';
  }
  function cur() { return vocabStat(st.settings.level); }

  $$('#seg-level button').forEach(b => b.addEventListener('click', () => {
    st.settings.level = Number(b.dataset.lv); save(); window.route();
    toast('已切换到 ' + LV_TXT[st.settings.level]);
  }));
  const dn = $('#dn'), qs = $('#qs');
  dn.addEventListener('input', () => { $('#dn-val').textContent = dn.value; });
  dn.addEventListener('change', () => { st.settings.dailyNew = Number(dn.value); save(); });
  qs.addEventListener('input', () => { $('#qs-val').textContent = qs.value; });
  qs.addEventListener('change', () => { st.settings.quizSize = Number(qs.value); save(); });
};

/* ---------------- 卡片记忆 ---------------- */
window.VIEWS.vocabCards = function (ctx) {
  const src = ctx.q.src || 'auto';
  const st = S();
  let list = buildList(src);
  if (!list.length) {
    $('#view').innerHTML =
      '<div class="empty"><div class="empty-ico">' + svg('check') + '</div>' +
      '<h4>' + (src === 'due' ? '太棒了，没有需要复习的单词' : src === 'star' ? '生词本还是空的' : '这个词库已全部学完') + '</h4>' +
      '<p class="small">' + (src === 'star' ? '去词表里点星星收藏难词吧。' : '可以开始学习新的单词，或去做一套真题。') + '</p>' +
      '<div class="row-wrap mt16" style="justify-content:center"><a class="btn btn-pri" href="#/vocab/cards?src=all">学新词</a>' +
      '<a class="btn" href="#/vocab/quiz">去测验</a><a class="btn" href="#/">回首页</a></div></div>';
    return;
  }

  let idx = 0, flipped = false, retries = {}, stat = { good: 0, hard: 0, bad: 0 }, t0 = Date.now();

  $('#view').innerHTML =
  '<div class="exam-bar">' +
    '<a class="btn btn-sm" href="#/vocab">' + svg('left') + ' 返回</a>' +
    '<div class="grow"><div class="progress thin"><i id="card-prog" style="width:0%"></i></div></div>' +
    '<div class="tiny dim" id="card-cnt"></div>' +
    '<div class="tag tag-gray" id="card-src"></div>' +
  '</div>' +
  '<div class="flash-stage"><div class="flash" id="flash">' +
    '<div class="flash-face" id="face-front"></div>' +
    '<div class="flash-face flash-back" id="face-back"></div>' +
  '</div></div>' +
  '<div class="grade-row hide" id="grades">' +
    '<button class="grade grade-again" data-g="0">不认识<small>10 分钟后重来</small></button>' +
    '<button class="grade grade-hard" data-g="1">有点模糊<small>明天再见</small></button>' +
    '<button class="grade grade-good" data-g="2">认识<small>按记忆曲线复习</small></button>' +
  '</div>' +
  '<div class="center tiny dim mt16" id="card-tip">点击卡片或按 <span class="mono">空格</span> 显示释义</div>';

  $('#card-src').textContent = { auto: '智能队列', due: '仅复习到期', all: '含新词', star: '生词本', new: '只学新词' }[src] || src;

  function buildList(s) {
    const p = pool(st.settings.level);
    if (s === 'star') return shuffle(p.filter(o => st.stars[o.w]));
    if (s === 'new') return p.filter(o => !st.ws[o.w] || !st.ws[o.w].learned).slice(0, st.settings.dailyNew);
    if (s === 'due') return queue(st.settings.level).filter(o => st.ws[o.w] && st.ws[o.w].learned);
    if (s === 'all') return shuffle(p).slice(0, st.settings.dailyNew);
    return queue(st.settings.level).slice(0, st.settings.dailyNew + 60);
  }

  const flash = $('#flash'), front = $('#face-front'), back = $('#face-back'), grades = $('#grades');

  function cur() { return list[idx]; }

  function render() {
    const w = cur();
    if (!w) return summary();
    flipped = false;
    flash.classList.remove('flip');
    grades.classList.add('hide');
    $('#card-tip').classList.remove('hide');
    const starred = st.stars[w.w];
    front.innerHTML =
      '<button class="icon-btn" data-star style="position:absolute;top:16px;right:16px;' + (starred ? 'color:var(--warn);border-color:var(--warn)' : '') + '" title="收藏到生词本">' + svg('star') + '</button>' +
      '<span class="tag tag-gray">CET-' + w.lv + '</span>' +
      '<div class="flash-word">' + esc(w.w) + '</div>' +
      '<div class="flash-phon">' + esc(w.ph) + '</div>' +
      '<button class="speak-btn" data-speak>' + svg('volume') + '</button>' +
      '<div class="flash-hint">点击卡片显示释义 · 空格键</div>';
    back.innerHTML =
      '<div class="spread"><span class="tag">CET-' + w.lv + '</span><span class="tiny dim">下次复习：' + nextIv() + '</span></div>' +
      '<div class="flash-word" style="font-size:32px">' + esc(w.w) + ' <span class="flash-phon" style="font-size:14px">' + esc(w.ph) + '</span></div>' +
      '<div class="flash-def">' + esc(w.def) + '</div>' +
      '<div class="flash-ex">' + esc(w.ex) + '<i>' + esc(w.excn) + '</i></div>' +
      '<button class="btn btn-sm" data-speak style="align-self:center;margin-top:auto">' + svg('volume') + ' 朗读例句</button>';
    $('#card-cnt').textContent = (idx + 1) + ' / ' + list.length;
    $('#card-prog').style.width = pct(idx, list.length) + '%';
    $('[data-star]', front).addEventListener('click', e => {
      e.stopPropagation();
      if (st.stars[w.w]) { delete st.stars[w.w]; toast('已取消收藏'); } else { st.stars[w.w] = 1; toast('已加入生词本', 'ok'); }
      save(); render();
    });
    $$('[data-speak]').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      speak(b.closest('.flash-back') ? w.w + '. ' + w.ex : w.w);
    }));
  }

  function nextIv() {
    const s = st.ws[cur().w];
    return s && s.iv ? s.iv + ' 天后' : '首次学习';
  }

  function flip() {
    if (!cur()) return;
    flipped = !flipped;
    flash.classList.toggle('flip', flipped);
    grades.classList.toggle('hide', !flipped);
    $('#card-tip').classList.toggle('hide', flipped);
    if (flipped && st.settings.autoSpeak) speak(cur().w);
  }

  function grade(g) {
    const w = cur(); if (!w || !flipped) { if (!flipped) flip(); return; }
    gradeWord(w.w, g);
    if (g === 2) stat.good++; else if (g === 1) stat.hard++; else stat.bad++;
    if (g === 0) {
      retries[w.w] = (retries[w.w] || 0) + 1;
      if (retries[w.w] <= 2) { list.push(w); }
    }
    idx++;
    render();
  }

  flash.addEventListener('click', flip);
  $$('#grades .grade').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); grade(Number(b.dataset.g)); }));

  function onKey(e) {
    if (e.target.matches('input,textarea')) return;
    if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); flip(); }
    else if (e.key === '1') grade(0);
    else if (e.key === '2') grade(1);
    else if (e.key === '3') grade(2);
    else if (e.key === 'Escape') location.hash = '#/vocab';
  }
  document.addEventListener('keydown', onKey);

  function summary() {
    document.removeEventListener('keydown', onKey);
    const secs = Math.round((Date.now() - t0) / 1000);
    const total = stat.good + stat.hard + stat.bad;
    $('#view').innerHTML =
    '<div class="card score-hero">' +
      '<div class="center dim small">本轮学习完成</div>' +
      '<div class="score-big" style="margin:8px 0">' + total + ' <span style="font-size:20px;color:var(--tx-3)">词</span></div>' +
      ringDark(pct(stat.good, total), 120, 10, pct(stat.good, total) + '%') .replace('<svg', '<svg style="margin:8px auto 0;display:block"') +
      '<div class="tiny dim mt8">一次记住率</div>' +
      '<div class="result-stats">' +
        '<div class="rs-cell"><b style="color:var(--ok)">' + stat.good + '</b><span>认识</span></div>' +
        '<div class="rs-cell"><b style="color:var(--warn)">' + stat.hard + '</b><span>模糊</span></div>' +
        '<div class="rs-cell"><b style="color:var(--bad)">' + stat.bad + '</b><span>不认识</span></div>' +
        '<div class="rs-cell"><b>' + fmtT(secs) + '</b><span>用时</span></div>' +
      '</div>' +
      '<div class="row-wrap mt20" style="justify-content:center">' +
        '<a class="btn btn-pri" href="#/vocab/quiz">' + svg('zap') + ' 立即测验巩固</a>' +
        '<a class="btn" href="#/vocab/cards">' + svg('refresh') + ' 再来一组</a>' +
        '<a class="btn" href="#/vocab">返回设置</a>' +
      '</div>' +
      '<div class="tiny dim mt16">「不认识」的词会在 10 分钟内再次出现，明天也会优先复习。</div>' +
    '</div>';
  }
  function fmtT(s) { return s < 60 ? s + ' 秒' : Math.round(s / 60) + ' 分钟'; }

  render();
  return { destroy() { document.removeEventListener('keydown', onKey); if (window.speechSynthesis) speechSynthesis.cancel(); } };
};

/* ---------------- 混合测验 ---------------- */
window.VIEWS.vocabQuiz = function (ctx) {
  const st = S();
  const fromWrong = ctx.q.from === 'wrong';
  const base = fromWrong
    ? Object.keys(st.wrongW).map(w => window.BY_WORD[w]).filter(Boolean)
    : pool(st.settings.level).filter(o => st.ws[o.w] && st.ws[o.w].learned);
  let cand = base.length >= 4 ? base : pool(st.settings.level);
  if (cand.length < 4) {
    $('#view').innerHTML = '<div class="empty"><div class="empty-ico">' + svg('book') + '</div><h4>词库里单词太少，无法出题</h4><p class="small">请先去「背单词」学习一些单词。</p><a class="btn btn-pri mt16" href="#/vocab/cards">去学习</a></div>';
    return;
  }
  const size = Math.min(fromWrong ? cand.length : st.settings.quizSize, cand.length);
  const chosen = shuffle(cand).slice(0, size);
  const items = chosen.map(w => makeItem(w, cand));

  let i = 0, right = 0, wrongList = [], t0 = Date.now();

  $('#view').innerHTML =
  '<div class="exam-bar">' +
    '<a class="btn btn-sm" href="#/vocab">' + svg('left') + ' 退出</a>' +
    '<div class="grow"><div class="progress thin"><i id="q-prog" style="width:0%"></i></div></div>' +
    '<div class="tiny dim" id="q-cnt"></div>' +
    '<div class="tag tag-ok" id="q-score">正确 0</div>' +
  '</div>' +
  '<div id="q-body"></div>';

  const body = $('#q-body');

  function makeItem(w, all) {
    const learned = all.filter(x => x.w !== w.w);
    const kinds = ['e2c', 'c2e', 'spell'];
    if (window.speechSynthesis) kinds.push('listen');
    let kind = kinds[Math.floor(Math.random() * kinds.length)];
    if (st.ws[w.w] && st.ws[w.w].stage < 1 && kind === 'spell') kind = 'e2c';
    const dis = pick(learned, 3);
    let opts, ans;
    if (kind === 'e2c' || kind === 'listen') {
      const arr = shuffle([w].concat(dis));
      opts = arr.map(o => o.def); ans = arr.findIndex(o => o.w === w.w);
    } else if (kind === 'c2e') {
      const arr = shuffle([w].concat(dis));
      opts = arr.map(o => o.w); ans = arr.findIndex(o => o.w === w.w);
    } else { opts = null; ans = -1; }
    return { w, kind, opts, ans };
  }

  function render() {
    const it = items[i];
    if (!it) return done();
    $('#q-cnt').textContent = (i + 1) + ' / ' + items.length;
    $('#q-prog').style.width = pct(i, items.length) + '%';
    const w = it.w;
    const typeTxt = { e2c: '英选中', c2e: '中选英', listen: '听音辨词', spell: '看释义拼写' }[it.kind];

    let head = '';
    if (it.kind === 'e2c') head = '<div class="quiz-q">' + esc(w.w) + '</div><div class="center flash-phon">' + esc(w.ph) + '</div>';
    else if (it.kind === 'listen') head = '<div class="center"><button class="speak-btn" id="big-speak" style="width:76px;height:76px;margin:12px auto">' + svg('volume') + '</button><div class="tiny dim">点击播放发音，选出你听到的单词</div></div>';
    else if (it.kind === 'c2e') head = '<div class="quiz-q cn">' + esc(w.def) + '</div>';
    else head = '<div class="quiz-q cn">' + esc(w.def) + '</div><div class="center tiny dim">拼出这个单词（' + w.w.length + ' 个字母）</div>';

    let mid = '';
    if (it.opts) {
      mid = '<div class="opts">' + it.opts.map((o, k) =>
        '<button class="opt" data-k="' + k + '"><span class="key">' + 'ABCD'[k] + '</span><span>' + esc(o) + '</span></button>').join('') + '</div>';
    } else {
      mid = '<div class="letters" id="slots">' + Array.from({ length: w.w.length }, (_, k) => '<span class="letter-slot" data-i="' + k + '"></span>').join('') + '</div>' +
        '<input class="spell-input" id="spell" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="输入单词后回车">';
    }

    body.innerHTML =
      '<div class="center mb8"><span class="tag">' + typeTxt + '</span></div>' + head + mid +
      '<div id="fb"></div>' +
      '<div class="center mt16 hide" id="next-wrap"><button class="btn btn-pri" id="next">下一题 ' + svg('right') + '</button></div>';

    if (it.kind === 'listen') {
      const sp = () => speak(w.w);
      $('#big-speak').addEventListener('click', sp);
      setTimeout(sp, 260);
    }

    let answered = false;
    function finish(ok, given) {
      if (answered) return;
      answered = true;
      if (ok) { right++; gradeWord(w.w, 2); if (fromWrong && st.wrongW[w.w]) delete st.wrongW[w.w]; }
      else { wrongList.push(w); gradeWord(w.w, 0); st.wrongW[w.w] = { n: (st.wrongW[w.w] ? st.wrongW[w.w].n : 0) + 1, ts: Date.now() }; }
      save();
      $('#q-score').textContent = '正确 ' + right;
      $$('.opt', body).forEach(b => {
        b.disabled = true;
        const k = Number(b.dataset.k);
        if (it.opts && k === it.ans) b.classList.add('right');
        else if (k === given && !ok) b.classList.add('wrong');
      });
      const sp = $('#spell');
      if (sp) { sp.disabled = true; sp.classList.add(ok ? 'right' : 'wrong'); }
      $('#fb').innerHTML =
        '<div class="feedback ' + (ok ? 'good' : 'bad') + '">' +
          '<b>' + (ok ? svg('check') + ' 回答正确' : svg('x') + ' 回答错误') + '</b>' +
          '<div class="mt8"><b>' + esc(w.w) + '</b> <span class="mono dim">' + esc(w.ph) + '</span> · ' + esc(w.def) + '</div>' +
          '<div class="flash-ex mt8">' + esc(w.ex) + '<i>' + esc(w.excn) + '</i></div>' +
        '</div>';
      $('#next-wrap').classList.remove('hide');
      $('#next').focus();
      speak(w.w);
    }

    if (it.opts) {
      $$('.opt', body).forEach(b => b.addEventListener('click', () => finish(Number(b.dataset.k) === it.ans, Number(b.dataset.k))));
    } else {
      const sp = $('#spell'), slots = $$('#slots .letter-slot');
      const sync = () => {
        const v = sp.value.toLowerCase();
        slots.forEach((s, k) => { s.textContent = v[k] || ''; s.classList.toggle('fill', !!v[k]); });
      };
      sp.addEventListener('input', sync);
      sp.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); if (answered) { next(); return; } finish(sp.value.trim().toLowerCase() === w.w.toLowerCase()); }
      });
      setTimeout(() => sp.focus(), 80);
    }

    function onKeyQ(e) {
      if (e.target.matches('input,textarea')) return;
      const k = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
      if (!answered && it.opts && k !== undefined && k < it.opts.length) { finish(k === it.ans, k); e.preventDefault(); }
      else if ((e.key === 'Enter' || e.key === ' ') && answered) { e.preventDefault(); next(); }
    }
    document.addEventListener('keydown', onKeyQ);
    function next() {
      document.removeEventListener('keydown', onKeyQ);
      i++;
      if (window.speechSynthesis) speechSynthesis.cancel();
      render();
    }
    $('#next').addEventListener('click', next);
  }

  function done() {
    const secs = Math.round((Date.now() - t0) / 1000);
    const p = pct(right, items.length);
    $('#view').innerHTML =
    '<div class="card score-hero">' +
      '<div class="dim small">测验结束</div>' +
      '<div class="score-big mt8">' + p + '<span style="font-size:22px;color:var(--tx-3)">分</span></div>' +
      '<div class="result-stats">' +
        '<div class="rs-cell"><b style="color:var(--ok)">' + right + '</b><span>答对</span></div>' +
        '<div class="rs-cell"><b style="color:var(--bad)">' + wrongList.length + '</b><span>答错</span></div>' +
        '<div class="rs-cell"><b>' + items.length + '</b><span>总题数</span></div>' +
        '<div class="rs-cell"><b>' + fmtSec(secs) + '</b><span>用时</span></div>' +
      '</div>' +
      (wrongList.length ? '<div class="mt20"><div class="tiny dim mb8">错词已自动加入错题本，间隔重复会优先安排它们：</div><div class="row-wrap" style="justify-content:center">' +
        wrongList.map(w => '<span class="tag tag-bad">' + esc(w.w) + '</span>').join('') + '</div></div>' : '<div class="mt16 tag tag-ok">全对！记忆非常牢固</div>') +
      '<div class="row-wrap mt20" style="justify-content:center">' +
        '<a class="btn btn-pri" href="#/vocab/quiz">' + svg('refresh') + ' 再测一组</a>' +
        (wrongList.length ? '<a class="btn btn-warn" href="#/vocab/quiz?from=wrong">' + svg('alert') + ' 只练错词</a>' : '') +
        '<a class="btn" href="#/vocab/cards">' + svg('book') + ' 回到卡片</a><a class="btn" href="#/">首页</a>' +
      '</div>' +
    '</div>';
    window.touchStreak(); save();
  }

  render();
  return { destroy() { if (window.speechSynthesis) speechSynthesis.cancel(); } };
};

/* ---------------- 词表浏览 ---------------- */
window.VIEWS.vocabList = function (ctx) {
  const st = S();
  let filter = ctx.q.filter || 'all';
  let kw = '', shown = 60;

  $('#view').innerHTML =
  '<div class="page-head spread row-wrap"><div><h1>词表浏览</h1><div class="sub">共 ' + window.WORDS.length + ' 词，可按状态筛选、搜索、收藏与朗读。</div></div>' +
    '<a class="btn" href="#/vocab">' + svg('left') + ' 返回</a></div>' +
  '<div class="card card-pad mb16">' +
    '<div class="row-wrap">' +
      '<div class="seg" id="f-lv">' +
        [['4', 'CET-4'], ['6', 'CET-6'], ['0', '全部']].map(a => '<button data-v="' + a[0] + '">' + a[1] + '</button>').join('') +
      '</div>' +
      '<div class="seg" id="f-st">' +
        [['all', '全部'], ['new', '未学'], ['learn', '学习中'], ['due', '待复习'], ['master', '已熟练'], ['star', '生词本']].map(a => '<button data-v="' + a[0] + '">' + a[1] + '</button>').join('') +
      '</div>' +
      '<input class="input grow" id="kw" placeholder="搜索单词或释义…" style="max-width:260px">' +
      '<span class="tag tag-gray" id="cnt"></span>' +
      (Object.keys(st.stars).length ? '<a class="btn btn-sm" href="#/vocab/cards?src=star">' + svg('play') + ' 学生词本</a>' : '') +
    '</div>' +
  '</div>' +
  '<div class="card" style="overflow:hidden"><div style="overflow-x:auto"><table class="word-table"><thead><tr>' +
    '<th class="act-col" style="width:34px"></th><th>单词</th><th class="ph-col">音标</th><th class="def-col">释义 / 例句</th><th class="st-col" style="width:82px">状态</th><th class="due-col" style="width:70px">下次</th>' +
  '</tr></thead><tbody id="tb"></tbody></table></div></div>' +
  '<div class="center mt16" id="more-wrap"></div>';

  const lv = String(st.settings.level);
  const tb = $('#tb');

  function data() {
    let arr = window.WORDS.slice();
    if (filter !== 'star') {
      const l = $('#f-lv button.on');
      const lvv = l ? l.dataset.v : lv;
      if (lvv !== '0') arr = arr.filter(o => String(o.lv) === lvv);
    }
    if (filter !== 'all') {
      if (filter === 'star') arr = arr.filter(o => st.stars[o.w]);
      else arr = arr.filter(o => statusOf(o.w).k === filter);
    }
    if (kw) {
      const k = kw.toLowerCase();
      arr = arr.filter(o => o.w.toLowerCase().includes(k) || o.def.includes(kw));
    }
    return arr;
  }

  function paint() {
    const arr = data();
    $('#cnt').textContent = arr.length + ' 词';
    const rows = arr.slice(0, shown).map(o => {
      const s = statusOf(o.w), stt = st.ws[o.w];
      return '<tr>' +
        '<td class="act-col"><button class="icon-btn sp-btn" data-sp="' + esc(o.w) + '" title="朗读">' + svg('volume') + '</button></td>' +
        '<td class="w"><span class="w-txt">' + esc(o.w) + '</span> <button class="icon-btn star-btn" data-star="' + esc(o.w) + '" title="收藏" style="' + (st.stars[o.w] ? 'color:var(--warn)' : 'opacity:.3') + '">' + svg('star') + '</button>' +
          '<span class="tag tag-gray" style="margin-left:4px;font-size:10px;padding:1px 6px">' + o.lv + '</span></td>' +
        '<td class="p ph-col">' + esc(o.ph) + '</td>' +
        '<td class="def-col"><div>' + esc(o.def) + '</div><div class="tiny dim ex-line">' + esc(o.ex) + '</div></td>' +
        '<td class="st-col"><span class="tag ' + s.c + '">' + s.t + '</span></td>' +
        '<td class="tiny dim due-col">' + ivTxt(stt) + '</td>' +
      '</tr>';
    }).join('');
    tb.innerHTML = rows || '<tr><td colspan="6"><div class="empty"><h4>没有匹配的单词</h4><p class="small">换个筛选条件或搜索词试试。</p></div></td></tr>';
    $('#more-wrap').innerHTML = arr.length > shown
      ? '<button class="btn" id="more">加载更多（还有 ' + (arr.length - shown) + ' 词）</button>' : '';
    const m = $('#more'); if (m) m.addEventListener('click', () => { shown += 60; paint(); });
    $$('[data-sp]', tb).forEach(b => b.addEventListener('click', () => speak(b.dataset.sp)));
    $$('[data-star]', tb).forEach(b => b.addEventListener('click', () => {
      const w = b.dataset.star;
      if (st.stars[w]) delete st.stars[w]; else st.stars[w] = 1;
      save(); paint();
    }));
  }

  $$('#f-lv button').forEach(b => {
    b.classList.toggle('on', b.dataset.v === lv);
    b.addEventListener('click', () => { $$('#f-lv button').forEach(x => x.classList.remove('on')); b.classList.add('on'); shown = 60; paint(); });
  });
  $$('#f-st button').forEach(b => {
    b.classList.toggle('on', b.dataset.v === filter);
    b.addEventListener('click', () => {
      $$('#f-st button').forEach(x => x.classList.remove('on')); b.classList.add('on');
      filter = b.dataset.v; shown = 60;
      if (filter === 'star') $$('#f-lv button').forEach(x => x.classList.remove('on'));
      paint();
    });
  });
  let kt = 0;
  $('#kw').addEventListener('input', e => { clearTimeout(kt); kt = setTimeout(() => { kw = e.target.value.trim(); shown = 60; paint(); }, 160); });

  paint();
};

})();
