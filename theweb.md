```
my-site/                          ← 仓库根目录（也是 Obsidian vault）
│
├── .github/
│   └── workflows/
│       └── deploy.yml            ← 自动部署：push 后构建并发布到 Pages
│
├── docs/                         ← VitePress 的根目录，所有内容都在这里
│   │
│   ├── .vitepress/
│   │   ├── config.mts            ← 站点配置：标题、导航、侧边栏、base
│   │   ├── cache/                ← 构建缓存，自动生成，已 gitignore
│   │   ├── dist/                 ← 构建产物，自动生成，已 gitignore
│   │   └── theme/                ← 主题扩展（后期加自定义组件才需要）
│   │       ├── index.ts
│   │       └── components/
│   │           └── RepoCards.vue ← 项目卡片组件（后期）
│   │
│   ├── public/                   ← 静态资源，原样复制到站点根
│   │   ├── avatar.jpg            ← 头像
│   │   └── favicon.ico
│   │
│   ├── index.md                  ← 首页（layout: home）
│   ├── about.md                  ← 自我介绍
│   │
│   ├── notes/                    ← 笔记区
│   │   ├── index.md              ← 笔记总入口（必须有）
│   │   ├── java/
│   │   │   ├── index.md          ← 分区首页（必须有）
│   │   │   └── spring-boot-start.md
│   │   ├── embedded/
│   │   │   ├── index.md
│   │   │   ├── k230-yolov8.md
│   │   │   └── images/           ← 这篇笔记的配图
│   │   │       └── model-output.png
│   │   └── 408/
│   │       ├── index.md
│   │       └── os-deadlock.md
│   │
│   ├── projects/                 ← 开源项目页
│   │   ├── index.md              ← 项目总览
│   │   └── 智莓采星.md            ← 单个项目的详细页（可选）
│   │
│   └── data/
│       └── repos.json            ← 脚本生成的仓库数据（后期）
│
├── scripts/
│   └── fetch-repos.mjs           ← 拉 GitHub API 的脚本（后期）
│
├── .obsidian/                    ← Obsidian 配置，已 gitignore
├── node_modules/                 ← 已 gitignore
├── .gitignore
├── package.json                  ← 依赖 + docs:dev / docs:build / docs:preview
├── package-lock.json             ← 必须提交
├── index.html                    ← 你现有的旧文件，不参与发布，留着或删掉都行
├── README.md                     ← 仓库说明
└── README.EN.md
```