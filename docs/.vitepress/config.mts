import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Silence',
  description: '辰墨个人界面',
  lang: 'zh-CN',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '笔记', link: '/notes/' },
      { text: '项目', link: '/projects/' },
      { text: '随笔', link: '/Essays/' },
      { text: '推荐', link: '/recommends/' }
    ],
    search: { provider: 'local' }
  }
})
