/* 构建脚本：把 src/ 下的 HTML / CSS / JS 内联成单文件 index.html（仓库根目录）
 * 根目录的 index.html 可直接被 GitHub Pages / Netlify / Vercel 当作站点首页。
 * 用法：node build.js
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'src');
const OUT = path.join(__dirname, 'index.html');

const JS_ORDER = ['data-words.js', 'data-exams.js', 'app.js', 'vocab.js', 'exam.js', 'stats.js'];

let html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(SRC, 'style.css'), 'utf8');
const js = JS_ORDER.map(f => {
  const code = fs.readFileSync(path.join(SRC, f), 'utf8');
  return '/* ==== ' + f + ' ==== */\n' + code;
}).join('\n');

html = html.replace('<!--STYLES-->', () => '<style>\n' + css + '\n</style>');
html = html.replace('<!--SCRIPTS-->', () => '<script>\n' + js + '\n</script>');

fs.writeFileSync(OUT, html, 'utf8');

const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log('built: ' + OUT + '  (' + kb + ' KB)');
console.log('css: ' + (css.length / 1024).toFixed(1) + ' KB, js: ' + (js.length / 1024).toFixed(1) + ' KB');
