# Input 输入框

受控输入组件，支持清除、字数统计、前后缀图标与错误提示。

## 预览

<script setup>
import { ref } from 'vue'
import { Input } from '../../src/index'
const keyword = ref('')
</script>

<div class="vp-field-row">
  <Input v-model="keyword" placeholder="请输入关键词" clearable showCount />
</div>

## Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| modelValue | `string \| number` | `''` | v-model 绑定值 |
| type | `'text' \| 'password' \| 'number' \| 'email'` | `text` | 输入类型 |
| placeholder | `string` | `''` | 占位提示 |
| disabled | `boolean` | `false` | 禁用 |
| readonly | `boolean` | `false` | 只读 |
| clearable | `boolean` | `false` | 显示清除按钮 |
| maxlength | `number` | `Infinity` | 最大长度 |
| showCount | `boolean` | `false` | 显示字数统计 |
| prefixIcon | `string` | `''` | 前置图标 |
| suffixIcon | `string` | `''` | 后置图标 |
| error | `string` | `''` | 错误文案（非空即错误态） |
| size | `'small' \| 'middle' \| 'large'` | `middle` | 尺寸 |

## Events

| 事件名 | 参数 | 说明 |
|---|---|---|
| update:modelValue | `(value: string \| number)` | 值变化（配合 v-model） |
| input | `(event: Event)` | 原生输入 |
| change | `(value: string \| number)` | 值变化（失焦 / 回车） |
| clear | `—` | 点击清除 |
| focus | `(event: FocusEvent)` | 聚焦 |
| blur | `(event: FocusEvent)` | 失焦 |

## Slots

| 插槽名 | 说明 |
|---|---|
| prefix | 前置自定义内容 |
| suffix | 后置自定义内容 |

## Expose 方法

| 方法 | 说明 |
|---|---|
| focus() | 聚焦输入框 |
| blur() | 失焦 |
| clear() | 清空并触发 clear 事件 |

<style>
.vp-field-row { display: flex; flex-wrap: wrap; gap: 12px; margin: 12px 0; }
</style>
