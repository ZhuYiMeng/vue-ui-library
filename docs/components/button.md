# Button 按钮

触发点击操作的基础按钮，支持类型、尺寸、禁用、加载与圆角。

## 预览

<script setup>
import { Button } from '../../src/index'
</script>

<div class="vp-button-row">
  <Button>默认按钮</Button>
  <Button type="primary">主要按钮</Button>
  <Button type="success">成功</Button>
  <Button type="warning">警告</Button>
  <Button type="danger">危险</Button>
  <Button type="text">文字按钮</Button>
</div>

## Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'text'` | `default` | 按钮风格 |
| size | `'small' \| 'middle' \| 'large'` | `middle` | 尺寸 |
| disabled | `boolean` | `false` | 是否禁用 |
| loading | `boolean` | `false` | 加载中（禁用点击 + 加载图标） |
| icon | `string` | `''` | 前置图标名 |
| block | `boolean` | `false` | 撑满父容器宽度 |
| round | `boolean` | `false` | 是否圆角 |

## Events

| 事件名 | 参数 | 说明 |
|---|---|---|
| click | `(event: MouseEvent)` | 点击触发；`disabled` / `loading` 时不触发 |

## Slots

| 插槽名 | 说明 |
|---|---|
| default | 按钮文字 |
| icon | 自定义前置图标 |

<style>
.vp-button-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 12px 0; }
</style>
