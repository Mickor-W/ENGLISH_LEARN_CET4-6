/* 生成用于「对话内预览」的精简单文件版本：压缩代码 + 可选裁剪数据，控制在 128KiB 以内 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { minify } = require('terser');
const CleanCSS = require('clean-css');

const SRC = path.join(__dirname, 'src');
const JS_ORDER = ['data-words.js', 'data-exams.js', 'app.js', 'vocab.js', 'exam.js', 'stats.js'];
const LIMIT = 131072;

/* 预览裁剪配置：null 表示不裁剪 */
const CFG = process.env.FULL ? { words: null, exams: null } : {
  words: { 4: 80, 6: 60 },
  exams: ['c4-read-01', 'c4-cloze-01', 'c4-match-01', 'c4-trans-01', 'c6-write-01']
};

function load(srcFile) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(SRC, srcFile), 'utf8'), sandbox);
  return sandbox.window;
}

function subset() {
  let js = '';
  const w = load('data-words.js');
  let words = w.CET_WORDS;
  if (CFG.words) {
    const budget = { 4: Infinity, 6: Infinity, ...CFG.words };
    const seen = { 4: 0, 6: 0 };
    words = words.filter(r => (seen[r[3]]++ < budget[r[3]]));
  }
  js += 'window.CET_WORDS=' + JSON.stringify(words) + ';\n';

  const e = load('data-exams.js');
  let exams = e.CET_EXAMS;
  if (CFG.exams) exams = exams.filter(x => CFG.exams.includes(x.id));
  js += 'window.CET_EXAMS=' + JSON.stringify(exams) + ';\n';
  return { js, nWords: words.length, nExams: exams.length };
}

(async () => {
  const data = subset();
  const code = JS_ORDER.slice(2).map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n');
  const raw = data.js + code;
  const out = await minify(raw, { compress: { passes: 3 }, mangle: { toplevel: true } });
  if (out.error) throw out.error;

  const css = new CleanCSS({ level: 1 }).minify(fs.readFileSync(path.join(SRC, 'style.css'), 'utf8')).styles;
  let html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  html = html.replace('<!--STYLES-->', () => '<style>' + css + '</style>');
  html = html.replace('<!--SCRIPTS-->', () => '<script>' + out.code + '</script>');
  html = html.replace('<title>CET 学习台 · 四六级背单词与真题演练</title>',
    '<title>CET 学习台（预览版）</title>');

  const dest = path.join(__dirname, 'preview.html');
  fs.writeFileSync(dest, html);
  const chars = html.length;
  console.log(`preview: ${dest}`);
  console.log(`  词 ${data.nWords} · 题 ${data.nExams} · ${Buffer.byteLength(html)} bytes · ${chars} chars · 限额 ${LIMIT} · ${chars <= LIMIT ? 'OK' : '超限 ' + (chars - LIMIT)}`);
})();
