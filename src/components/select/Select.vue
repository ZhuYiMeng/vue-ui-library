<script setup lang="ts">
import { ref, computed } from 'vue'
import type { SelectOption, Size } from '../../types'

interface Props {
  modelValue: string | number | null
  options: SelectOption[]
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  filterable?: boolean
  size?: Size
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '请选择',
  disabled: false,
  clearable: false,
  filterable: false,
  size: 'middle'
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void
  (e: 'change', option: SelectOption): void
  (e: 'clear'): void
  (e: 'visible-change', visible: boolean): void
}>()

const openState = ref(false)
const keyword = ref('')

const filteredOptions = computed(() => {
  if (!props.filterable || !keyword.value) return props.options
  return props.options.filter((opt) =>
    opt.label.toLowerCase().includes(keyword.value.toLowerCase())
  )
})

const selectedOption = computed(() =>
  props.options.find((opt) => opt.value === props.modelValue)
)

function toggle() {
  if (props.disabled) return
  openState.value = !openState.value
  emit('visible-change', openState.value)
}

function onSelect(option: SelectOption) {
  if (option.disabled) return
  emit('update:modelValue', option.value)
  emit('change', option)
  openState.value = false
  keyword.value = ''
}

function clear() {
  emit('update:modelValue', null)
  emit('clear')
}

defineExpose({
  open: () => { openState.value = true; emit('visible-change', true) },
  close: () => { openState.value = false; emit('visible-change', false) },
  clear
})

const sizeClass: Record<Size, string> = {
  small: 'ui-select--sm',
  middle: 'ui-select--md',
  large: 'ui-select--lg'
}
</script>

<template>
  <div class="ui-select" :class="[sizeClass[props.size], { 'is-disabled': props.disabled }]">
    <div class="ui-select__trigger" @click="toggle">
      <span v-if="selectedOption" class="ui-select__label">{{ selectedOption.label }}</span>
      <span v-else class="ui-select__placeholder">{{ props.placeholder }}</span>
      <span v-if="props.clearable && modelValue !== null" class="ui-select__clear" @click.stop="clear">×</span>
      <span class="ui-select__arrow">▾</span>
    </div>

    <div v-if="openState" class="ui-select__dropdown">
      <input
        v-if="props.filterable"
        v-model="keyword"
        class="ui-select__search"
        placeholder="搜索"
      />
      <ul class="ui-select__list">
        <li
          v-for="option in filteredOptions"
          :key="option.value"
          class="ui-select__item"
          :class="{ 'is-disabled': option.disabled, 'is-active': option.value === modelValue }"
          @click="onSelect(option)"
        >
          <slot name="default" :option="option">{{ option.label }}</slot>
        </li>
        <li v-if="!filteredOptions.length" class="ui-select__empty">无匹配选项</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.ui-select { position: relative; display: inline-block; min-width: 160px; }
.ui-select__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
  background: var(--ui-bg);
  cursor: pointer;
}
.ui-select--sm { padding: 4px 10px; }
.ui-select--md { padding: 7px 12px; }
.ui-select--lg { padding: 10px 14px; }
.is-disabled { opacity: 0.6; cursor: not-allowed; }

.ui-select__label { color: var(--ui-text); }
.ui-select__placeholder { color: var(--ui-text-secondary); }
.ui-select__clear { cursor: pointer; color: var(--ui-text-secondary); }
.ui-select__arrow { color: var(--ui-text-secondary); }

.ui-select__dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: var(--ui-bg);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  z-index: 100;
}
.ui-select__search {
  width: 100%;
  border: none;
  outline: none;
  padding: 8px 10px;
  border-bottom: 1px solid var(--ui-border);
}
.ui-select__list { list-style: none; margin: 0; padding: 4px 0; }
.ui-select__item {
  padding: 8px 12px;
  cursor: pointer;
  color: var(--ui-text);
}
.ui-select__item:hover { background: var(--ui-bg-disabled); }
.ui-select__item.is-active { color: var(--ui-primary); }
.ui-select__item.is-disabled { color: var(--ui-text-secondary); cursor: not-allowed; }
.ui-select__empty { padding: 8px 12px; color: var(--ui-text-secondary); text-align: center; }
</style>
