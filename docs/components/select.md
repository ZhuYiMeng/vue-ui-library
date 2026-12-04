# Select 下拉选择

下拉选择组件，v-model 绑定选中值，支持选项过滤与清除。

## 预览

<script setup>
import { ref } from 'vue'
import { Select } from '../../src/index'

const city = ref('')
const options = [
  { label: '北京', value: 'bj' },
  { label: '上海', value: 'sh' },
  { label: '西安', value: 'xa' },
  { label: '广州', value: 'gz', disabled: true }
]
</script>

<div class="vp-field-row">
  <Select v-model="city" :options="options" filterable clearable />
</div>

## Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| modelValue | `string \| number \| null` | `null` | v-model 选中值 |
| options | `SelectOption[]` | `[]` | 选项列表 |
| placeholder | `string` | `请选择` | 占位提示 |
| disabled | `boolean` | `false` | 禁用 |
| clearable | `boolean` | `false` | 可清除 |
| filterable | `boolean` | `false` | 支持搜索过滤 |
| size | `'small' \| 'middle' \| 'large'` | `middle` | 尺寸 |

## Events

| 事件名 | 参数 | 说明 |
|---|---|---|
| update:modelValue | `(value: string \| number \| null)` | 选中值变化（配合 v-model） |
| change | `(option: SelectOption)` | 选中某一项 |
| clear | `—` | 清除选中 |
| visible-change | `(visible: boolean)` | 展开 / 收起 |

## Slots

| 插槽名 | 说明 |
|---|---|
| default | 自定义选项内容 |
| prefix | 前置图标 / 内容 |

## Expose 方法

| 方法 | 说明 |
|---|---|
| open() | 展开下拉 |
| close() | 收起下拉 |
| clear() | 清空选中 |

<style>
.vp-field-row { display: flex; flex-wrap: wrap; gap: 12px; margin: 12px 0; }
</style>
