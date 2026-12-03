/* 真实浏览器验收：Chromium 无头模式，桌面 + 手机双视口，逐路由截图并检查溢出/报错/交互
 * 用法：node qa.js   （需要本机已安装 chromium / google-chrome）
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const puppeteer = require('puppeteer-core');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'qa');
const FILE = path.join(ROOT, 'index.html');
const LIVE = process.env.QA_URL || '';   /* 设置后验收线上地址而非本地产物 */
const CHROME = ['/usr/bin/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium-browser'].find(p => fs.existsSync(p));

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1 },
  { name: 'mobile', width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
];

const ROUTES = [
  ['home', '#/'],
  ['vocab-setup', '#/vocab'],
  ['vocab-cards', '#/vocab/cards'],
  ['vocab-quiz', '#/vocab/quiz'],
  ['vocab-list', '#/vocab/list'],
  ['exam-list', '#/exam'],
  ['exam-reading', '#/exam/run/c4-read-01'],
  ['exam-cloze', '#/exam/run/c4-cloze-01'],
  ['exam-matching', '#/exam/run/c4-match-01'],
  ['exam-translation', '#/exam/run/c4-trans-01'],
  ['exam-writing', '#/exam/run/c6-write-01'],
  ['wrong', '#/wrong'],
  ['stats', '#/stats'],
  ['settings', '#/settings']
];

const problems = [];
const note = m => { problems.push(m); console.log('  ✗ ' + m); };
const ok = m => console.log('  ✓ ' + m);

function serve() {
  const html = fs.readFileSync(FILE);
  return new Promise(res => {
    const srv = http.createServer((req, rq) => {
      rq.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      rq.end(html);
    });
    srv.listen(0, '127.0.0.1', () => res({ srv, url: 'http://127.0.0.1:' + srv.address().port + '/' }));
  });
}

async function audit(page, label) {
  const r = await page.evaluate(() => {
    const vw = window.innerWidth, vh = window.innerHeight;
    const de = document.documentElement;
    const wide = [];
    document.querySelectorAll('#view *, .topbar *, .tabbar *').forEach(el => {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') return;
      const b = el.getBoundingClientRect();
      if (b.width === 0 || b.height === 0) return;
      /* 位于横向滚动容器内的元素属于可滚动内容，不算溢出 */
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        const ox = getComputedStyle(a).overflowX;
        if (ox === 'auto' || ox === 'scroll' || ox === 'hidden') return;
      }
      if (b.right > vw + 2 || b.left < -2) {
        wide.push((el.id ? '#' + el.id : el.tagName.toLowerCase() + '.' + (el.className || '').toString().split(' ')[0]) +
          ' [' + Math.round(b.left) + '→' + Math.round(b.right) + ']');
      }
    });
    const small = [];
    if (vw < 600) {
      document.querySelectorAll('#view button, #view a.btn, .tabbar a').forEach(el => {
        const b = el.getBoundingClientRect();
        if (b.height > 0 && b.height < 32) small.push(el.textContent.trim().slice(0, 12) + ' h=' + Math.round(b.height));
      });
    }
    const tab = document.querySelector('.tabbar');
    const nav = document.querySelector('.nav');
    return {
      hOverflow: de.scrollWidth > vw + 1,
      scrollW: de.scrollWidth, vw, vh,
      wide: wide.slice(0, 6),
      small: small.slice(0, 6),
      tabbarVisible: !!tab && getComputedStyle(tab).display !== 'none',
      tabbarBottom: tab ? Math.round(tab.getBoundingClientRect().bottom) : null,
      navVisible: !!nav && getComputedStyle(nav).display !== 'none',
      bodyFont: getComputedStyle(document.body).fontSize
    };
  });
  if (r.hOverflow) note(`${label} 横向溢出 scrollWidth=${r.scrollW} > ${r.vw}`);
  if (r.wide.length) note(`${label} 元素超出视口: ${r.wide.join(', ')}`);
  if (r.small.length) note(`${label} 移动端点击目标过小: ${r.small.join(', ')}`);
  const isMobile = r.vw < 600;
  if (isMobile && !r.tabbarVisible) note(`${label} 移动端底部导航未显示`);
  if (isMobile && r.tabbarBottom !== null && Math.abs(r.tabbarBottom - r.vh) > 2) note(`${label} 底部导航未贴底 bottom=${r.tabbarBottom} vh=${r.vh}`);
  if (!isMobile && r.navVisible === false) note(`${label} 桌面端顶部导航被隐藏`);
  if (!r.hOverflow && !r.wide.length) ok(`${label} 布局无溢出（${r.vw}×${r.vh}）`);
  return r;
}

