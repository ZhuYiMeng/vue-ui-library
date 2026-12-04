import Toast from './Toast.vue'
import { toastManager } from './toastManager'

export { Toast, toastManager }
export default Toast

// 函数式 Toast API：Toast.success('操作成功')
export const ToastApi = {
  show: toastManager.show,
  success: toastManager.success,
  info: toastManager.info,
  warning: toastManager.warning,
  error: toastManager.error,
  remove: toastManager.remove
}
