<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  modelValue: boolean
  title?: string
  width?: string | number
  maskClosable?: boolean
  closable?: boolean
  centered?: boolean
  destroyOnClose?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  width: '520px',
  maskClosable: true,
  closable: true,
  centered: false,
  destroyOnClose: false
})

const emit = defineEmits<{
  (e: 'update:modelValue', visible: boolean): void
  (e: 'open'): void
  (e: 'close'): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()

const visible = ref(props.modelValue)

watch(() => props.modelValue, (val) => {
  visible.value = val
  if (val) emit('open')
  else emit('close')
})

function close() {
  visible.value = false
  emit('update:modelValue', false)
}

function open() {
  visible.value = true
  emit('update:modelValue', true)
}

function onMaskClick() {
  if (props.maskClosable) close()
}

function onConfirm() { emit('confirm') }
function onCancel() { emit('cancel'); close() }

defineExpose({ open, close })

const widthStyle = typeof props.width === 'number' ? `${props.width}px` : props.width
</script>

<template>
  <Teleport to="body">
    <div v-if="visible" class="ui-dialog__mask" @click="onMaskClick">
      <div
        class="ui-dialog"
        :class="{ 'ui-dialog--center': props.centered }"
        :style="{ width: widthStyle }"
        @click.stop
      >
        <header class="ui-dialog__header">
          <slot name="title">
            <span class="ui-dialog__title">{{ props.title }}</span>
          </slot>
          <button v-if="props.closable" class="ui-dialog__close" @click="close">×</button>
        </header>

        <div class="ui-dialog__body">
          <slot />
        </div>

        <footer class="ui-dialog__footer">
          <slot name="footer">
            <button class="ui-dialog__btn" @click="onCancel">取消</button>
            <button class="ui-dialog__btn ui-dialog__btn--primary" @click="onConfirm">确认</button>
          </slot>
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.ui-dialog__mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.ui-dialog {
  background: var(--ui-bg);
  border-radius: var(--ui-radius);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}
.ui-dialog--center { margin: 0 auto; }

.ui-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--ui-border);
}
.ui-dialog__title { font-weight: 600; color: var(--ui-text); }
.ui-dialog__close {
  border: none;
  background: transparent;
  font-size: 20px;
  cursor: pointer;
  color: var(--ui-text-secondary);
}

.ui-dialog__body { padding: 20px; color: var(--ui-text); }

.ui-dialog__footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 20px;
  border-top: 1px solid var(--ui-border);
}
.ui-dialog__btn {
  padding: 7px 16px;
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
  background: var(--ui-bg);
  cursor: pointer;
}
.ui-dialog__btn--primary {
  background: var(--ui-primary);
  border-color: var(--ui-primary);
  color: #fff;
}
</style>
