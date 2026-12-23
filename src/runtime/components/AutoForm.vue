<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import { toRaw, reactive, computed, watch, shallowReactive, useTemplateRef } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { StandardJSONSchemaV1 } from '@standard-schema/spec'
import theme from '../theme/auto-form'
import type { ButtonProps } from './Button.vue'
import type { FormProps } from './Form.vue'
import type { FormFieldProps } from './FormField.vue'
import type { InputProps } from './Input.vue'
import type { TextareaProps } from './Textarea.vue'
import type { InputNumberProps } from './InputNumber.vue'
import type { CheckboxProps } from './Checkbox.vue'
import type { SwitchProps } from './Switch.vue'
import type { SelectMenuProps } from './SelectMenu.vue'
import type { RadioGroupProps } from './RadioGroup.vue'
import type { PinInputProps } from './PinInput.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { FormData, FormErrorEvent, FormSchema, FormSubmitEvent, InferInput } from '../types/form'
import type { FormHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type AutoForm = ComponentConfig<typeof theme, AppConfig, 'autoForm'>

type AutoFormFieldBase = Omit<FormFieldProps, 'name' | 'as' | 'orientation' | 'ui' | 'class'> & {
  name: string
  /** The initial value of the field in the form state. */
  defaultValue?: unknown
  class?: any
}

export type AutoFormInputField = AutoFormFieldBase & Omit<InputProps, 'name' | 'defaultValue'>
export type AutoFormTextareaField = AutoFormFieldBase & Omit<TextareaProps, 'name' | 'defaultValue'> & { type: 'textarea' }
export type AutoFormNumberField = AutoFormFieldBase & Omit<InputNumberProps, 'name' | 'defaultValue'> & { type: 'number' }
export type AutoFormCheckboxField = AutoFormFieldBase & Omit<CheckboxProps, 'name' | 'defaultValue'> & { type: 'checkbox' }
export type AutoFormSwitchField = AutoFormFieldBase & Omit<SwitchProps, 'name' | 'defaultValue'> & { type: 'switch' }
export type AutoFormSelectField = AutoFormFieldBase & Omit<SelectMenuProps, 'name' | 'defaultValue'> & { type: 'select' }
export type AutoFormRadioField = AutoFormFieldBase & Omit<RadioGroupProps, 'name' | 'defaultValue'> & { type: 'radio' }
export type AutoFormOtpField = AutoFormFieldBase & Omit<PinInputProps, 'name' | 'type' | 'otp' | 'defaultValue'> & { type: 'otp' }

export type AutoFormField
  = | AutoFormTextareaField
    | AutoFormNumberField
    | AutoFormCheckboxField
    | AutoFormSwitchField
    | AutoFormSelectField
    | AutoFormRadioField
    | AutoFormOtpField
    | AutoFormInputField

export interface AutoFormProps<T extends FormSchema = FormSchema<object>> extends /** @vue-ignore */ FormHTMLAttributes {
  /**
   * The fields to render, in order. When the `schema` describes itself as JSON Schema (Zod 4.2+, ArkType 2.1.28+ or Valibot through `toStandardJsonSchema`),
   * the fields come from it and these entries are merged onto them by `name`.
   */
  fields?: AutoFormField[]
  schema?: T
  /** The form state. Defaults to a state built from each field's `defaultValue`. */
  state?: Partial<InferInput<T>>
  validate?: FormProps<T>['validate']
  validateOn?: FormProps<T>['validateOn']
  validateOnInputDelay?: FormProps<T>['validateOnInputDelay']
  disabled?: FormProps<T>['disabled']
  loadingAuto?: FormProps<T>['loadingAuto']
  onSubmit?: FormProps<T>['onSubmit']
  /**
   * Display a submit button after the fields. Set to `false` to hide it.
   * `{ label: 'Continue', block: true }`{lang="ts-type"}
   */
  submit?: Omit<ButtonProps, LinkPropsKeys> | false
  loading?: ButtonProps['loading']
  class?: any
  ui?: AutoForm['slots']
}

export type AutoFormEmits<T extends object> = {
  submit: [payload: FormSubmitEvent<T>]
  error: [payload: FormErrorEvent]
}

type FieldName<T> = keyof T extends string ? keyof T : never

type DynamicFieldSlots<T> = Record<`${FieldName<T>}-field` | (string & {}), (props: { field: AutoFormField, state: T }) => VNode[]>

type DynamicFormFieldSlots<T> = Record<`${FieldName<T>}-${'label' | 'description' | 'hint' | 'help' | 'error'}` | (string & {}), (props?: {}) => VNode[]>

export type AutoFormSlots<T extends object = object> = {
  default?(props: { state: T }): VNode[]
  submit?(props: { loading: boolean | undefined }): VNode[]
} & DynamicFieldSlots<T> & DynamicFormFieldSlots<T>

type JsonSchema = {
  type?: string | string[]
  title?: string
  description?: string
  default?: unknown
  enum?: unknown[]
  format?: string
  minimum?: number
  maximum?: number
  minLength?: number
  maxLength?: number
  properties?: Record<string, JsonSchema>
  required?: string[]
  anyOf?: JsonSchema[]
  const?: unknown
  $ref?: string
  $defs?: Record<string, JsonSchema>
}

const inputTypes: Record<string, string> = {
  email: 'email',
  uri: 'url',
  date: 'date',
  time: 'time'
}

function humanize(name: string) {
  const words = name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').trim().toLowerCase()

  return words.charAt(0).toUpperCase() + words.slice(1)
}

function safeBound(value?: number) {
  return value !== undefined && Math.abs(value) < Number.MAX_SAFE_INTEGER ? value : undefined
}

// A Zod schema with a `.meta({ id })` moves to `$defs`, and what's set on top of it, like a default, sits next to the `$ref`
function resolveRef(schema: JsonSchema, defs?: Record<string, JsonSchema>): JsonSchema {
  // A `/` in the id is written `~1`, a `~` is written `~0`
  const target = schema.$ref && defs?.[schema.$ref.replace('#/$defs/', '').replace(/~1/g, '/').replace(/~0/g, '~')]

  // An id set on top of another gives a definition that is a `$ref` itself
  return target ? { ...resolveRef(target, defs), ...schema } : schema
}

function fieldFromJsonSchema(name: string, schema: JsonSchema, required: boolean, defs?: Record<string, JsonSchema>): AutoFormField | undefined {
  const property = resolveRef(schema, defs)
  // `.nullable()` gives `anyOf: [{ type: 'string' }, { type: 'null' }]`, a union of literals `anyOf: [{ const: 'a' }, { const: 'b' }]`
  // and a nullable union of literals nests it: `anyOf: [{ anyOf: [...] }, { type: 'null' }]`
  const anyOf = property.anyOf?.map(item => resolveRef(item, defs)).flatMap(item => item.anyOf?.map(item => resolveRef(item, defs)) ?? [item])
  const options = anyOf?.filter(item => item.type !== 'null')
  const node = options?.length === 1 ? options[0]! : property
  // `.nullable()` on a primitive gives `type: ['number', 'null']`
  const types = (Array.isArray(node.type) ? node.type : [node.type]).filter(type => type !== 'null')
  const type = types.length === 1 ? types[0] : undefined
  const nullable = options?.length !== anyOf?.length || types.length !== [node.type].flat().length
  const values = options && options.length > 1 && options.every(item => 'const' in item) ? options.map(item => item.const) : node.enum
  const field: AutoFormFieldBase = {
    name,
    label: property.title ?? node.title ?? humanize(name),
    description: property.description ?? node.description,
    required: required || undefined,
    defaultValue: property.default !== undefined ? property.default : node.default
  }

  if (Array.isArray(values)) {
    return { ...field, type: 'select', items: values } as AutoFormSelectField
  }

  switch (type) {
    case 'boolean':
      // An untouched checkbox reads as unchecked, so its value starts as `false`
      return { ...field, type: 'checkbox', defaultValue: field.defaultValue === undefined ? false : field.defaultValue } as AutoFormCheckboxField
    case 'number':
    case 'integer':
      // A `number` takes decimals, only an `integer` snaps to the step
      // `.int()` bounds the value to safe integers, which would make an empty field step to `-9007199254740991`
      return { ...field, type: 'number', min: safeBound(node.minimum), max: safeBound(node.maximum), stepSnapping: type === 'integer', ...(nullable ? { modelModifiers: { nullable: true } } : {}) } as AutoFormNumberField
    case 'string':
      return {
        ...field,
        type: (node.format && inputTypes[node.format]) || 'text',
        minlength: node.minLength,
        maxlength: node.maxLength,
        ...(node.format === 'email' ? { autocomplete: 'email' } : {}),
        // A cleared input goes back to what the schema accepts instead of `''`
        ...(nullable ? { modelModifiers: { nullable: true } } : !required ? { modelModifiers: { optional: true } } : {})
      } as AutoFormInputField
    // Objects and arrays need their own inputs: an entry in `fields` and its `#<name>-field` slot
    case 'object':
    case 'array':
      return
    // A type JSON Schema can't describe, like a `Date`, gets no input that could validate
    case undefined:
      return
    default:
      return field as AutoFormInputField
  }
}

/**
 * Builds the fields of a schema that implements Standard JSON Schema, `undefined` when it doesn't.
 */
export function fieldsFromSchema(schema: unknown): AutoFormField[] | undefined {
  // A schema kept in a `ref` is a proxy, which the conversion of Zod rejects
  const converter = (toRaw(schema) as Partial<StandardJSONSchemaV1> | undefined)?.['~standard']?.jsonSchema
  if (!converter) {
    return
  }

  let json: JsonSchema
  try {
    // A Zod type JSON Schema can't express, like `z.date()`, becomes `{}` instead of throwing
    json = converter.input({ target: 'draft-2020-12', libraryOptions: { unrepresentable: 'any' } }) as JsonSchema
  } catch {
    return
  }

  const { properties, required = [] } = resolveRef(json, json.$defs)
  if (!properties) {
    return
  }

  return Object.entries(properties)
    .map(([name, property]) => fieldFromJsonSchema(name, property, required.includes(name), json.$defs))
    .filter((field): field is AutoFormField => !!field)
}

</script>

<script setup lang="ts" generic="T extends FormSchema">
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { omit, pick } from '../utils'
import { tv } from '../utils/tv'
import UButton from './Button.vue'
import UForm from './Form.vue'
import UFormField from './FormField.vue'
import UInput from './Input.vue'
import UTextarea from './Textarea.vue'
import UInputNumber from './InputNumber.vue'
import UCheckbox from './Checkbox.vue'
import USwitch from './Switch.vue'
import USelectMenu from './SelectMenu.vue'
import URadioGroup from './RadioGroup.vue'
import UPinInput from './PinInput.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<AutoFormProps<T>>()
const emits = defineEmits<AutoFormEmits<FormData<T>>>()

type State = InferInput<T>

const slots = defineSlots<AutoFormSlots<State>>()

const props = useComponentProps<AutoFormProps<T>>('autoForm', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as AutoForm['AppConfig']
const overrides = useComponentOverrides((ui: AutoForm['AppConfig']['ui']) => ui.autoForm)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

const schemaFields = computed(() => fieldsFromSchema(props.schema))

// eslint-disable-next-line vue/no-dupe-keys
const fields = computed<AutoFormField[]>(() => {
  const derived = schemaFields.value
  if (!derived) {
    // A copy, so a field pushed in place reaches the state watcher
    return [...(props.fields || [])]
  }

  const overrides = new Map((props.fields || []).map(field => [field.name, field]))
  const extra = (props.fields || []).filter(field => !derived.some(({ name }) => name === field.name))

  return [...derived.map(field => ({ ...field, ...overrides.get(field.name) }) as AutoFormField), ...extra]
})

const internalState = reactive<Record<string, any>>({})

// eslint-disable-next-line vue/no-dupe-keys
const state = computed(() => (props.state ?? internalState) as Record<string, any>)

// Each default is set once per state, so a field the user cleared stays empty when `fields` changes
const defaultsSet = new Set<string>()

watch([fields, state], ([fields, state], [, previousState]) => {
  if (state !== previousState) {
    defaultsSet.clear()
  }

  for (const field of fields) {
    if (field.defaultValue === undefined || defaultsSet.has(field.name)) continue

    defaultsSet.add(field.name)
    if (state[field.name] === undefined) {
      state[field.name] = field.defaultValue
    }
  }
}, { immediate: true })

const formRef = useTemplateRef('formRef')
const passwordVisibility = reactive<Record<string, boolean>>({})
const passwordRefs = shallowReactive<Record<string, { inputRef?: HTMLInputElement | null } | null>>({})

const formFieldKeys = ['errorPattern', 'help', 'error', 'hint', 'size', 'required', 'eagerValidation', 'validateOnInputDelay']
const formFieldSlots = ['label', 'description', 'hint', 'help', 'error'] as const

// Checkbox and Switch render their own label and description
function hasInlineLabel(field: AutoFormField) {
  return field.type === 'checkbox' || field.type === 'switch'
}

function formFieldProps(field: AutoFormField) {
  return pick(field as Record<string, any>, ['name', ...formFieldKeys, ...(hasInlineLabel(field) ? [] : ['label', 'description'])])
}

function controlProps(field: AutoFormField): Record<string, any> {
  // Checkbox and Switch show the required mark next to their own label
  const keys = [...formFieldKeys.filter(key => key !== 'required' || !hasInlineLabel(field)), 'defaultValue', ...(hasInlineLabel(field) ? [] : ['label', 'description'])]
  // Only Input takes the field `type`
  if (['textarea', 'number', 'checkbox', 'switch', 'select', 'radio', 'otp'].includes(field.type as string)) {
    keys.push('type')
  }

  return omit(field as Record<string, any>, keys)
}

function fieldSlots(field: AutoFormField) {
  return formFieldSlots.filter(slot => !!slots[`${field.name}-${slot}`])
}

defineExpose({
  formRef,
  state
})
</script>

<template>
  <UForm
    ref="formRef"
    :state="(state as any)"
    :schema="props.schema"
    :validate="props.validate"
    :validate-on="props.validateOn"
    :validate-on-input-delay="props.validateOnInputDelay"
    :disabled="props.disabled"
    :loading-auto="props.loadingAuto"
    data-slot="auto-form"
    novalidate
    v-bind="$attrs"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @submit="props.onSubmit"
    @error="emits('error', $event)"
  >
    <UFormField
      v-for="field in fields"
      :key="field.name"
      v-bind="formFieldProps(field)"
    >
      <slot :name="`${field.name}-field`" :field="field" :state="(state as State)">
        <UCheckbox
          v-if="field.type === 'checkbox'"
          v-model="state[field.name]"
          v-bind="controlProps(field)"
        />
        <USwitch
          v-else-if="field.type === 'switch'"
          v-model="state[field.name]"
          v-bind="controlProps(field)"
        />
        <USelectMenu
          v-else-if="field.type === 'select'"
          v-model="state[field.name]"
          data-slot="auto-form-control"
          :class="ui.control({ class: props.ui?.control })"
          v-bind="controlProps(field)"
        />
        <URadioGroup
          v-else-if="field.type === 'radio'"
          v-model="state[field.name]"
          v-bind="controlProps(field)"
        />
        <UPinInput
          v-else-if="field.type === 'otp'"
          v-model="state[field.name]"
          v-bind="controlProps(field)"
          otp
        />
        <UTextarea
          v-else-if="field.type === 'textarea'"
          v-model="state[field.name]"
          data-slot="auto-form-control"
          :class="ui.control({ class: props.ui?.control })"
          v-bind="controlProps(field)"
        />
        <UInputNumber
          v-else-if="field.type === 'number'"
          v-model="state[field.name]"
          data-slot="auto-form-control"
          :class="ui.control({ class: props.ui?.control })"
          v-bind="controlProps(field)"
        />
        <UInput
          v-else-if="field.type === 'password'"
          :ref="(el: any) => { passwordRefs[field.name] = el }"
          v-model="state[field.name]"
          data-slot="auto-form-control"
          :class="ui.control({ class: props.ui?.control })"
          v-bind="controlProps(field)"
          :type="passwordVisibility[field.name] ? 'text' : 'password'"
        >
          <template #trailing>
            <UButton
              color="neutral"
              variant="ghost"
              :icon="passwordVisibility[field.name] ? appConfig.ui.icons.eyeOff : appConfig.ui.icons.eye"
              :aria-label="passwordVisibility[field.name] ? t('autoForm.hidePassword') : t('autoForm.showPassword')"
              :aria-pressed="!!passwordVisibility[field.name]"
              :aria-controls="passwordRefs[field.name]?.inputRef?.id"
              @click="passwordVisibility[field.name] = !passwordVisibility[field.name]"
            />
          </template>
        </UInput>
        <UInput
          v-else
          v-model="state[field.name]"
          data-slot="auto-form-control"
          :class="ui.control({ class: props.ui?.control })"
          v-bind="controlProps(field)"
        />
      </slot>

      <template v-for="slot in fieldSlots(field)" :key="slot" #[slot]>
        <slot :name="`${field.name}-${slot}`" />
      </template>
    </UFormField>

    <slot :state="(state as State)" />

    <slot v-if="props.submit !== false" name="submit" :loading="props.loading">
      <UButton
        type="submit"
        :label="t('autoForm.submit')"
        block
        :loading="props.loading"
        :loading-auto="props.loadingAuto ?? true"
        v-bind="props.submit"
      />
    </slot>
  </UForm>
</template>
