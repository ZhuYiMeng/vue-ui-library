import { Button } from './components/button'
import { Input } from './components/input'
import { Dialog } from './components/dialog'
import { Select } from './components/select'
import { Table } from './components/table'
import { Form } from './components/form'
import { Toast, toastManager, ToastApi } from './components/toast'
import './theme/variables.css'

export { Button, Input, Dialog, Select, Table, Form, Toast, toastManager, ToastApi }

import type { App } from 'vue'

const components = [Button, Input, Dialog, Select, Table, Form, Toast]

export function install(app: App) {
  components.forEach((comp) => {
    app.component(comp.name ?? comp.__name ?? 'Component', comp)
  })
}

export default { install }
