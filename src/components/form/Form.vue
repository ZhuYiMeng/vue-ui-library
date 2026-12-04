<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import type { FormField, FormRule } from '../../types'

interface Props {
  model: Record<string, unknown>
  fields: FormField[]
  labelWidth?: string | number
  disabled?: boolean
  inline?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  labelWidth: '100px',
  disabled: false,
  inline: false
})

const emit = defineEmits<{
  (e: 'update:model', model: Record<string, unknown>): void
  (e: 'submit', model: Record<string, unknown>, valid: boolean): void
  (e: 'field-change', prop: string, value: unknown): void
  (e: 'validate-success'): void
  (e: 'validate-fail', errors: Record<string, string>): void
}>()

const errors = reactive<Record<string, string>>({})
const initialModel = ref<Record<string, unknown>>({ ...props.model })

watch(() => props.model, (val) => {
  emit('update:model', val)
}, { deep: true })

function setField(prop: string, value: unknown) {
  props.model[prop] = value
  emit('field-change', prop, value)
  clearError(prop)
}

function validateField(rule: FormRule, value: unknown): string | null {
  if (rule.required && (value === '' || value === null || value === undefined)) {
    return rule.message || '该字段为必填项'
  }
  if (rule.validator) {
    const result = rule.validator(value)
    if (typeof result === 'string') return result
    if (result === false) return rule.message || '校验未通过'
  }
  return null
}

function validate(): Promise<boolean> {
  const nextErrors: Record<string, string> = {}
  props.fields.forEach((field) => {
    const value = props.model[field.prop]
    field.rules?.forEach((rule) => {
      const msg = validateField(rule, value)
      if (msg) nextErrors[field.prop] = msg
    })
  })
  Object.assign(errors, nextErrors)

  const valid = Object.keys(nextErrors).length === 0
  if (valid) emit('validate-success')
  else emit('validate-fail', nextErrors)
  return Promise.resolve(valid)
}

function resetFields() {
  Object.keys(props.model).forEach((key) => {
    props.model[key] = initialModel.value[key]
  })
  clearValidate()
}

function clearError(prop: string) {
  if (errors[prop]) delete errors[prop]
}

function clearValidate(prop?: string) {
  if (prop) clearError(prop)
  else Object.keys(errors).forEach((k) => delete errors[k])
}

function onSubmit() {
  validate().then((valid) => emit('submit', { ...props.model }, valid))
}

defineExpose({ validate, resetFields, clearValidate })

const labelWidthStyle = typeof props.labelWidth === 'number' ? `${props.labelWidth}px` : props.labelWidth
</script>

<template>
  <form class="ui-form" :class="{ 'ui-form--inline': props.inline }" @submit.prevent="onSubmit">
    <div v-for="field in props.fields" :key="field.prop" class="ui-form__item">
      <label class="ui-form__label" :style="{ width: labelWidthStyle }">{{ field.label }}</label>

      <div class="ui-form__control">
        <input
          v-if="field.type === 'input'"
          class="ui-form__input"
          :placeholder="field.placeholder"
          :disabled="props.disabled || field.disabled"
          :value="(props.model[field.prop] as string) ?? ''"
          @input="(e) => setField(field.prop, (e.target as HTMLInputElement).value)"
        />

        <label v-else-if="field.type === 'radio'" class="ui-form__option">
          <input
            type="radio"
            :disabled="props.disabled || field.disabled"
            :checked="props.model[field.prop] === field.options?.[0]?.value"
            @change="(e) => setField(field.prop, (e.target as HTMLInputElement).value)"
          />
          {{ field.options?.[0]?.label }}
        </label>

        <label v-else-if="field.type === 'checkbox'" class="ui-form__option">
          <input
            type="checkbox"
            :disabled="props.disabled || field.disabled"
            :checked="!!props.model[field.prop]"
            @change="(e) => setField(field.prop, (e.target as HTMLInputElement).checked)"
          />
          {{ field.label }}
        </label>

        <label v-else-if="field.type === 'switch'" class="ui-form__option">
          <input
            type="checkbox"
            :disabled="props.disabled || field.disabled"
            :checked="!!props.model[field.prop]"
            @change="(e) => setField(field.prop, (e.target as HTMLInputElement).checked)"
          />
        </label>

        <select
          v-else-if="field.type === 'select'"
          class="ui-form__input"
          :disabled="props.disabled || field.disabled"
          :value="(props.model[field.prop] as string) ?? ''"
          @change="(e) => setField(field.prop, (e.target as HTMLSelectElement).value)"
        >
          <option value="">{{ field.placeholder || '请选择' }}</option>
          <option v-for="opt in field.options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
        </select>

        <p v-if="errors[field.prop]" class="ui-form__error">{{ errors[field.prop] }}</p>
      </div>
    </div>

    <div class="ui-form__footer">
      <slot name="extra" />
      <button type="submit" class="ui-form__submit">提交</button>
    </div>
  </form>
</template>

<style scoped>
.ui-form { display: flex; flex-direction: column; gap: 16px; }
.ui-form__item { display: flex; align-items: flex-start; gap: 12px; }
.ui-form__label { color: var(--ui-text); font-size: var(--ui-font-size-md); padding-top: 7px; }
.ui-form__control { flex: 1; }

.ui-form__input {
  width: 100%; border: 1px solid var(--ui-border); border-radius: var(--ui-radius);
  padding: 7px 12px; outline: none; background: var(--ui-bg); color: var(--ui-text);
}
.ui-form__input:focus { border-color: var(--ui-primary); }

.ui-form__option { display: inline-flex; align-items: center; gap: 6px; margin-right: 16px; color: var(--ui-text); }
.ui-form__error { margin: 4px 0 0; font-size: var(--ui-font-size-sm); color: var(--ui-danger); }
.ui-form__footer { display: flex; justify-content: flex-end; gap: 12px; align-items: center; }
.ui-form__submit {
  background: var(--ui-primary); border: 1px solid var(--ui-primary); color: #fff;
  border-radius: var(--ui-radius); padding: 7px 18px; cursor: pointer;
}
</style>
