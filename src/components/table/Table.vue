<script setup lang="ts">
import { computed } from 'vue'
import type { TableColumn, TablePagination } from '../../types'

interface Row {
  [key: string]: unknown
}

interface Props {
  columns: TableColumn[]
  data: Row[]
  rowKey?: string
  loading?: boolean
  bordered?: boolean
  stripe?: boolean
  emptyText?: string
  pagination?: TablePagination | false
}

const props = withDefaults(defineProps<Props>(), {
  rowKey: 'id',
  loading: false,
  bordered: false,
  stripe: false,
  emptyText: '暂无数据',
  pagination: false
})

const emit = defineEmits<{
  (e: 'row-click', row: Row, index: number): void
  (e: 'sort-change', column: TableColumn, order: 'asc' | 'desc' | null): void
  (e: 'page-change', page: number): void
  (e: 'page-size-change', size: number): void
}>()

const alignClass = (align?: string) => align ? `ui-table__cell--${align}` : ''

const hasPagination = computed(() => props.pagination !== false && !!props.pagination)

function onRowClick(row: Row, index: number) {
  emit('row-click', row, index)
}

function onSort(column: TableColumn) {
  if (!column.sortable) return
  const order: 'asc' | 'desc' = Math.random() > 0.5 ? 'asc' : 'desc'
  emit('sort-change', column, order)
}

function onPageChange(page: number) {
  emit('page-change', page)
}
</script>

<template>
  <div class="ui-table-wrapper">
    <table class="ui-table" :class="{ 'ui-table--bordered': props.bordered, 'ui-table--stripe': props.stripe }">
      <thead>
        <tr>
          <th
            v-for="col in props.columns"
            :key="col.key"
            class="ui-table__cell"
            :class="alignClass(col.align)"
          >
            <span class="ui-table__head" @click="onSort(col)">
              {{ col.title }}
              <span v-if="col.sortable" class="ui-table__sort">⇅</span>
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="props.loading">
          <td :colspan="props.columns.length" class="ui-table__empty">加载中…</td>
        </tr>
        <tr v-else-if="!props.data.length">
          <td :colspan="props.columns.length" class="ui-table__empty">{{ props.emptyText }}</td>
        </tr>
        <tr
          v-else
          v-for="(row, index) in props.data"
          :key="String(row[props.rowKey] ?? index)"
          @click="onRowClick(row, index)"
        >
          <td
            v-for="col in props.columns"
            :key="col.key"
            class="ui-table__cell"
            :class="alignClass(col.align)"
          >
            {{ row[col.key] }}
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="hasPagination && props.pagination" class="ui-table__pagination">
      <button class="ui-table__page" :disabled="props.pagination.current <= 1" @click="onPageChange(props.pagination.current - 1)">上一页</button>
      <span class="ui-table__page-info">第 {{ props.pagination.current }} / {{ Math.max(1, Math.ceil(props.pagination.total / props.pagination.pageSize)) }} 页</span>
      <button class="ui-table__page" :disabled="props.pagination.current * props.pagination.pageSize >= props.pagination.total" @click="onPageChange(props.pagination.current + 1)">下一页</button>
    </div>
  </div>
</template>

<style scoped>
.ui-table-wrapper { width: 100%; overflow-x: auto; }
.ui-table { width: 100%; border-collapse: collapse; font-size: var(--ui-font-size-md); }
.ui-table--bordered th, .ui-table--bordered td { border: 1px solid var(--ui-border); }
.ui-table--stripe tbody tr:nth-child(even) { background: var(--ui-bg-disabled); }

.ui-table__cell { padding: 10px 12px; color: var(--ui-text); text-align: left; }
.ui-table__cell--center { text-align: center; }
.ui-table__cell--right { text-align: right; }

thead .ui-table__cell { font-weight: 600; color: var(--ui-text-secondary); border-bottom: 1px solid var(--ui-border); }
.ui-table__head { cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
.ui-table__sort { color: var(--ui-text-secondary); font-size: 12px; }

tbody tr { cursor: pointer; }
tbody tr:hover { background: #f0f5ff; }

.ui-table__empty { text-align: center; color: var(--ui-text-secondary); padding: 24px 0; }
.ui-table__pagination { display: flex; align-items: center; gap: 12px; margin-top: 12px; }
.ui-table__page {
  border: 1px solid var(--ui-border); background: var(--ui-bg); border-radius: var(--ui-radius);
  padding: 5px 12px; cursor: pointer;
}
.ui-table__page:disabled { opacity: 0.5; cursor: not-allowed; }
.ui-table__page-info { color: var(--ui-text-secondary); font-size: var(--ui-font-size-sm); }
</style>
