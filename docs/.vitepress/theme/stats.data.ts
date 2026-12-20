import { createContentLoader } from 'vitepress'

export default {
  async load() {
    const [indexes, all] = await Promise.all([
      createContentLoader('*/index.md').load(),
      createContentLoader('**/*.md').load(),
    ])

    // 文章：各栏目 index.md 的 posts 列表里 title 的总数（站内文章 + 外链都算）
    const articles = indexes.reduce((sum, p) => {
      const posts = Array.isArray(p.frontmatter.posts) ? p.frontmatter.posts : []
      return sum + posts.filter((item: any) => item && item.title).length
    }, 0)

    // 分类：栏目数（每个栏目一个 index.md）
    const pages = indexes.length

    // 开源仓库 + 站点创建时间：问 GitHub
    let repos = 3               // 假设有 3 个开源仓库
    let createdAt = '2026-12-10' // 网络失败时的兜底日期，换成你的真实日期
    const signal = AbortSignal.timeout(5000)
    try {
      const [userRes, repoRes] = await Promise.all([
        fetch('https://api.github.com/users/Silence-panda', { signal }),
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
