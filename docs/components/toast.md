# Toast 全局提示

函数式全局提示，按类型弹出消息，支持自动关闭与位置配置。

## 预览

<script setup>
import { Button, Toast, toastManager, ToastApi } from '../../src/index'
function fire(type) { ToastApi[type]('这是一条 ' + type + ' 提示') }
</script>

<div class="vp-field-row">
  <Button @click="fire('success')">success</Button>
  <Button @click="fire('info')">info</Button>
  <Button @click="fire('warning')">warning</Button>
  <Button @click="fire('error')">error</Button>
</div>

<Toast :toasts="toastManager.toasts" @close="toastManager.remove" />

## Props（Toast 组件）

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| toasts | `ToastItem[]` | `[]` | 当前提示队列 |
| position | `'top' \| 'middle' \| 'bottom'` | `top` | 弹出位置 |

## Events

| 事件名 | 参数 | 说明 |
|---|---|---|
| close | `(id: number)` | 某条提示关闭 |

## Slots

| 插槽名 | 说明 |
|---|---|
| default | 自定义提示内容（覆盖 message） |

## 函数式 API

| 方法 | 说明 |
|---|---|
| ToastApi.show(message, type?, duration?) | 弹出一条提示 |
| ToastApi.success / info / warning / error | 按类型快捷调用 |
| ToastApi.remove(id) | 关闭指定提示 |

```ts
import { ToastApi } from '../../src/index'
ToastApi.success('操作成功')
ToastApi.error('提交失败，请检查表单', 3000)
```

<style>
.vp-field-row { display: flex; flex-wrap: wrap; gap: 12px; margin: 12px 0; }
</style>