(async () => {
  if (!CHROME) { console.error('未找到 chromium'); process.exit(1); }
  fs.mkdirSync(OUT, { recursive: true });
  const local = LIVE ? null : await serve();
  const srv = local && local.srv;
  const url = LIVE || local.url;
  console.log('验收目标: ' + url);
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb']
  });

  for (const vp of VIEWPORTS) {
    console.log(`\n===== ${vp.name} ${vp.width}×${vp.height} =====`);
    const page = await browser.newPage();
    await page.setViewport(vp);
    const errs = [];
    page.on('pageerror', e => errs.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    page.on('requestfailed', rq => errs.push('requestfailed: ' + rq.url()));
    await page.goto(url, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 400));

    for (const [name, hash] of ROUTES) {
      await page.evaluate(h => { location.hash = h; }, hash);
      await new Promise(r => setTimeout(r, 320));
      const txt = await page.evaluate(() => document.querySelector('#view').textContent.trim().length);
      if (txt < 20) note(`${vp.name}/${name} 视图内容为空（${txt} 字符）`);
      await audit(page, `${vp.name}/${name}`);
      await page.screenshot({ path: path.join(OUT, `${vp.name}-${name}.png`) });
    }

    /* --- 交互回路 --- */
    console.log(`  -- ${vp.name} 交互 --`);
    await page.evaluate(() => { location.hash = '#/vocab/cards'; });
    await new Promise(r => setTimeout(r, 300));
    await page.click('#flash');
    await new Promise(r => setTimeout(r, 350));
    const flipped = await page.evaluate(() => document.querySelector('#flash').classList.contains('flip'));
    flipped ? ok('卡片翻面') : note('卡片未翻面');
    await page.screenshot({ path: path.join(OUT, `${vp.name}-cards-back.png`) });
    await page.evaluate(() => document.querySelectorAll('#grades .grade')[2].click());
    await new Promise(r => setTimeout(r, 350));
    const graded = await page.evaluate(() => Object.keys(window.S().ws).length > 0);
    graded ? ok('打分写入记忆数据') : note('打分未写入');

    await page.evaluate(() => { location.hash = '#/exam/run/c4-read-01'; });
    await new Promise(r => setTimeout(r, 350));
    await page.evaluate(() => {
      const ex = window.examById('c4-read-01');
      ex.questions.forEach((q, i) => document.querySelectorAll('.q-card')[i].querySelectorAll('.q-opt')[q.answer].click());
    });
    await new Promise(r => setTimeout(r, 200));
    await page.screenshot({ path: path.join(OUT, `${vp.name}-exam-answered.png`) });
    await page.click('#submit');
    await new Promise(r => setTimeout(r, 500));
    const scored = await page.evaluate(() => location.hash.startsWith('#/exam/result/') && !!document.querySelector('.score-big'));
    scored ? ok('交卷 → 成绩页') : note('交卷流程失败');
    await audit(page, `${vp.name}/exam-result`);
    await page.screenshot({ path: path.join(OUT, `${vp.name}-exam-result.png`), fullPage: vp.name === 'desktop' });

    /* 深色模式 */
    await page.evaluate(() => { location.hash = '#/settings'; });
    await new Promise(r => setTimeout(r, 300));
    await page.select('#s-theme', 'dark');
    await new Promise(r => setTimeout(r, 400));
    const dark = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    dark === 'dark' ? ok('深色模式生效') : note('深色模式未生效');
    await page.evaluate(() => { location.hash = '#/'; });
    await new Promise(r => setTimeout(r, 350));
    await page.screenshot({ path: path.join(OUT, `${vp.name}-home-dark.png`) });
    await page.evaluate(() => { location.hash = '#/settings'; });
    await new Promise(r => setTimeout(r, 250));
    await page.select('#s-theme', 'light');
    await new Promise(r => setTimeout(r, 250));

    /* 刷新后数据保留 */
    await page.reload({ waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 350));
    const persisted = await page.evaluate(() => Object.keys(window.S().ws).length > 0 && !!window.S().exams['c4-read-01']);
    persisted ? ok('刷新后学习数据保留') : note('刷新后数据丢失');

    /* file:// 直开（仅本地验收） */
    if (LIVE) { if (errs.length) errs.forEach(e => note(`${vp.name} ${e}`)); else ok(`${vp.name} 无 JS 报错 / 无失败请求`); await page.close(); continue; }
    const p2 = await browser.newPage();
    await p2.setViewport(vp);
    const ferr = [];
    p2.on('pageerror', e => ferr.push(e.message));
    await p2.goto('file://' + FILE, { waitUntil: 'load' });
    await new Promise(r => setTimeout(r, 400));
    const ftxt = await p2.evaluate(() => document.querySelector('#view').textContent.trim().length);
    (ftxt > 100 && !ferr.length) ? ok('file:// 双击直开正常') : note('file:// 直开异常: ' + ferr.join('|') + ' len=' + ftxt);
    await p2.close();

    if (errs.length) errs.forEach(e => note(`${vp.name} ${e}`)); else ok(`${vp.name} 无 JS 报错 / 无失败请求`);
    await page.close();
  }

  await browser.close();
  if (srv) srv.close();
  console.log('\n================ QA 结果 ================');
  console.log('截图目录: ' + OUT);
  if (problems.length) { console.log(`发现 ${problems.length} 个问题：`); problems.forEach(p => console.log(' - ' + p)); process.exit(1); }
  console.log('桌面 + 手机双视口全部通过。');
  process.exit(0);
})().catch(e => { console.error('QA CRASH', e); process.exit(1); });
