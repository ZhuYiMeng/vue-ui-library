<script setup lang="ts">
import type { ToastItem } from '../../types'

interface Props {
  toasts: ToastItem[]
  position?: 'top' | 'middle' | 'bottom'
}

const props = withDefaults(defineProps<Props>(), {
  position: 'top'
})

const emit = defineEmits<{
  (e: 'close', id: number): void
}>()

const positionClass = {
  top: 'ui-toast--top',
  middle: 'ui-toast--middle',
  bottom: 'ui-toast--bottom'
}
</script>

<template>
  <Teleport to="body">
    <div class="ui-toast" :class="positionClass[props.position]">
      <div
        v-for="item in props.toasts"
        :key="item.id"
        class="ui-toast__item"
        :class="`ui-toast__item--${item.type}`"
      >
        <slot name="default" :item="item">{{ item.message }}</slot>
        <span class="ui-toast__close" @click="emit('close', item.id)">×</span>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.ui-toast {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ui-toast--top { top: 24px; }
.ui-toast--middle { top: 50%; }
.ui-toast--bottom { bottom: 24px; }

.ui-toast__item {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 200px;
  padding: 10px 14px;
  border-radius: var(--ui-radius);
  background: var(--ui-bg);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  color: var(--ui-text);
  font-size: var(--ui-font-size-md);
}
.ui-toast__item--success { border-left: 3px solid var(--ui-success); }
.ui-toast__item--info { border-left: 3px solid var(--ui-info); }
.ui-toast__item--warning { border-left: 3px solid var(--ui-warning); }
.ui-toast__item--error { border-left: 3px solid var(--ui-danger); }
.ui-toast__close { cursor: pointer; color: var(--ui-text-secondary); margin-left: auto; }
</style>
