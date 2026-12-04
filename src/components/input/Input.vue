<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Size } from '../../types'

type InputType = 'text' | 'password' | 'number' | 'email'

interface Props {
  modelValue: string | number
  type?: InputType
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  maxlength?: number
  showCount?: boolean
  prefixIcon?: string
  suffixIcon?: string
  error?: string
  size?: Size
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  disabled: false,
  readonly: false,
  clearable: false,
  maxlength: Infinity,
  showCount: false,
  prefixIcon: '',
  suffixIcon: '',
  error: '',
  size: 'middle'
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'input', event: Event): void
  (e: 'change', value: string | number): void
  (e: 'clear'): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)

const currentValue = computed({
  get: () => props.modelValue,
  set: (val: string | number) => emit('update:modelValue', val)
})

function onInput(event: Event) {
  emit('input', event)
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

function onChange(event: Event) {
  const target = event.target as HTMLInputElement
  emit('change', target.value)
}

function onClear() {
  emit('update:modelValue', '')
  emit('clear')
}

function focus() { inputRef.value?.focus() }
function blur() { inputRef.value?.blur() }

defineExpose({ focus, blur, clear: onClear })

const sizeClass: Record<Size, string> = {
  small: 'ui-input--sm',
  middle: 'ui-input--md',
  large: 'ui-input--lg'
}
</script>

<template>
  <div class="ui-input" :class="[sizeClass[props.size], { 'has-error': !!props.error }]">
    <span v-if="props.prefixIcon" class="ui-input__prefix">{{ props.prefixIcon }}</span>
    <slot name="prefix" />
    <input
      ref="inputRef"
      class="ui-input__inner"
      :type="props.type"
      :value="currentValue"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      :readonly="props.readonly"
      :maxlength="Number.isFinite(props.maxlength) ? props.maxlength : undefined"
      @input="onInput"
      @change="onChange"
      @focus="(e) => emit('focus', e)"
      @blur="(e) => emit('blur', e)"
    />
    <span v-if="props.clearable && currentValue" class="ui-input__clear" @click="onClear">×</span>
    <span v-if="props.suffixIcon" class="ui-input__suffix">{{ props.suffixIcon }}</span>
    <slot name="suffix" />
    <span v-if="props.showCount" class="ui-input__count">
      {{ String(currentValue).length }}{{ Number.isFinite(props.maxlength) ? '/' + props.maxlength : '' }}
    </span>
  </div>
  <p v-if="props.error" class="ui-input__error">{{ props.error }}</p>
</template>

<style scoped>
.ui-input {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
  background: var(--ui-bg);
  transition: border-color 0.2s ease;
}
.ui-input:focus-within { border-color: var(--ui-primary); }
.has-error { border-color: var(--ui-danger); }

.ui-input__inner {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: var(--ui-font-size-md);
  color: var(--ui-text);
  min-width: 0;
}
.ui-input--sm { padding: 4px 10px; }
.ui-input--md { padding: 7px 12px; }
.ui-input--lg { padding: 10px 14px; }

.ui-input__clear {
  cursor: pointer;
  color: var(--ui-text-secondary);
  font-size: 16px;
  line-height: 1;
}
.ui-input__count {
  font-size: var(--ui-font-size-sm);
  color: var(--ui-text-secondary);
}
.ui-input__error {
  margin: 4px 0 0;
  font-size: var(--ui-font-size-sm);
  color: var(--ui-danger);
}
</style>
