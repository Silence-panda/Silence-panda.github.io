import { createContentLoader } from 'vitepress'

// 栏目首页 index.md 的 url 以 / 或 /index.html 结尾，不算文章
const isIndex = (url: string) => url.endsWith('/') || url.endsWith('/index.html')

export default {
  async load() {
    const [sections, all] = await Promise.all([
      createContentLoader(['notes/**/*.md', 'projects/**/*.md', 'Essays/**/*.md', 'recommends/**/*.md']).load(),
      createContentLoader('**/*.md').load(),
    ])

    // 本地文章数：各栏目index的title数

    // 分类：docs 下 md 页面总数
    const articles = sections.filter((p) => !isIndex(p.url)).length
    const pages = all.length-2-articles

    // 开源仓库 + 站点创建时间：问 GitHub
    let repos = 3               // 假设有 3 个开源仓库
    let createdAt = '2026-12-10' // 网络失败时的兜底日期，换成你的真实日期
    const signal = AbortSignal.timeout(5000)
    try {
      const [userRes, repoRes] = await Promise.all([
        fetch('https://api.github.com/users/Silence-panda',{ signal }),
        fetch('https://api.github.com/repos/Silence-panda/Silence-panda.github.io', { signal }),
      ])
      if (userRes.ok) repos = (await userRes.json()).public_repos ?? 0
      if (repoRes.ok) createdAt = (await repoRes.json()).created_at ?? createdAt
    } catch {
      // 网络挂了就用兜底值，不影响构建
    }

    return { articles, pages, repos, createdAt }
  },
}