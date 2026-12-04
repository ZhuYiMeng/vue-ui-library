import { reactive } from 'vue'
import type { ToastItem, ToastType } from '../../types'

let seed = 0

const toasts = reactive<ToastItem[]>([])

function remove(id: number) {
  const index = toasts.findIndex((t) => t.id === id)
  if (index !== -1) toasts.splice(index, 1)
}

function show(message: string, type: ToastType = 'info', duration = 3000): number {
  const id = ++seed
  toasts.push({ id, type, message, duration })
  if (duration > 0) {
    setTimeout(() => remove(id), duration)
  }
  return id
}

export const toastManager = {
  toasts,
  show,
  remove,
  success: (message: string, duration?: number) => show(message, 'success', duration),
  info: (message: string, duration?: number) => show(message, 'info', duration),
  warning: (message: string, duration?: number) => show(message, 'warning', duration),
  error: (message: string, duration?: number) => show(message, 'error', duration)
}
