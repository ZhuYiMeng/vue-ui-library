<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Button, Input, Dialog, Select, Table, Form, Toast, toastManager, ToastApi } from '../index'
import type { SelectOption, TableColumn, FormField } from '../types'

// Button / Input / Select
const keyword = ref('')
const dialogVisible = ref(false)
function openDialog() { dialogVisible.value = true }

const city = ref<string | number | null>('')
const cityOptions: SelectOption[] = [
  { label: '北京', value: 'bj' },
  { label: '上海', value: 'sh' },
  { label: '西安', value: 'xa' },
  { label: '广州', value: 'gz', disabled: true }
]
function onSelectChange(opt: SelectOption) { city.value = opt.value }

// Table
const columns: TableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'role', title: '岗位', align: 'center' },
  { key: 'city', title: '城市', align: 'center', sortable: true }
]
const tableData = reactive([
  { id: 1, name: '张三', role: '前端', city: '西安' },
  { id: 2, name: '李四', role: '前端', city: '上海' },
  { id: 3, name: '王五', role: '测试', city: '北京' }
])

// Form
const formModel = reactive<Record<string, unknown>>({ username: '', city: '' })
const fields: FormField[] = [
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
    options: cityOptions
  }
]
function onSubmit(model: Record<string, unknown>, valid: boolean) {
  if (valid) ToastApi.success('表单提交成功')
  else ToastApi.error('表单校验未通过')
}

function fireToast(type: 'success' | 'info' | 'warning' | 'error') {
  ToastApi[type]('这是一条 ' + type + ' 提示')
}
</script>

<template>
  <main class="demo">
    <h1>Vue UI Library · 组件预览</h1>

    <section class="demo__block">
      <h2>Button</h2>
      <div class="demo__row">
        <Button>默认</Button>
        <Button type="primary">主要</Button>
        <Button type="success">成功</Button>
        <Button type="danger">危险</Button>
        <Button round type="primary">圆角</Button>
      </div>
    </section>

    <section class="demo__block">
      <h2>Input</h2>
      <div class="demo__row">
        <Input v-model="keyword" placeholder="请输入关键词" clearable showCount />
      </div>
    </section>

    <section class="demo__block">
      <h2>Select</h2>
      <div class="demo__row">
        <Select v-model="city" :options="cityOptions" filterable clearable @change="onSelectChange" />
      </div>
    </section>

    <section class="demo__block">
      <h2>Table</h2>
      <Table :columns="columns" :data="tableData" row-key="id" stripe />
    </section>

    <section class="demo__block">
      <h2>Form</h2>
      <Form :model="formModel" :fields="fields" @update:model="formModel = $event" @submit="onSubmit" />
    </section>

    <section class="demo__block">
      <h2>Toast</h2>
      <div class="demo__row">
        <Button v-for="t in ['success', 'info', 'warning', 'error']" :key="t" @click="fireToast(t as any)">
          {{ t }}
        </Button>
      </div>
    </section>

    <section class="demo__block">
      <h2>Dialog</h2>
      <div class="demo__row">
        <Button type="primary" @click="openDialog">打开对话框</Button>
      </div>
      <Dialog v-model="dialogVisible" title="提示" @confirm="dialogVisible = false">
        <p>这是对话框主体内容，可放置表单或说明信息。</p>
      </Dialog>
    </section>

    <Toast :toasts="toastManager.toasts" @close="toastManager.remove" />
  </main>
</template>

<style scoped>
.demo { max-width: 860px; margin: 40px auto; padding: 0 20px; font-family: system-ui, sans-serif; }
.demo__block { margin: 24px 0; }
.demo__row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
h2 { font-size: 16px; color: var(--ui-text-secondary); }
</style>
