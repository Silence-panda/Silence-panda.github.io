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
          section: p.frontmatter.title ?? '',      // 来自哪个栏目，可选
          external: /^https?:\/\//.test(item.url ?? ''),
        }))
      )
      .sort((a, b) => +new Date(b.date || 0) - +new Date(a.date || 0))
  },
})