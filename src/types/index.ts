export type Size = 'small' | 'middle' | 'large'

export type ButtonType =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'text'

export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

export interface TableColumn<T = Record<string, unknown>> {
  key: string
  title: string
  width?: string | number
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  fixed?: 'left' | 'right'
}

export interface TablePagination {
  current: number
  pageSize: number
  total: number
}

export interface FormRule {
  required?: boolean
  message?: string
  validator?: (value: unknown) => boolean | string
  trigger?: 'change' | 'blur'
}

export interface FormField {
  prop: string
  label: string
  type: 'input' | 'select' | 'switch' | 'radio' | 'checkbox'
  placeholder?: string
  options?: SelectOption[]
  rules?: FormRule[]
  disabled?: boolean
}

export type ToastType = 'success' | 'info' | 'warning' | 'error'

export interface ToastItem {
  id: number
  type: ToastType
  message: string
  duration: number
}
