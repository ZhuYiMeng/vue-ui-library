# 快速开始

## 环境要求

- Node.js 18+
- 包管理器 npm

## 安装依赖与启动

```bash
npm install
npm run docs:dev
```

浏览器打开终端输出的本地地址即可预览文档站。

## 组件引入

```ts
import { Button, Input, Dialog, Select, Table, Form, ToastApi } from '../src/index'
```

## 目录说明

```
docs/
├── index.md                # 首页
├── .vitepress/config.ts     # 站点导航与侧边栏配置
├── guide/quick-start.md     # 本页
└── components/              # 各组件文档
```

## 构建静态文档

```bash
npm run docs:build      # 输出到 docs/.vitepress/dist
npm run docs:preview
```

产物可部署到 Vercel、Netlify 或 GitHub Pages。
