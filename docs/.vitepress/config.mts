import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Silence',
  description: '软件工程·嵌入式·全栈',
  lang: 'zh-CN',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '笔记', link: '/notes/' },
      { text: '项目', link: '/projects/' }
    ],
    search: { provider: 'local' }
  }
})
