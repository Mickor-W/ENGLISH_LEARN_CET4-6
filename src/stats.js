/* ============ 错题本 / 统计 / 设置 ============ */
(function () {
"use strict";
const { $, $$, esc, svg, toast, pct, clamp, fmtSec, modal, save, speak, ringDark, vocabStat } = window;
const S = () => window.S();

/* ---------------- 错题本 ---------------- */
window.VIEWS.wrongBook = function () {
  const st = S();
  const qKeys = Object.keys(st.wrongQ).sort((a, b) => st.wrongQ[b].ts - st.wrongQ[a].ts);
  const wKeys = Object.keys(st.wrongW).sort((a, b) => st.wrongW[b].ts - st.wrongW[a].ts);

  $('#view').innerHTML =
  '<div class="page-head"><h1>错题本</h1>' +
    '<div class="sub">做错的题目和单词自动归档；重做答对后会自动移出。</div></div>' +
  '<div class="row-wrap mb16"><div class="seg" id="tab">' +
    '<button data-v="q" class="' + (qKeys.length || !wKeys.length ? 'on' : '') + '">错题 ' + qKeys.length + '</button>' +
    '<button data-v="w"' + (!qKeys.length && wKeys.length ? ' class="on"' : '') + '>错词 ' + wKeys.length + '</button>' +
  '</div></div><div id="wb"></div>';

  function paintQ() {
    const box = $('#wb');
    if (!qKeys.length) { box.innerHTML = emptyBox('alert', '错题本是空的', '继续保持！做错的题目会自动出现在这里。', '#/exam', '去刷题'); return; }
    const byExam = {};
    qKeys.forEach(k => {
      const [eid, qid] = k.split('|');
      (byExam[eid] = byExam[eid] || []).push(qid);
    });
    box.innerHTML = Object.keys(byExam).map(eid => {
      const ex = window.examById(eid);
      if (!ex) return '';
      return '<div class="card card-pad mb16">' +
        '<div class="spread row-wrap mb12"><div><b style="font-size:15px">' + esc(ex.title) + '</b>' +
          '<div class="tiny dim mt8">' + esc(ex.tag) + ' · 错 ' + byExam[eid].length + ' 题</div></div>' +
          '<a class="btn btn-sm btn-pri" href="#/exam/run/' + eid + '">' + svg('refresh') + ' 重做整套</a></div>' +
        byExam[eid].map(qid => {
          const q = ex.questions.find(x => String(x.id) === String(qid));
          if (!q) return '';
          const rec = st.wrongQ[eid + '|' + qid];
          return '<div class="q-card" style="box-shadow:none">' +
            '<div class="q-head"><span class="q-no">!</span><div class="q-stem">' + esc(ex.type === 'cloze' ? '第 ' + q.id + ' 空' : q.stem) + '</div>' +
              '<span class="tag tag-bad" style="margin-left:auto">错 ' + rec.n + ' 次</span></div>' +
            (q.options ? '<div class="q-opts">' + q.options.map((o, k) =>
              '<div class="q-opt" style="cursor:default"><span class="k">' + 'ABCD'[k] + '</span><span>' + esc(o.replace(/^[A-D]\)\s*/, '')) + '</span></div>').join('') + '</div>'
              : ex.type === 'matching'
              ? '<div class="q-opts" style="grid-template-columns:repeat(5,1fr)">' + ex.paragraphs.map(p =>
                '<div class="q-opt" style="cursor:default;justify-content:center;padding:9px 4px"><span class="k" style="width:auto;padding:0 6px">' + p[0] + '</span></div>').join('') + '</div>'
              : '<div class="tiny dim">' + esc(blankCtx(ex, q.id) || '在原文第 ' + q.id + ' 空处作答') + '</div>') +
            '<button class="btn btn-sm mt12" data-reveal="' + eid + '|' + qid + '">' + svg('eye') + ' 查看答案与解析</button>' +
            '<div class="q-explain hide mt12" data-ans="' + eid + '|' + qid + '"><b>正确答案：' + (q.options ? 'ABCD'[q.answer] : ex.type === 'matching' ? q.answer : bankLabel(ex, q.answer)) + '</b><br>' + esc(q.explain) + '</div>' +
          '</div>';
        }).join('') +
      '</div>';
    }).join('');

    $$('[data-reveal]', box).forEach(b => b.addEventListener('click', () => {
      const el = $('[data-ans="' + b.dataset.reveal + '"]', box);
      const open = !el.classList.contains('hide');
      el.classList.toggle('hide');
      b.innerHTML = open ? svg('eye') + ' 查看答案与解析' : svg('x') + ' 收起答案';
    }));
  }

  function paintW() {
    const box = $('#wb');
    if (!wKeys.length) { box.innerHTML = emptyBox('star', '错词本是空的', '测验中答错的单词会自动出现在这里。', '#/vocab/quiz', '去做测验'); return; }
    box.innerHTML =
    '<div class="card card-pad mb16"><div class="spread row-wrap">' +
      '<div><b style="font-size:15px">错词强化训练</b><div class="tiny dim mt8">共 ' + wKeys.length + ' 个错词，答对后自动移出错词本</div></div>' +
      '<div class="row-wrap"><a class="btn btn-sm btn-pri" href="#/vocab/quiz?from=wrong">' + svg('zap') + ' 只练错词</a>' +
      '<a class="btn btn-sm" href="#/vocab/cards?src=star">' + svg('book') + ' 卡片模式</a></div>' +
    '</div></div>' +
    '<div class="card" style="overflow:hidden"><table class="word-table"><thead><tr>' +
      '<th style="width:34px"></th><th>单词</th><th>音标</th><th class="ex-col">释义</th><th style="width:70px">错次</th><th style="width:60px"></th>' +
    '</tr></thead><tbody>' + wKeys.map(w => {
      const o = window.BY_WORD[w]; if (!o) return '';
      return '<tr><td><button class="icon-btn" data-sp="' + esc(w) + '" style="width:28px;height:28px;border:0">' + svg('volume') + '</button></td>' +
        '<td class="w">' + esc(o.w) + '</td><td class="p">' + esc(o.ph) + '</td>' +
        '<td class="ex-col"><div>' + esc(o.def) + '</div><div class="tiny dim">' + esc(o.ex) + '</div></td>' +
        '<td><span class="tag tag-bad">' + st.wrongW[w].n + '</span></td>' +
        '<td><button class="icon-btn" data-del="' + esc(w) + '" title="移出错词本" style="width:28px;height:28px;border:0;color:var(--tx-3)">' + svg('trash') + '</button></td></tr>';
    }).join('') + '</tbody></table></div>';

    $$('[data-sp]', box).forEach(b => b.addEventListener('click', () => speak(b.dataset.sp)));
    $$('[data-del]', box).forEach(b => b.addEventListener('click', () => {
      delete st.wrongW[b.dataset.del]; save(); toast('已移出错词本', 'ok'); window.route();
    }));
  }

  function emptyBox(i, t, d, h, b) {
    return '<div class="card"><div class="empty"><div class="empty-ico">' + svg(i) + '</div><h4>' + t + '</h4>' +
      '<p class="small">' + d + '</p><a class="btn btn-pri mt16" href="' + h + '">' + b + '</a></div></div>';
  }

  $$('#tab button').forEach(b => b.addEventListener('click', () => {
    $$('#tab button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    b.dataset.v === 'q' ? paintQ() : paintW();
  }));
  const onTab = $('#tab button.on');
  if (onTab && onTab.dataset.v === 'q') paintQ(); else paintW();
};

/* ---------------- 统计 ---------------- */
window.VIEWS.stats = function () {
  const st = S();
  const vs4 = vocabStat(4), vs6 = vocabStat(6), vs = vocabStat(st.settings.level);
  const dayKeys = Object.keys(st.days).sort();
  const totalDays = dayKeys.filter(k => active(st.days[k])).length;
  const totalSec = dayKeys.reduce((a, k) => a + (st.days[k].sec || 0), 0);
  const totalWords = dayKeys.reduce((a, k) => a + (st.days[k].nw || 0), 0);
  const totalOk = dayKeys.reduce((a, k) => a + (st.days[k].ok || 0), 0);
  const totalNg = dayKeys.reduce((a, k) => a + (st.days[k].ng || 0), 0);
  const allTries = Object.keys(st.exams).reduce((a, k) => a + st.exams[k].tries.length, 0);
  const acc = pct(totalOk, totalOk + totalNg);

  const byType = {};
  Object.keys(st.exams).forEach(eid => {
    const ex = window.examById(eid); if (!ex || !window.TYPE_SHORT[ex.type]) return;
    const t = byType[ex.type] = byType[ex.type] || { ok: 0, tot: 0, n: 0 };
    st.exams[eid].tries.forEach(r => { t.ok += r.ok; t.tot += r.tot; t.n++; });
  });

  const recent = [];
  Object.keys(st.exams).forEach(eid => {
    const ex = window.examById(eid); if (!ex) return;
    st.exams[eid].tries.forEach(r => recent.push({ ex, r }));
  });
  recent.sort((a, b) => b.r.d - a.r.d);

  $('#view').innerHTML =
  '<div class="page-head"><h1>学习统计</h1><div class="sub">数据全部保存在你自己的浏览器里，不会上传。</div></div>' +

  '<div class="today-row mb16">' +
    bigCell('flame', st.streak.n, '连续打卡（天）') +
    bigCell('target', totalDays, '累计学习天数') +
    bigCell('layers', totalWords, '累计新学单词') +
    bigCell('check', acc + '%', '单词测验正确率') +
    bigCell('paper', allTries, '真题练习次数') +
    bigCell('clock', Math.round(totalSec / 60) + '分', '累计学习时长') +
  '</div>' +

  '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(310px,1fr))">' +
    '<div class="card card-pad">' +
      '<h3 style="font-size:16px" class="mb16">词汇掌握情况</h3>' +
      '<div class="center">' + ringDark(vs.pctMaster, 132, 11, vs.pctMaster + '%') + '<div class="tiny dim mt8">熟练率（间隔 ≥ 21 天）</div></div>' +
      '<div class="mt16">' +
        bar('已学', vs.learned, vs.total) +
        bar('学习中', vs.learned - vs.master, vs.total) +
        bar('已熟练', vs.master, vs.total) +
        bar('待复习', vs.due, vs.total) +
      '</div>' +
      '<hr class="divider">' +
      '<div class="row-wrap spread tiny"><span>CET-4：已学 ' + vs4.learned + '/' + vs4.total + ' · 熟练 ' + vs4.master + '</span>' +
        '<span>CET-6：已学 ' + vs6.learned + '/' + vs6.total + ' · 熟练 ' + vs6.master + '</span></div>' +
    '</div>' +

    '<div class="card card-pad">' +
      '<h3 style="font-size:16px" class="mb8">近 12 周学习热力图</h3>' +
      '<div class="tiny dim mb12">颜色越深表示当天学习量越大</div>' +
      heatmap() +
      '<div class="row-wrap mt12 tiny dim" style="justify-content:flex-end">少 ' +
        ['<span class="heat-cell" style="width:13px;display:inline-block"></span>',
         '<span class="heat-cell l1" style="width:13px;display:inline-block"></span>',
         '<span class="heat-cell l2" style="width:13px;display:inline-block"></span>',
         '<span class="heat-cell l3" style="width:13px;display:inline-block"></span>',
         '<span class="heat-cell l4" style="width:13px;display:inline-block"></span>'].join('') + ' 多</div>' +
    '</div>' +
  '</div>' +

  '<div class="grid mt16" style="grid-template-columns:repeat(auto-fit,minmax(310px,1fr))">' +
    '<div class="card card-pad">' +
      '<h3 style="font-size:16px" class="mb16">各题型正确率</h3>' +
      (Object.keys(byType).length
        ? Object.keys(byType).map(k => bar(window.TYPE_TXT[k], byType[k].ok, byType[k].tot, pct(byType[k].ok, byType[k].tot) + '%')).join('') +
          '<div class="tiny dim mt8">共完成 ' + allTries + ' 次练习。正确率低于 60% 的题型建议重点突破。</div>'
        : '<div class="empty" style="padding:26px 0"><h4>还没有练习记录</h4><a class="btn btn-sm btn-pri mt12" href="#/exam">去刷真题</a></div>') +
    '</div>' +

    '<div class="card card-pad">' +
      '<h3 style="font-size:16px" class="mb12">最近练习</h3>' +
      (recent.length
        ? '<div style="max-height:290px;overflow:auto">' + recent.slice(0, 12).map(x =>
            '<div class="hist-item"><div class="hist-badge" style="' + (x.r.p >= 60 ? 'background:var(--ok-soft);color:var(--ok)' : 'background:var(--bad-soft);color:var(--bad)') + '">' + x.r.p + '%</div>' +
            '<div class="grow" style="min-width:0"><div class="small" style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(x.ex.title) + '</div>' +
            '<div class="tiny dim">' + esc(x.ex.tag) + ' · ' + new Date(x.r.d).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' · 用时 ' + fmtSec(x.r.sec) + '</div></div>' +
            '<a class="btn btn-sm" href="#/exam/result/' + x.ex.id + '">回顾</a></div>').join('') + '</div>'
        : '<div class="empty" style="padding:26px 0"><h4>还没有练习记录</h4><p class="small">完成一次真题演练后这里会显示成绩曲线。</p></div>') +
    '</div>' +
  '</div>';

  function active(d) { return (d.nw || 0) + (d.rv || 0) + (d.ex || 0) > 0; }
  function bigCell(i, v, l) {
    return '<div class="today-cell" style="display:flex;gap:11px;align-items:center">' +
      '<span class="plan-dot">' + svg(i) + '</span><span><div class="val" style="font-size:19px">' + v + '</div>' +
      '<div class="tiny dim">' + esc(l) + '</div></span></div>';
  }
  function bar(l, v, t, txt) {
    const p = pct(v, t);
    return '<div class="bar-row"><span class="bar-lbl">' + esc(l) + '</span><span class="bar-track"><i class="bar-fill" style="width:' + p + '%;display:block"></i></span>' +
      '<span class="bar-val">' + (txt || v) + '</span></div>';
  }
  function heatmap() {
    const days = 84, cells = [];
    const end = new Date(); end.setHours(0, 0, 0, 0);
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(end.getTime() - i * 864e5);
      const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const s = st.days[k];
      const v = s ? (s.nw || 0) * 2 + (s.rv || 0) + (s.ex || 0) * 10 : 0;
      const lv = v === 0 ? '' : v < 15 ? 'l1' : v < 40 ? 'l2' : v < 80 ? 'l3' : 'l4';
      cells.push('<span class="heat-cell ' + lv + '" title="' + k + '：' + (s && active(s) ? ('新学 ' + (s.nw || 0) + ' · 复习 ' + (s.rv || 0) + ' · 做题 ' + (s.ex || 0)) : '未学习') + '"></span>');
    }
    return '<div class="heat">' + cells.join('') + '</div>';
  }
};

/* ---------------- 设置 ---------------- */
window.VIEWS.settings = function () {
  const st = S();
  $('#view').innerHTML =
  '<div class="page-head"><h1>设置</h1><div class="sub">调整学习计划、发音与数据管理。</div></div>' +

  '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">' +
    '<div class="card card-pad">' +
      '<h3 style="font-size:16px" class="mb16">学习计划</h3>' +
      '<div class="field"><label>备考级别</label><select class="select" id="s-level">' +
        [[4, 'CET-4（四级）'], [6, 'CET-6（六级）'], [0, '四级 + 六级全部词库']].map(a =>
          '<option value="' + a[0] + '"' + (st.settings.level === a[0] ? ' selected' : '') + '>' + a[1] + '</option>').join('') +
      '</select></div>' +
      '<div class="field"><label>每日新学单词数：<b id="v-dn">' + st.settings.dailyNew + '</b></label>' +
        '<input type="range" class="input" id="s-dn" min="5" max="80" step="5" value="' + st.settings.dailyNew + '" style="padding:4px 0"></div>' +
      '<div class="field"><label>每次测验题量：<b id="v-qs">' + st.settings.quizSize + '</b></label>' +
        '<input type="range" class="input" id="s-qs" min="5" max="50" step="5" value="' + st.settings.quizSize + '" style="padding:4px 0"></div>' +
      '<div class="tiny dim">四级建议每日 20–30 词，冲刺阶段可提到 50 词；六级词库更侧重学术词汇。</div>' +
    '</div>' +

    '<div class="card card-pad">' +
      '<h3 style="font-size:16px" class="mb16">发音与界面</h3>' +
      '<div class="field"><label>发音口音</label><select class="select" id="s-voice">' +
        [['en-GB', '英式发音 (en-GB)'], ['en-US', '美式发音 (en-US)']].map(a =>
          '<option value="' + a[0] + '"' + (st.settings.voice === a[0] ? ' selected' : '') + '>' + a[1] + '</option>').join('') +
      '</select></div>' +
      '<div class="field"><label>语速：<b id="v-rate">' + st.settings.rate.toFixed(2) + 'x</b></label>' +
        '<input type="range" class="input" id="s-rate" min="0.6" max="1.3" step="0.05" value="' + st.settings.rate + '" style="padding:4px 0"></div>' +
      '<div class="field"><label>翻卡时自动朗读</label><select class="select" id="s-auto">' +
        [[true, '开启'], [false, '关闭']].map(a => '<option value="' + a[0] + '"' + (st.settings.autoSpeak === a[0] ? ' selected' : '') + '>' + a[1] + '</option>').join('') +
      '</select></div>' +
      '<div class="field"><label>深色模式</label><select class="select" id="s-theme">' +
        [['light', '浅色'], ['dark', '深色']].map(a => '<option value="' + a[0] + '"' + (st.settings.theme === a[0] ? ' selected' : '') + '>' + a[1] + '</option>').join('') +
      '</select></div>' +
      '<button class="btn btn-sm" id="s-test">' + svg('volume') + ' 试听 pronunciation</button>' +
      '<div class="tiny dim mt12">发音使用浏览器内置语音合成，无需联网；不同设备可用音色略有差异。</div>' +
    '</div>' +
  '</div>' +

  '<div class="card card-pad mt16">' +
    '<h3 style="font-size:16px" class="mb8">数据管理</h3>' +
    '<div class="tiny dim mb16">所有学习进度保存在本机浏览器 localStorage 中。换设备或清理浏览器数据前请先导出备份。</div>' +
    '<div class="row-wrap">' +
      '<button class="btn btn-sm" id="d-export">' + svg('download') + ' 导出学习数据</button>' +
      '<button class="btn btn-sm" id="d-import">' + svg('upload') + ' 导入学习数据</button>' +
      '<button class="btn btn-sm" id="d-words">' + svg('upload') + ' 导入自定义词库</button>' +
      '<button class="btn btn-sm" id="d-exams">' + svg('upload') + ' 导入自定义题库</button>' +
      '<button class="btn btn-sm btn-bad" id="d-reset">' + svg('trash') + ' 清空全部进度</button>' +
    '</div>' +
    '<div class="tiny dim mt12">当前数据：已学 ' + Object.keys(st.ws).filter(k => st.ws[k].learned).length + ' 词 · 练习 ' +
      Object.keys(st.exams).reduce((a, k) => a + st.exams[k].tries.length, 0) + ' 次 · 错题 ' +
      (Object.keys(st.wrongQ).length + Object.keys(st.wrongW).length) + ' 条</div>' +
  '</div>' +

  '<div class="card card-pad mt16">' +
    '<h3 style="font-size:16px" class="mb12">关于本站</h3>' +
    '<div class="small muted" style="line-height:1.9">' +
      'CET 学习站是面向大学生的四六级备考工具，包含 <b>间隔重复背单词</b> 与 <b>题型化真题演练</b> 两大模块。<br>' +
      '词库收录 CET-4 核心词 ' + vocabStat(4).total + ' 个、CET-6 核心词 ' + vocabStat(6).total + ' 个，每词含音标、释义与双语例句。<br>' +
      '题库按四级/六级各题型命题风格原创编写，含逐题精讲与评分要点，<b>不含官方历年真题原文</b>，可放心公开分发；如你已获授权，可通过「导入自定义题库」接入自己的真题内容。<br>' +
      '本站为纯前端静态页面，无需注册、无广告、无数据上传，可离线使用。' +
    '</div>' +
  '</div>';

  const bind = (id, fn) => { const el = $(id); if (el) el.addEventListener('change', fn); };
  bind('#s-level', e => { st.settings.level = Number(e.target.value); save(); toast('已切换备考级别', 'ok'); });
  bind('#s-voice', e => { st.settings.voice = e.target.value; save(); speak('This is the pronunciation you selected.'); });
  bind('#s-auto', e => { st.settings.autoSpeak = e.target.value === 'true'; save(); });
  bind('#s-theme', e => { st.settings.theme = e.target.value; window.applyTheme(); save(); window.route(); });
  const dn = $('#s-dn'), qs = $('#s-qs'), rt = $('#s-rate');
  dn.addEventListener('input', () => $('#v-dn').textContent = dn.value);
  dn.addEventListener('change', () => { st.settings.dailyNew = Number(dn.value); save(); });
  qs.addEventListener('input', () => $('#v-qs').textContent = qs.value);
  qs.addEventListener('change', () => { st.settings.quizSize = Number(qs.value); save(); });
  rt.addEventListener('input', () => $('#v-rate').textContent = Number(rt.value).toFixed(2) + 'x');
  rt.addEventListener('change', () => { st.settings.rate = Number(rt.value); save(); });
  $('#s-test').addEventListener('click', () => speak('Pronunciation practice makes perfect.'));

  $('#d-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'cet-study-backup-' + window.today() + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('已导出备份文件', 'ok');
  });

  $('#d-import').addEventListener('click', () => pasteModal('导入学习数据', '粘贴之前导出的 JSON 备份内容：', txt => {
    const o = JSON.parse(txt);
    if (!o || typeof o !== 'object' || !o.settings) throw new Error('格式不正确');
    localStorage.setItem('cet_study_v1', JSON.stringify(o));
    location.reload();
  }));

  $('#d-words').addEventListener('click', () => pasteModal('导入自定义词库', '每行一个单词，字段用逗号分隔：单词,音标,释义,级别(4/6),例句,例句译文\n\n也支持直接粘贴 JSON 数组：[["word","/ph/","n. 释义",4,"example","例句译文"]]', txt => {
    const rows = parseWords(txt);
    if (!rows.length) throw new Error('没有解析到有效单词');
    st.imported.words = st.imported.words.concat(rows);
    save(); toast('已导入 ' + rows.length + ' 个单词，正在刷新…', 'ok');
    setTimeout(() => location.reload(), 700);
  }));

  $('#d-exams').addEventListener('click', () => pasteModal('导入自定义题库', '粘贴 JSON 数组，结构与内置题库一致（需含 id / level / type / title / weight / minutes 及对应题型字段）。', txt => {
    const arr = JSON.parse(txt);
    if (!Array.isArray(arr)) throw new Error('顶层必须是数组');
    arr.forEach(e => { if (!e.id || !e.type) throw new Error('每道题必须包含 id 与 type'); });
    st.imported.exams = st.imported.exams.concat(arr);
    save(); toast('已导入 ' + arr.length + ' 套题，正在刷新…', 'ok');
    setTimeout(() => location.reload(), 700);
  }));

  $('#d-reset').addEventListener('click', () => {
    modal({
      title: '清空全部学习进度？', sub: '单词记忆曲线、练习记录、错题本、收藏与草稿都会被删除，且无法恢复。建议先导出备份。',
      okText: '确认清空', danger: true,
      onOk() { localStorage.removeItem('cet_study_v1'); location.reload(); }
    });
  });

  function pasteModal(title, tip, handler) {
    modal({
      title, okText: '导入', focus: false,
      body: '<div class="tiny dim mb12" style="white-space:pre-wrap;line-height:1.8">' + esc(tip) + '</div>' +
        '<textarea class="input" id="paste" rows="9" placeholder="在此粘贴内容…"></textarea>',
      onOk(root) {
        try { handler($('#paste', root).value.trim()); }
        catch (e) { toast('导入失败：' + e.message, 'bad'); return true; }
      }
    });
  }

  function parseWords(txt) {
    const t = txt.trim();
    if (t.startsWith('[')) {
      const arr = JSON.parse(t);
      return arr.filter(r => Array.isArray(r) && r[0]).map(r => [String(r[0]).trim(), r[1] || '', r[2] || '', Number(r[3]) === 6 ? 6 : 4, r[4] || '', r[5] || '']);
    }
    return t.split(/\n+/).map(l => l.split(/[,，\t]/).map(s => s.trim())).filter(r => r[0] && /^[A-Za-z][A-Za-z' -]*$/.test(r[0]))
      .map(r => [r[0], r[1] || '', r[2] || '', Number(r[3]) === 6 ? 6 : 4, r[4] || '', r[5] || '']);
  }
};

})();
