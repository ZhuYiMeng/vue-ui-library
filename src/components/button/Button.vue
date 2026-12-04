<script setup lang="ts">
import type { ButtonType, Size } from '../../types'

interface Props {
  type?: ButtonType
  size?: Size
  disabled?: boolean
  loading?: boolean
  icon?: string
  block?: boolean
  round?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'default',
  size: 'middle',
  disabled: false,
  loading: false,
  icon: '',
  block: false,
  round: false
})

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

function onClick(event: MouseEvent) {
  if (props.disabled || props.loading) return
  emit('click', event)
}

const sizeClass: Record<Size, string> = {
  small: 'ui-btn--sm',
  middle: 'ui-btn--md',
  large: 'ui-btn--lg'
}
</script>

<template>
  <button
    class="ui-btn"
    :class="[
      `ui-btn--${props.type}`,
      sizeClass[props.size],
      {
        'ui-btn--block': props.block,
        'ui-btn--round': props.round,
        'is-disabled': props.disabled,
        'is-loading': props.loading
      }
    ]"
    :disabled="props.disabled || props.loading"
    @click="onClick"
  >
    <span v-if="props.loading" class="ui-btn__spinner" aria-hidden="true" />
    <span v-if="props.icon && !props.loading" class="ui-btn__icon">{{ props.icon }}</span>
    <span class="ui-btn__content">
      <slot />
    </span>
  </button>
</template>

<style scoped>
.ui-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: var(--ui-font-size-md);
  color: var(--ui-text);
  background: var(--ui-bg);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.ui-btn--sm { padding: 4px 10px; font-size: var(--ui-font-size-sm); }
.ui-btn--md { padding: 7px 14px; }
.ui-btn--lg { padding: 10px 18px; font-size: var(--ui-font-size-lg); }

.ui-btn--primary {
  background: var(--ui-primary);
  border-color: var(--ui-primary);
  color: #fff;
}
.ui-btn--primary:hover { background: var(--ui-primary-hover); }
.ui-btn--primary:active { background: var(--ui-primary-active); }

.ui-btn--success { background: var(--ui-success); border-color: var(--ui-success); color: #fff; }
.ui-btn--warning { background: var(--ui-warning); border-color: var(--ui-warning); color: #fff; }
.ui-btn--danger { background: var(--ui-danger); border-color: var(--ui-danger); color: #fff; }
.ui-btn--text { border-color: transparent; color: var(--ui-primary); background: transparent; }

.ui-btn--block { display: flex; width: 100%; }
.ui-btn--round { border-radius: 999px; }

.is-disabled,
.is-loading {
  cursor: not-allowed;
  opacity: 0.6;
}

.ui-btn__spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: ui-spin 0.8s linear infinite;
}

@keyframes ui-spin {
  to { transform: rotate(360deg); }
}
</style>
