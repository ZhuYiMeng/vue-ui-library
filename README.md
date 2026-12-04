# Vue UI Library（Vue 3 + TypeScript 组件库作品集）

一个面向前端求职作品集的轻量组件库，基于 **Vue 3 组合式 API + TypeScript + Vite** 构建。

在线文档：https://zhuyimeng.github.io/vue-ui-library/

## 技术栈

- Vue 3（`<script setup>` + 组合式 API）
- TypeScript
- Vite（库模式打包，ESM / UMD 输出）
- CSS 变量主题化

## 目录结构

```
ui-library/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── docs/                        # VitePress 文档站
│   ├── index.md                 # 首页
│   ├── .vitepress/config.ts     # 导航与侧边栏
│   ├── guide/quick-start.md
│   └── components/               # 各组件文档（预览 + API 表格）
└── src/
    ├── index.ts                 # 统一导出 + install 插件
    ├── main.ts                  # 开发入口
    ├── types/index.ts           # 全局共享类型
    ├── theme/variables.css       # 主题变量
    ├── docs/Demo.vue            # 组件预览页
    └── components/
        ├── button/  input/  dialog/  select/
        └── table/   form/   toast/
```

## 已完成组件

| 组件 | 说明 |
|---|---|
| Button | 类型 / 尺寸 / 禁用 / 加载 / 圆角 / 撑满宽度 |
| Input | v-model 受控 / 清除 / 字数统计 / 错误态 / focus、clear 暴露方法 |
| Dialog | v-model 显隐 / 遮罩关闭 / 自定义 footer / open、close 暴露方法 |
| Select | v-model 选中值 / 选项配置 / 搜索过滤 / 清除 / 展开收起 |
| Table | 列配置驱动 / 行点击 / 排序 / 分页 / 空态与加载态 |
| Form | 字段配置 / 规则校验 / validate、resetFields、clearValidate |
| Toast | 函数式调用 / 类型队列 / 自动关闭 / 位置配置 |

## 开发运行

```bash
npm install
npm run dev          # 组件库本地预览
npm run build        # 库模式打包
npm run type-check   # TypeScript 类型检查

npm run docs:dev      # 文档站本地预览
npm run docs:build    # 构建静态文档（输出 docs/.vitepress/dist）
npm run docs:preview
```

## 使用方式

```ts
import { Button } from 'vue-ui-library'
```

## 后续规划

- [ ] 单元测试与 GitHub Actions CI
