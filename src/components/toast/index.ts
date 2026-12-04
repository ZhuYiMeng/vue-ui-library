<script setup lang="ts">
import Toast from './Toast.vue'
import { toastManager } from './toastManager'

export { Toast, toastManager }
export default Toast

export const ToastApi = {
  show: toastManager.show,
  success: toastManager.success,
  info: toastManager.info,
  warning: toastManager.warning,
  error: toastManager.error,
  remove: toastManager.remove
}
