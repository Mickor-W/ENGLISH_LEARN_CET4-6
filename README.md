# CET 学习站 · 四六级背单词 + 真题演练

面向大学生的大学英语四 / 六级（CET-4 / CET-6）备考网站。**纯前端、单文件、零依赖、无需后端**：
一个 `index.html` 就是整个站点，双击即可离线使用，上传到任意静态托管即得到可分享链接。
电脑端与手机端均已适配（桌面双栏 / 移动底部导航），学习进度保存在使用者自己的浏览器里，互不干扰。

> **在线体验（已部署）：https://mickor-w.github.io/ENGLISH_LEARN_CET4-6/** —— 电脑 / 手机点开即用。

---

## 功能一览

### 背单词
- 内置词库 **276 词**（CET-4 核心 140 / CET-6 核心 136），含音标、词性释义、例句与例句译文
- **间隔重复（SRS）**：按「不认识 / 模糊 / 认识」三档打分，自动计算下次复习时间，越熟的词出现越少
- **翻卡记忆**：3D 翻面卡片，正面单词 + 音标，背面释义 + 例句 + 复习信息；支持键盘 `空格` 翻面、`1/2/3` 打分
- **四种测验题型**：英选中、中选英、听音辨词、字母拼写，混合出题并即时反馈
- **词表浏览**：按级别 / 状态筛选、搜索、收藏生词、逐词朗读；生词本可单独开练
- 浏览器原生语音朗读（英音 / 美音、语速可调），无需任何音频文件

### 刷真题
- **11 套原创仿真题**，覆盖四六级全部五种题型：
  仔细阅读、选词填空（15 选 10）、长篇阅读匹配、段落翻译、短文写作
- **限时作答**：倒计时、到点自动交卷；答题卡、标记待检查、跳转定位
- **草稿自动保存**：中途退出 / 刷新不丢答案
- **交卷后逐题精讲**：原文回顾、对错标注、每题解析；翻译 / 写作提供范文对照 + 评分点自评 + 作文字数统计
- **按官方权重折算 710 分制**：仔细阅读 2%/题、长篇匹配 1%/题、选词填空 0.5%/题、翻译与写作各 15%
- 做错的题自动进入**错题本**，重做答对后自动移出；错词同样进入错词本，可专项强化

### 统计与设置
- 连续打卡、12 周学习热力图、掌握率环图、各题型正确率、最近练习记录
- 深色 / 浅色主题、每日新词量、测验题量、发音口音与语速
- 数据**导出 / 导入 / 重置**（JSON 备份），支持导入自定义词库与真题

---

## 截图

| 桌面端首页 | 手机端首页 |
| --- | --- |
| ![桌面首页](docs/desktop-home.png) | ![手机首页](docs/mobile-home.png) |

| 桌面端真题作答 | 手机端真题列表 |
| --- | --- |
| ![桌面真题](docs/desktop-exam-reading.png) | ![手机真题](docs/mobile-exam-list.png) |

---

## 快速开始

**方式一（最简单）**：下载本仓库，双击根目录的 `index.html`，浏览器直接打开即可使用。

**方式二（本地服务器）**：

```bash
python3 -m http.server 8000
# 或 npx serve .
```

然后访问 `http://localhost:8000`。

无需安装任何依赖、无需构建——根目录的 `index.html` 已是构建产物。

---

## 部署到 GitHub Pages（拿到公开链接）

本仓库已把构建产物放在**根目录 `index.html`**，因此 GitHub Pages 零配置可用：

1. 新建仓库（例如 `cet-study`），把本仓库全部文件推送上去：
   ```bash
   git init
   git add .
   git commit -m "CET 学习站：四六级背单词 + 真题演练"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/cet-study.git
   git push -u origin main
   ```
2. 打开仓库 **Settings → Pages**。
3. *Build and deployment* 下：Source 选 **Deploy from a branch**；Branch 选 **main**、目录选 **/ (root)**，保存。
4. 等 1–2 分钟，页面顶部出现链接（本仓库已开启）：`https://mickor-w.github.io/ENGLISH_LEARN_CET4-6/`。
   把这个链接发给同学，电脑 / 手机点开即用。

> 每次修改 `src/` 后运行 `node build.js` 重新生成根目录 `index.html`，再提交推送即可更新线上站点。

