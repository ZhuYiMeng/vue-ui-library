# Table 表格

列配置驱动的数据表格，支持行点击、排序、分页、加载态与空态。

## 预览

<script setup>
import { reactive } from 'vue'
import { Table } from '../../src/index'

const columns = [
  { key: 'name', title: '姓名' },
  { key: 'role', title: '岗位', align: 'center' },
  { key: 'city', title: '城市', align: 'center', sortable: true }
]
const data = reactive([
  { id: 1, name: '张三', role: '前端', city: '西安' },
  { id: 2, name: '李四', role: '前端', city: '上海' },
  { id: 3, name: '王五', role: '测试', city: '北京' }
])
</script>

<Table :columns="columns" :data="data" row-key="id" stripe></Table>

## Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| columns | `TableColumn[]` | `[]` | 列配置 |
| data | `Record&lt;string, unknown&gt;[]` | `[]` | 表格数据 |
| rowKey | `string` | `id` | 行唯一标识字段 |
| loading | `boolean` | `false` | 加载态 |
| bordered | `boolean` | `false` | 显示边框 |
| stripe | `boolean` | `false` | 斑马纹 |
| emptyText | `string` | `暂无数据` | 空态文案 |
| pagination | `TablePagination \| false` | `false` | 分页配置；`false` 不分页 |

## Events

| 事件名 | 参数 | 说明 |
|---|---|---|
| row-click | `(row, index: number)` | 点击某一行 |
| sort-change | `(column, order)` | 排序变化 |
| page-change | `(page: number)` | 页码变化 |
| page-size-change | `(size: number)` | 每页条数变化 |

## Slots

| 插槽名 | 说明 |
|---|---|
| default | 自定义单元格（按列 key 匹配） |
| empty | 自定义空态 |

## Expose 方法

| 方法 | 说明 |
|---|---|
| clearSelection() | 清空选中（多选扩展预留） |
