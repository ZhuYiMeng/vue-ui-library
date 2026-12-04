# Dialog 对话框

模态对话框，v-model 控制显隐，支持遮罩关闭与自定义底部按钮区。

## 预览

<script setup>
import { ref } from 'vue'
import { Button, Dialog } from '../../src/index'
const visible = ref(false)
</script>

<div class="vp-field-row">
  <Button type="primary" @click="visible = true">打开对话框</Button>
</div>

<Dialog v-model="visible" title="提示" @confirm="visible = false">
  <p>对话框主体内容，可放置表单或说明信息。</p>
</Dialog>

## Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| modelValue | `boolean` | `false` | v-model 控制可见性 |
| title | `string` | `''` | 标题文字 |
| width | `string \| number` | `520px` | 宽度 |
| maskClosable | `boolean` | `true` | 点击遮罩关闭 |
| closable | `boolean` | `true` | 显示关闭按钮 |
| centered | `boolean` | `false` | 垂直居中 |
| destroyOnClose | `boolean` | `false` | 关闭时销毁内容 |

## Events

| 事件名 | 参数 | 说明 |
|---|---|---|
| update:modelValue | `(visible: boolean)` | 可见性变化（配合 v-model） |
| open | `—` | 打开动画开始 |
| close | `—` | 关闭动画开始 |
| confirm | `—` | 确认按钮 |
| cancel | `—` | 取消按钮 |

## Slots

| 插槽名 | 说明 |
|---|---|
| default | 主体内容 |
| title | 自定义标题 |
| footer | 自定义底部按钮区 |

## Expose 方法

| 方法 | 说明 |
|---|---|
| open() | 打开对话框 |
| close() | 关闭对话框 |

<style>
.vp-field-row { display: flex; flex-wrap: wrap; gap: 12px; margin: 12px 0; }
</style>
