# 智能体的行为 · Agent Action

一本书的完整初稿。**硅碳共生时代，一个自由市场捍卫者对 agentic 经济的回应**——以奥地利学派（门格尔、米塞斯、哈耶克……）百年的洞见，回答一个新问题：当 AI 让"集中"第一次显得可行，自由市场的道理还成立吗？

写法上对标《The Bitcoin Standard》：**任何人都能读懂，且不丢失说服力与深度**。故事在前，理论在后；一把尺子贯穿全书（自下而上的秩序 vs 自上而下的控制）。

**结构**：导言 + 四幕 17 章 + 尾声（共 19 篇）。每章配一个扣题的小动画，全程支持「听书」（浏览器语音合成），核心概念鼠标 hover 出小卡片。纯静态、零依赖、零构建。

## 本地预览

双击 **`launch.bat`**（需已装 Python），它会起本地服务器并打开 `http://localhost:8778/`。

或手动：

```bash
python -m http.server 8778
# 浏览器打开 http://localhost:8778/
```

> ⚠️ **请勿直接双击 `index.html`。** 每章内容是用 `fetch` 按需加载的 markdown，`file://` 下会被浏览器拦截，需要一个本地服务器。部署到 GitHub Pages（https）后自动满足。

## 目录结构

```
agent-action/
├─ index.html              外壳（引样式与 app.js，含页脚）
├─ styles.css              设计系统（衬线正文 · 暖纸色 · 深浅主题）
├─ app.js                  渲染器：目录 / 阅读页 / Markdown / 上下章 / 进度 / 主题
├─ launch.bat              本地启动
├─ visuals.js              每章一个主题动画（SVG，按章节 id 取用）
├─ glossary.js             概念小卡片词库（hover 出解释）
└─ content/
   ├─ manifest.js          全书地图（分幕、章节 → md 文件）—— 目录只读这个
   └─ 00-introduction.md … 18-dignity.md   每章一个 markdown（共 19 篇）
```

**设计原则：内容与代码分离。** 正文（markdown）才是主体；`app.js` 只是渲染器。加章不用动核心代码。

## 加一章（两步）

1. 在 `content/` 新建 `NN-slug.md`，第一行用 `# 第 N 章 · 标题` 开头，正文用 Markdown 写。
2. 在 `content/manifest.js` 对应幕的 `chapters[]` 里，把那一章的 `status: 'planned'` 去掉，并补上 `file: 'content/NN-slug.md'`。

刷新即生效。改了 `.md` 后，把 `app.js` 顶部的 `const V` 加一即可刷新缓存。

### 正文支持的 Markdown
`# / ## / ###` 标题 · `**加粗**`（正文里会高亮）· `*斜体*` · `` `代码` `` · `[文字](链接)` · `- 列表` · `1. 有序列表` · `> 引用` · `---` 分隔线 · 空行分段。

## 部署到 GitHub Pages

1. 把本目录推到一个 GitHub 仓库。
2. 仓库 **Settings → Pages → Build from a branch**，选 `main` 分支、根目录 `/`。
3. 几十秒后即可通过 `https://<用户名>.github.io/<仓库名>/` 访问，所有 markdown 自动按需加载。
