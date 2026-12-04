# Form 表单

字段配置驱动的表单组件，内置规则校验，暴露校验、重置与清除校验方法。

## 预览

<script setup>
import { reactive } from 'vue'
import { Form, ToastApi } from '../../src/index'

const model = reactive({ username: '', city: '' })
const fields = [
  {
    prop: 'username',
    label: '用户名',
    type: 'input',
    placeholder: '请输入用户名',
    rules: [{ required: true, message: '用户名必填', trigger: 'blur' }]
  },
  {
    prop: 'city',
    label: '城市',
    type: 'select',
    placeholder: '请选择城市',
    options: [
      { label: '北京', value: 'bj' },
      { label: '上海', value: 'sh' },
      { label: '西安', value: 'xa' }
    ]
  }
]
function onSubmit(m, valid) {
  if (valid) ToastApi.success('表单提交成功')
  else ToastApi.error('表单校验未通过')
}
</script>

<Form :model="model" :fields="fields" @update:model="model = $event" @submit="onSubmit"></Form>

## Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| model | `Record&lt;string, unknown&gt;` | `{}` | 表单数据对象 |
| fields | `FormField[]` | `[]` | 字段配置 |
| labelWidth | `string \| number` | `100px` | 标签宽度 |
| disabled | `boolean` | `false` | 整表禁用 |
| inline | `boolean` | `false` | 行内布局 |

## Events

| 事件名 | 参数 | 说明 |
|---|---|---|
| update:model | `(model)` | 表单数据变化 |
| submit | `(model, valid: boolean)` | 提交；valid 表示是否通过校验 |
| field-change | `(prop: string, value: unknown)` | 单字段变化 |
| validate-success | `—` | 校验通过 |
| validate-fail | `(errors)` | 校验失败 |

## Slots

| 插槽名 | 说明 |
|---|---|
| default | 自定义字段控件 |
| extra | 表单底部附加内容 |

## Expose 方法

| 方法 | 说明 |
|---|---|
| validate(): Promise&lt;boolean&gt; | 触发表单校验，返回是否通过 |
| resetFields() | 重置所有字段为初始值 |
| clearValidate(prop?) | 清除校验提示；不传字段名则清空全部 |