### 其他托管（同样只需静态文件）

| 平台 | 操作 |
| --- | --- |
| Netlify Drop | 打开 `app.netlify.com/drop`，把含 `index.html` 的文件夹拖进去，立即得到链接 |
| Vercel | `vercel.com/new` 导入仓库，Framework 选 *Other*，直接部署 |
| Cloudflare Pages | 连接仓库，构建命令留空、输出目录填 `/` |
| Gitee Pages | 国内访问更快：仓库 → 服务 → Gitee Pages，分支选 `main` |

---

## 目录结构

```
.
├── index.html          # 构建产物 = 整个网站（单文件，可直接托管 / 双击打开）
├── src/                # 源码（开发时改这里）
│   ├── index.html      #   页面外壳
│   ├── style.css       #   设计系统：配色 / 组件 / 响应式 / 深色模式
│   ├── app.js          #   路由、状态存储、SRS 算法、首页、通用组件
│   ├── vocab.js        #   背单词：翻卡 / 测验 / 词表
│   ├── exam.js         #   真题：作答 / 计时 / 交卷 / 精讲
│   ├── stats.js        #   错题本 / 统计 / 设置
│   ├── data-words.js   #   词库数据
│   └── data-exams.js   #   题库数据
├── build.js            # 把 src/ 内联打包成根目录 index.html
├── build-preview.js    # 生成压缩精简版（用于体积受限的内嵌预览）
├── test.js             # jsdom 冒烟测试：全路由 + 交互 + 持久化 + XSS
├── qa.js               # 真实浏览器验收：Chromium 桌面/手机双视口截图与溢出检查
├── docs/               # README 截图
└── package.json
```

## 二次开发

```bash
npm install        # 仅开发/测试需要（jsdom、puppeteer-core、terser、clean-css）
npm run build      # 重新打包 index.html
npm test           # 打包 + jsdom 冒烟测试（16 组断言）
node qa.js         # 真实浏览器验收（需本机有 chromium / google-chrome），截图输出到 qa/
```

### 自定义词库

「设置 → 导入词库」支持两种格式：

- **CSV / 每行一词**：`单词,音标,词性+释义,级别(4或6),例句,例句译文`
- **JSON 数组**：`[["abandon","/əˈbændən/","v. 放弃；抛弃",4,"They had to abandon the car.","他们不得不丢下车。"], ...]`

### 自定义真题

「设置 → 导入真题」接受 JSON 数组，字段与 `src/data-exams.js` 一致：

```jsonc
{
  "id": "my-read-01", "level": 4, "type": "reading",   // reading | cloze | matching | translation | writing
  "title": "…", "tag": "仔细阅读 · Section C",
  "minutes": 9, "weight": 2,                           // weight = 每题占 710 分制的百分比
  "passage": "第一段…\n\n第二段…",
  "questions": [
    { "id": "q1", "stem": "46. …", "options": ["A) …","B) …","C) …","D) …"], "answer": 1, "explain": "…" }
  ]
}
```

选词填空用 `bank` + 文中 `_1_`…`_10_` 占位；长篇匹配用 `paragraphs`（A–E）+ 字母答案；
翻译用 `points` / `reference`，写作用 `checklist` / `sample` / `words`（字数区间）。

---

## 数据与隐私

- 所有学习数据仅存于使用者浏览器的 `localStorage`（键 `cet_study_v1`），**不上传任何服务器**
- 「设置」中可一键导出 JSON 备份、导入恢复、或清空重置
- 站点不发起任何网络请求：字体用系统字体、图标为内联 SVG、发音用浏览器 TTS

## 题库版权说明

内置 11 套题为**按四六级命题风格原创编写**的仿真题（含逐题解析），**不含官方历年真题原文**——
官方真题受版权保护，不宜直接公开分发。如你拥有合法授权的真题内容，可通过「设置 → 导入真题」自行加入。

## 后续计划

- [ ] 扩充词库至完整四六级大纲词汇、增加更多仿真题套数
- [ ] 听力题型（音频导入）
- [ ] PWA 离线安装与桌面图标
- [ ] 可选的账号云同步（当前为纯本地存储）

欢迎提 Issue / PR。
