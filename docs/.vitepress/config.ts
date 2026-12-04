import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Vue UI Library',
  description: 'Vue 3 + TypeScript 前端组件库作品集',
  base: '/vue-ui-library/',
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/quick-start' },
      { text: '组件', link: '/components/button' }
    ],
    sidebar: [
      {
        text: '指南',
        items: [{ text: '快速开始', link: '/guide/quick-start' }]
      },
      {
        text: '基础组件',
        items: [
          { text: 'Button 按钮', link: '/components/button' },
          { text: 'Input 输入框', link: '/components/input' },
          { text: 'Dialog 对话框', link: '/components/dialog' },
          { text: 'Select 下拉选择', link: '/components/select' },
          { text: 'Table 表格', link: '/components/table' },
          { text: 'Form 表单', link: '/components/form' },
          { text: 'Toast 全局提示', link: '/components/toast' }
        ]
      }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/ZhuYiMeng' }]
  }
})
