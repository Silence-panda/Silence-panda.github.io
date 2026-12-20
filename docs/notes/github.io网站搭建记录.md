---
title: github.io搭建记录
date: "2026-12-20"
cover: /work.png
category: 软件
description: 用 VitePress 从零搭建个人博客并部署到 GitHub Pages 的全过程记录，包括自定义三栏首页、content loader 自动聚合文章和踩过的坑。
tags: [VitePress, GitHub Pages, 前端]
---

# github.io 网站搭建记录

你好，这里是我的博客，欢迎来到我的博客。这篇文章记录一下这个站点是怎么从零搭起来的，用了哪些东西、踩了哪些坑，方便以后回看，也给同样想搭博客的同学一个参考。

## 技术选型

最后选的是 **VitePress**：用 Markdown 写内容、Vue 3 写主题，构建出来是纯静态页面，可以直接丢到 GitHub Pages 上，不用买服务器。仓库名是 `Silence-panda.github.io`，属于 GitHub Pages 的「用户站」，推上去之后访问 `https://silence-panda.github.io/` 就是首页。

## 项目结构

```
Silence-panda.github.io/
├─ docs/
│  ├─ .vitepress/
│  │  ├─ config.mts          # 站点配置
│  │  └─ theme/
│  │     ├─ index.ts         # 自定义主题入口
│  │     ├─ style.css        # 全站样式
│  │     ├─ posts.data.ts    # 首页文章数据
│  │     ├─ stats.data.ts    # 站点统计
│  │     └─ components/      # Home / SideLeft / SideRight / Postcard / Icons
│  ├─ notes/                 # 笔记栏目
│  ├─ projects/              # 项目栏目
│  ├─ Essays/                # 随笔栏目
│  ├─ recommends/            # 推荐栏目
│  ├─ public/                # 头像、封面等静态图
│  ├─ about.md
│  └─ index.md               # 首页
├─ .github/workflows/deploy.yml
└─ package.json
```

## 一、本地跑起来

安装依赖之后两条命令就够：

```bash
npm install
npm run docs:dev      # 本地开发，默认 http://localhost:5173/
npm run docs:build    # 构建到 docs/.vitepress/dist
```

刚开始卡住我的几个小问题：

- **`'vitepress' 不是内部或外部命令`**：依赖没装，先 `npm install`。
- **`Missing script: "docs: dev"`**：`npm run docs:dev` 中间不能有空格，冒号是脚本名的一部分。
- **`"vitepress" resolved to an ESM file ... cannot be loaded by require`**：`package.json` 里缺 `"type": "module"`。VitePress 是纯 ESM 的包，不声明的话 `.ts` 文件会按 CommonJS 去加载，加一行就好了。

## 二、自定义主题：继承默认主题 + 自己的组件

`.vitepress/theme/index.ts` 里继承默认主题，再用 `enhanceApp` 全局注册自己的组件、把统计结果 provide 出去：

```ts
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './style.css'
import Home from './components/Home.vue'
import { data as autoStats } from './stats.data.ts'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.provide('stats', autoStats)
  },
} satisfies Theme
```

首页 `docs/index.md` 设 `layout: page`，正文里只放一个 `<Home />`。`Home.vue` 是左中右三栏：左栏放导航、站点统计、社交按钮和标签；中栏是封面、筛选条和文章卡片；右栏放「图句」、About Me、常用链接和专题页。

图标没有用图标库，而是把所有 SVG 写成一组 `<symbol id="i-xxx">` 定义在 `Icons.vue` 里，其他地方用 `<use href="#i-home" />` 引用——定义一次，到处复用，颜色跟着 `currentColor` 走。

### 链接怎么写

站内跳转的 `href` 要写**浏览器地址栏里的路径**，不是文件路径：

| 文件 | href |
| --- | --- |
| `docs/index.md` | `/` |
| `docs/notes/index.md` | `/notes/` |
| `docs/about.md` | `/about` |

`/docs/notes/index.md` 这种写法不行：`docs/` 是 VitePress 的站点根目录，不出现在 URL 里，`.md` 后缀也会被编译掉。组件文件里更不能用 `../` 这种相对路径。外链加 `target="_blank"` 和 `rel="noopener noreferrer"`。

## 三、首页卡片数据：从各栏目的 index.md 汇总

我想在**每个栏目的 `index.md` frontmatter 里**集中写文章清单，而不是去扫每篇文章自己的 frontmatter，这样加文章、改封面、补简介只改一个地方。比如 `notes/index.md`：

```yaml
---
title: 笔记
posts:
  - title: github.io搭建记录
    url: /notes/github.io网站搭建记录.md
    date: "2026-12-20"
    cover: /work.png
    category: 软件
    description: 搭建 github.io 网站的学习笔记
---
```

然后 `posts.data.ts` 用 VitePress 的 `createContentLoader` 读所有栏目的 `index.md`：

```ts
import { createContentLoader } from 'vitepress'

export default createContentLoader('*/index.md', {
  transform(raw) {
    return raw
      .flatMap((p) =>
        (p.frontmatter.posts ?? []).filter(Boolean).map((item: any) => ({
          title: item.title ?? '无标题',
          url: item.url ?? '',
          date: String(item.date ?? ''),
          cover: item.cover ?? '',
          category: item.category ?? '',
          description: item.description ?? '',
          section: p.frontmatter.title ?? '',
          external: /^https?:\/\//.test(item.url ?? ''),
        }))
      )
      .sort((a, b) => +new Date(b.date || 0) - +new Date(a.date || 0))
  },
})
```

