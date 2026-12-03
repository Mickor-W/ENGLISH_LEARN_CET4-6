/* 冒烟测试：用 jsdom 加载构建产物 index.html，遍历路由并模拟交互 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const errors = [];

const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  url: 'http://localhost/',
  pretendToBeVisual: true,
  resources: undefined
});
const { window } = dom;
window.addEventListener('error', e => errors.push('window.error: ' + (e.error && e.error.stack || e.message)));
const origErr = window.console.error;
window.console.error = (...a) => { errors.push('console.error: ' + a.join(' ')); origErr.apply(window.console, a); };

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }
const $ = s => window.document.querySelector(s);
const $$ = s => Array.from(window.document.querySelectorAll(s));
const view = () => $('#view');
function go(hash) { window.location.hash = hash; }
function text() { return view().textContent.replace(/\s+/g, ' ').trim(); }
function assert(cond, msg) { if (!cond) { errors.push('ASSERT FAIL: ' + msg); console.log('  ✗ ' + msg); } else console.log('  ✓ ' + msg); }

(async () => {
  await wait(120);
  console.log('\n[1] 首页');
  assert($$('.nav a').length === 6, '顶部导航 6 项，实际 ' + $$('.nav a').length);
  assert($$('.tabbar a').length === 5, '移动端底栏 5 项');
  assert(/今天也要进步一点点/.test(text()), '首页 hero 渲染');
  assert(/功能入口/.test(text()), '首页功能入口渲染');
  assert($$('.quick').length === 6, '6 个功能入口卡片，实际 ' + $$('.quick').length);

  console.log('\n[2] 背单词设置页');
  go('#/vocab'); await wait(60);
  assert(/选择词库/.test(text()), '词库选择渲染');
  assert(/CET-4 核心词 140/.test(text()), 'CET-4 词数 140 → ' + (text().match(/CET-4 核心词 \d+/) || [''])[0]);
  assert(/CET-6 核心词 136/.test(text()), 'CET-6 词数 136 → ' + (text().match(/CET-6 核心词 \d+/) || [''])[0]);
  // 切换级别
  $$('#seg-level button')[1].dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(80);
  assert(window.S().settings.level === 6, '切换到 CET-6 已保存');
  $$('#seg-level button')[0].dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(80);
  assert(window.S().settings.level === 4, '切回 CET-4');

  console.log('\n[3] 卡片记忆 + 打分');
  go('#/vocab/cards'); await wait(80);
  const firstWord = $('.flash-word').textContent.trim();
  assert(!!firstWord, '卡片显示单词: ' + firstWord);
  $('#flash').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(30);
  assert($('#flash').classList.contains('flip'), '点击翻面');
  assert(!$('#grades').classList.contains('hide'), '打分按钮显示');
  assert(/下次复习/.test($('.flash-back').textContent), '背面显示释义与复习信息');
  $$('#grades .grade')[2].dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(40);
  const st = window.S().ws[firstWord];
  assert(st && st.reps === 1 && st.iv === 1, '「认识」打分后 reps=1 iv=1，实际 ' + JSON.stringify(st && { r: st.reps, iv: st.iv }));
  // 再翻一张并打「不认识」
  const w2 = $('.flash-word').textContent.trim();
  $('#flash').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(20);
  $$('#grades .grade')[0].dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(40);
  assert(window.S().ws[w2].lapses === 1, '「不认识」记为 lapse');
  assert(window.S().days[window.today()].nw === 2, '今日新学计数 = 2，实际 ' + window.S().days[window.today()].nw);
  assert(window.S().streak.n === 1, '连续打卡 = 1');

  console.log('\n[4] 单词测验');
  go('#/vocab/quiz'); await wait(120);
  assert(/正确 0/.test(text()), '测验起始渲染');
  const optCount = $$('#q-body .opt').length;
  const hasSpell = !!$('#spell');
  assert(optCount === 4 || hasSpell, '题型渲染正常（选择题 ' + optCount + ' 项 / 拼写题 ' + hasSpell + '）');
  if (optCount === 4) {
    // 故意选第一个，验证反馈出现
    $$('#q-body .opt')[0].dispatchEvent(new window.Event('click', { bubbles: true }));
    await wait(40);
    assert($('#fb .feedback'), '作答后出现反馈');
    assert($$('#q-body .opt').every(b => b.disabled), '选项已锁定');
    assert($('#next'), '出现下一题按钮');
  }

  console.log('\n[5] 词表浏览');
  go('#/vocab/list'); await wait(80);
  const rows = $$('#tb tr').length;
  assert(rows === 60, '首屏 60 行，实际 ' + rows);
  assert(/已熟练|学习中|未学|待复习/.test(text()), '状态标签渲染');
  $('#kw').value = 'aban';
  $('#kw').dispatchEvent(new window.Event('input', { bubbles: true }));
  await wait(260);
  assert($$('#tb tr').length === 1 && /abandon/.test($('#tb').textContent), '搜索 abandon 命中 1 行，实际 ' + $$('#tb tr').length);

  console.log('\n[6] 真题列表');
  go('#/exam'); await wait(80);
  assert($$('.paper').length === 6, 'CET-4 默认 6 套题，实际 ' + $$('.paper').length);
  $$('#f-lv button')[2].dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(40);
  assert($$('.paper').length === 11, '全部 = 11 套题，实际 ' + $$('.paper').length);
  $$('#f-tp .chip')[2].dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(40);
  assert($$('.paper').length === 2, '选词填空筛选 = 2 套，实际 ' + $$('.paper').length);

  console.log('\n[7] 仔细阅读作答 + 交卷');
  go('#/exam/run/c4-read-01'); await wait(120);
  assert($$('.q-card').length === 5, '5 道题渲染，实际 ' + $$('.q-card').length);
  assert(/beehives have quietly appeared/.test($('.exam-passage').textContent), '文章渲染');
  assert($('#timer span').textContent === '9:00', '计时器起始 9:00，实际 ' + $('#timer span').textContent);
  // 全部选正确答案
  const ex = window.examById('c4-read-01');
  ex.questions.forEach((q, i) => {
    $$('.q-card')[i].querySelectorAll('.q-opt')[q.answer].dispatchEvent(new window.Event('click', { bubbles: true }));
  });
  await wait(40);
  assert($$('.q-opt.on').length === 5, '5 题均已选中');
  $('#sheet-btn').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(30);
  assert($$('.sheet-btn.done').length === 5, '答题卡显示 5 题已答');
  $('#submit').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(120);
  assert(window.location.hash === '#/exam/result/c4-read-01', '交卷跳转结果页，实际 ' + window.location.hash);
  assert(/100/.test($('.score-big').textContent), '满分 100%，实际 ' + $('.score-big').textContent);
  assert(/折合分（满分 71）/.test(text()), '折合分满分 71（5 题 × 2% × 710）→ ' + (text().match(/折合分（满分 [\d.]+）/) || [''])[0]);
  assert($$('.q-explain').length === 5, '5 条解析渲染');
  assert(window.S().exams['c4-read-01'].best === 100, '最佳成绩记录 100');

  console.log('\n[8] 错题本（做错一题）');
  go('#/exam/run/c4-read-02'); await wait(120);
  const ex2 = window.examById('c4-read-02');
  ex2.questions.forEach((q, i) => {
    const wrong = (q.answer + 1) % 4;
    $$('.q-card')[i].querySelectorAll('.q-opt')[wrong].dispatchEvent(new window.Event('click', { bubbles: true }));
  });
  await wait(30);
  $('#submit').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(120);
  assert(Object.keys(window.S().wrongQ).length === 5, '5 条错题入错题本，实际 ' + Object.keys(window.S().wrongQ).length);
  go('#/wrong'); await wait(80);
  assert(/重做整套/.test(text()), '错题本渲染重做入口');
  assert($$('[data-reveal]').length === 5, '5 条错题共 5 个查看按钮，实际 ' + $$('[data-reveal]').length);
  $$('[data-reveal]')[0].dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(30);
  assert(!$$('[data-ans]')[0].classList.contains('hide'), '答案解析可展开');
  $$('#tab button')[1].dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(30);
  assert(/错词本是空的|错词强化训练/.test(text()), '错词页签可切换');

  console.log('\n[9] 选词填空');
  go('#/exam/run/c4-cloze-01'); await wait(120);
  assert($$('.bank-item').length === 15, '15 个选项词，实际 ' + $$('.bank-item').length);
  assert($$('.blank-sel').length === 10, '10 个空，实际 ' + $$('.blank-sel').length);
  assert($$('.q-card').length === 10, '右侧 10 张「第 n 空」卡片，实际 ' + $$('.q-card').length);
  assert(/未作答/.test($$('.q-card')[0].textContent), '未作答状态显示');
  const sel = $$('.blank-sel')[0];
  sel.value = '11';
  sel.dispatchEvent(new window.Event('change', { bubbles: true }));
  await wait(60);
  assert(window.S().drafts['c4-cloze-01'], '草稿已保存');
  assert($$('.bank-item.used').length === 1, '已用选项标记为 used');
  // 全部按正确答案填写并交卷
  const exc = window.examById('c4-cloze-01');
  $$('.blank-sel').forEach(s => {
    const q = exc.questions.find(x => x.id === s.dataset.blank);
    s.value = String(q.answer);
    s.dispatchEvent(new window.Event('change', { bubbles: true }));
  });
  await wait(80);
  $('#submit').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(120);
  assert(window.location.hash === '#/exam/result/c4-cloze-01', '选词填空交卷成功 → ' + window.location.hash);
  assert($('.score-big').textContent.indexOf('100') === 0, '选词填空满分，实际 ' + $('.score-big').textContent);
  assert(/repair/i.test(text()), '回顾中显示填入的词');
  assert(/正确答案：L\. repair/.test(text()), '错题精讲显示正确答案 → ' + (text().match(/正确答案：[^ ]+ [^ ]+/) || [''])[0]);
  assert(/折合分（满分 35\.5）/.test(text()), '选词填空满分 35.5（10 × 0.5% × 710）→ ' + (text().match(/折合分（满分 [\d.]+）/) || [''])[0]);

  console.log('\n[10] 长篇阅读匹配');
  go('#/exam/run/c4-match-01'); await wait(120);
  assert($$('.para-tag').length === 5, 'A–E 五个段落，实际 ' + $$('.para-tag').length);
  assert($$('.q-card').length === 5, '5 个陈述题');
  $$('.q-card')[0].querySelectorAll('.q-opt')[0].dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(30);
  assert(window.S().drafts['c4-match-01'].ans.s1 === 'A', '匹配题答案为字母 A');

  console.log('\n[11] 翻译自评');
  go('#/exam/run/c4-trans-01'); await wait(120);
  assert(/共享单车/.test(text()), '翻译题干渲染');
  const ta = $('#ans-text');
  ta.value = 'In recent years, shared bicycles have become popular in Chinese cities.';
  ta.dispatchEvent(new window.Event('input', { bubbles: true }));
  await wait(60);
  assert(window.S().drafts['c4-trans-01'].text.length > 20, '译文草稿已保存');
  $('#btn-example').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(40);
  assert(/参考译文/.test($('#modal-root').textContent), '参考译文弹窗');
  $('#modal-root [data-ok]').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(40);
  $('#btn-self').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(40);
  const items = $$('#modal-root .check-item');
  assert(items.length === 6, '6 个翻译评分点，实际 ' + items.length);
  items[0].dispatchEvent(new window.Event('click', { bubbles: true }));
  items[1].dispatchEvent(new window.Event('click', { bubbles: true }));
  $('#modal-root [data-ok]').dispatchEvent(new window.Event('click', { bubbles: true }));
  await wait(150);
  assert(window.location.hash === '#/exam/result/c4-trans-01', '翻译自评交卷 → ' + window.location.hash);
  assert($('.score-big').textContent.indexOf('33') === 0, '2/6 评分点 = 33%，实际 ' + $('.score-big').textContent);
  assert(/评分点核对（2 \/ 6）/.test(text()), '评分点核对渲染');

  console.log('\n[12] 写作字数统计');
  go('#/exam/run/c6-write-01'); await wait(120);
  const ta2 = $('#ans-text');
  ta2.value = 'one two three four five six seven eight nine ten';
  ta2.dispatchEvent(new window.Event('input', { bubbles: true }));
  await wait(60);
  assert($('#wc').textContent.indexOf('字数 10') === 0, '字数统计 = 10，实际 ' + $('#wc').textContent);
  assert($('#wc').className.indexOf('tag-warn') > 0, '未达字数要求显示警告色');

  console.log('\n[13] 统计页');
  go('#/stats'); await wait(100);
  assert($$('.heat .heat-cell').length === 84, '热力图 84 格（12 周），实际 ' + $$('.heat .heat-cell').length);
  assert(/连续打卡/.test(text()), '统计概览渲染');
  assert(/各题型正确率/.test(text()), '题型正确率模块渲染');
  assert($$('.hist-item').length >= 3, '最近练习记录 ≥ 3，实际 ' + $$('.hist-item').length);

  console.log('\n[14] 设置页');
  go('#/settings'); await wait(100);
  assert(/发音与界面/.test(text()), '设置页渲染');
  assert($('#s-level').value === '4', '备考级别同步 = 4');
  $('#s-theme').value = 'dark';
  $('#s-theme').dispatchEvent(new window.Event('change', { bubbles: true }));
  await wait(120);
  assert(window.document.documentElement.getAttribute('data-theme') === 'dark', '深色模式生效');
  go('#/settings'); await wait(100);
  $('#s-theme').value = 'light';
  $('#s-theme').dispatchEvent(new window.Event('change', { bubbles: true }));
  await wait(120);
  assert(window.document.documentElement.getAttribute('data-theme') === 'light', '切回浅色');

  console.log('\n[15] 数据持久化');
  const raw = window.localStorage.getItem('cet_study_v1');
  assert(!!raw && raw.length > 500, 'localStorage 已写入 ' + (raw ? raw.length : 0) + ' 字节');
  const parsed = JSON.parse(raw);
  assert(Object.keys(parsed.ws).length >= 2, '单词记忆数据已持久化');
  assert(parsed.exams['c4-read-01'].tries.length === 1, '真题记录已持久化');

  console.log('\n[16] 404 与 XSS 转义');
  go('#/nope'); await wait(60);
  assert(/页面不存在/.test(text()), '未知路由显示 404');
  const evil = window.esc('<img src=x onerror=alert(1)>');
  assert(evil.indexOf('<img') === -1, 'esc() 正确转义 HTML');

  await wait(200);
  console.log('\n================ 结果 ================');
  if (errors.length) {
    console.log('发现 ' + errors.length + ' 个问题：');
    errors.forEach(e => console.log(' - ' + e));
    process.exit(1);
  } else {
    console.log('全部通过，无 JS 报错。');
    process.exit(0);
  }
})().catch(e => { console.error('TEST CRASH', e); process.exit(1); });