几个要点：

- 文件名必须是 `xxx.data.ts`，VitePress 识别这个后缀并把它编译成数据加载器，组件里 `import { data as posts } from '../posts.data.ts'` 取到的是加载结果。
- `url` 是 `http(s)://` 开头的自动标记为 `external`，首页卡片点击后新标签打开；站内文章正常走站内跳转。
- `Postcard.vue` 整张卡片是一个 `<a>`，悬停上浮、标题加下划线；没写 `cover` 的文章不渲染封面图区域。
- 首页用 `PAGE_SIZE = 5` 做分页，切换分类时页码回到第 1 页；筛选按钮的分类直接对应 `category` 字段。

## 四、站点统计

`stats.data.ts` 里统计四个数，在构建时算好，通过 `app.provide('stats', ...)` 给侧栏用：

- **文章**：各栏目 `index.md` 的 `posts` 里 `title` 的总数（站内文章 + 外链都算），和首页卡片同源。
- **分类**：栏目数（`*/index.md` 的数量）。
- **开源仓库**：请求 GitHub 接口 `https://api.github.com/users/Silence-panda` 的 `public_repos`。
- **运营天数**：当前时间减去站点仓库的 `created_at`（`/repos/...` 接口拿），组件里用 `Date.now()` 实时算。

请求 GitHub 的部分加了 5 秒超时和兜底值，网络挂了也不影响构建：

```ts
let repos = 3
let createdAt = '2026-12-10'
const signal = AbortSignal.timeout(5000)
try {
  const [userRes, repoRes] = await Promise.all([
    fetch('https://api.github.com/users/Silence-panda', { signal }),
    fetch('https://api.github.com/repos/Silence-panda/Silence-panda.github.io', { signal }),
  ])
  if (userRes.ok) repos = (await userRes.json()).public_repos ?? 0
  if (repoRes.ok) createdAt = (await repoRes.json()).created_at ?? createdAt
} catch {
  // 用兜底值
}
```

## 五、样式上的一些决定

- 主题走**黑白灰**：浅灰底、白卡片、黑色作为主题色，宋体（`--font-display`）用在标题、品牌名和统计数字上；唯一的彩色是左上角「墨」字印章的朱砂红。
- 左右侧栏用极淡的底色和圆角做成独立面板，文章卡片用极淡描边加轻投影，悬停时上浮、封面轻微放大；暗色模式只覆盖一组 CSS 变量，其余样式全部复用。
- 试过在底层加 canvas 粒子背景，后来觉得太花哨就删掉了，保留干净的页面。
- 全文 `prefers-reduced-motion` 下会关掉过渡动画。

## 六、部署到 GitHub Pages

`.github/workflows/deploy.yml` 用 GitHub 官方的 Pages Actions，push 到 `main` 就自动构建部署：

```yaml
- uses: actions/checkout@v4
- uses: actions/setup-node@v4
  with:
    node-version: 20
    cache: npm
- run: npm ci
- run: npm run docs:build
- uses: actions/upload-pages-artifact@v3
  with:
    path: docs/.vitepress/dist
- id: deployment
  uses: actions/deploy-pages@v4
```

仓库 Settings → Pages 里的 Source 选 **GitHub Actions**。推上去之后等一两分钟，Actions 里的 build 和 deploy 都变绿就生效了，浏览器强刷一下即可。

## 七、踩过的坑（重点）

1. **死链检查让 CI 失败**：GitHub Actions 里 build 报 `dead link(s) found`，原因是 `projects/笔记本计算机基本知识.md` 改名成了副本文件，`projects/index.md` 里的链接还指着旧文件名。VitePress 默认严格检查站内死链，改了文件名记得同步改链接（或者临时在 `config.mts` 里 `ignoreDeadLinks: true`，不推荐长期开）。
2. **YAML 冒号后面要有空格**：`cover:https://...` 会解析失败，必须写 `cover: https://...`。
3. **`cover:` 留空也是合法的**（表示没有封面图），但不要漏写冒号。
4. **图片放 `docs/public/`**，引用时用 `/xxx.png` 根路径，**不要**写 `/public/xxx.png`，也不要 `import`；文件名尽量用小写英文，避免中文 URL 编码和大小写问题。
5. **`git add .` 之后还要 `git commit` 再 `git push`**：只 `add` 就 `push` 会显示 `Everything up-to-date`，因为改动还停在暂存区没变成提交。
6. **`src` 被删/改名后 `posts.data.ts` 里可能出空条目**：`(frontmatter.posts ?? []).filter(Boolean)` 兜一下，避免读到 `null` 报错。
7. **commit 卡住大多是在 push**：VS Code 的「提交并同步」网络慢时会一直转，终端里分开跑 `git add` / `git commit` / `git push` 更容易看到卡在哪。

## 待办

- 补齐各栏目的真实文章和封面图；
- 给 `notes/index.md` 的列表加自动目录；
- 评论系统（还没想好接哪个）、RSS 和友链页。

以上就是这个博客从 0 到上线的全过程。站点还很简单，但每一部分都是自己一点点配出来的，之后有新改动再来更新。
