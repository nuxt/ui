<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/form'
import type { FormSchema, FormError, FormInputEvents, FormErrorEvent, FormSubmitEvent, FormEvent, Form, FormErrorWithId, FormState, InferInput, InferOutput, FormData } from '../types/form'
import type { FormHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type FormConfig = ComponentConfig<typeof theme, AppConfig, 'form'>

export type FormProps<S extends FormSchema, T extends boolean = true, N extends boolean = false> = {
  id?: string | number
  /** Schema to validate the form state. Supports Standard Schema objects, Yup, Joi, and Superstructs. */
  schema?: S
  /** An object representing the current state of the form. */
  state?: N extends false ? FormState<S> : never
  /**
   * Custom validation function to validate the form state.
   * @param state - The current state of the form.
   * @returns A promise that resolves to an array of FormError objects, or an array of FormError objects directly.
   */
  validate?: (state: Partial<InferInput<S>>) => Promise<FormError[]> | FormError[]

  /**
   * The list of input events that trigger the form validation.
   * @remarks The form always validates on submit.
   * @defaultValue `['blur', 'change', 'input']`
   */
  validateOn?: FormInputEvents[]

  /** Disable all inputs inside the form. */
  disabled?: boolean

  /**
   * The `name` attribute of the form element.
   * For nested forms (`nested` is true), this is also used as the path of the form's state within its parent form.
   */
  name?: string

  /**
   * Delay in milliseconds before validating the form on input events.
   * @defaultValue `300`
   */
  validateOnInputDelay?: number
  /**
   * If true, applies schema transformations on submit.
   * @defaultValue `true`
   */
  transform?: T

  /**
   * If true, this form will attach to its parent Form and validate at the same time.
   * @defaultValue `false`
   */
  nested?: N & boolean

  /**
   * When `true`, all form elements will be disabled on `@submit` event.
   * This will cause any focused input elements to lose their focus state.
   * @defaultValue `true`
   */
  loadingAuto?: boolean
  class?: any
  ui?: FormConfig['slots']
  onSubmit?: ((event: FormSubmitEvent<FormData<S, T>>) => void) | (() => void)
} & /** @vue-ignore */ Omit<FormHTMLAttributes, 'name'>

export interface FormEmits<S extends FormSchema, T extends boolean = true> {
  submit: [event: FormSubmitEvent<FormData<S, T>>]
  error: [event: FormErrorEvent]
}

export interface FormSlots {
  default?(props: { errors: FormErrorWithId[], loading: boolean }): VNode[]
}
</script>

<script lang="ts" setup generic="S extends FormSchema, T extends boolean = true, N extends boolean = false">
import { provide, inject, nextTick, ref, onUnmounted, onMounted, computed, useId, readonly, reactive, useTemplateRef, unref, toRaw } from 'vue'
import { useEventBus } from '@vueuse/core'
import { formOptionsInjectionKey, formInputsInjectionKey, formBusInjectionKey, formLoadingInjectionKey, formErrorsInjectionKey, formStateInjectionKey } from '../composables/useFormField'
import { tv } from '../utils/tv'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { validateSchema, getAtPath, setAtPath } from '../utils/form'
import { FormValidationException } from '../types/form'

type I = InferInput<S>
type O = InferOutput<S>

const _props = withDefaults(defineProps<FormProps<S, T, N>>(), {
  validateOn() {
    return ['input', 'blur', 'change'] as FormInputEvents[]
  },
  validateOnInputDelay: 300,
  transform: () => true as T,
  loadingAuto: true
})

const emits = defineEmits<FormEmits<S, T>>()
defineSlots<FormSlots>()

const props = useComponentProps<FormProps<S, T, N>>('form', _props, theme)

const overrides = useComponentOverrides((ui: FormConfig['AppConfig']['ui']) => ui.form)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

const formId = props.id ?? useId() as string
const formRef = useTemplateRef('formRef')

const bus = useEventBus<FormEvent<I>>(`form-${formId}`)

const parentBus = props.nested === true && inject(
  formBusInjectionKey,
  undefined
)

const parentState = props.nested === true ? inject(formStateInjectionKey, undefined) : undefined
// eslint-disable-next-line vue/no-dupe-keys
const state = computed(() => {
  if (parentState?.value) {
    return props.name ? getAtPath(parentState.value, props.name) : parentState.value
  }
  return props.state
})

provide(formBusInjectionKey, bus)
provide(formStateInjectionKey, state)

const nestedForms = ref<Map<string | number, { validate: typeof _validate, clearDirty: () => void, reset: () => void, name?: string, api: Form<any> }>>(new Map())

onMounted(async () => {
  if (parentBus) {
    await nextTick()
    parentBus.emit({ type: 'attach', validate: _validate, clearDirty, reset, formId, name: props.name, api })
  }
})

onUnmounted(() => {
  bus.reset()
  if (parentBus) {
    parentBus.emit({ type: 'detach', formId })
  }
})

onMounted(async () => {
  bus.on(async (event) => {
    if (event.type === 'attach') {
      nestedForms.value.set(event.formId, { validate: event.validate, clearDirty: event.clearDirty, reset: event.reset, name: event.name, api: event.api as any })
      return
    }

    if (event.type === 'detach') {
      nestedForms.value.delete(event.formId)
      return
    }

    if (event.track !== false) {
      if (event.type === 'blur') {
        blurredFields.add(event.name)
      }

      if (event.type === 'change' || event.type === 'input') {
        dirtyFields.add(event.name)
        dirtyEpochs.set(event.name, epoch)
      }

      if (event.type === 'input') {
        inputEpochs.set(event.name, epoch)
      }

      touchedFields.add(event.name)
    }

    if (event.validate === false || !props.validateOn?.includes(event.type) || loading.value) return
    if (event.type === 'input' && (inputEpochs.get(event.name) !== epoch || !(event.eager || blurredFields.has(event.name)))) return

    const run = (validationRuns.get(event.name) ?? 0) + 1
    validationRuns.set(event.name, run)
    const startEpoch = epoch

    await _validate({
      name: event.name,
      silent: true,
      nested: false,
      isCurrent: () => validationRuns.get(event.name) === run && epoch === startEpoch
    })
  })
})

const errors = ref<FormErrorWithId[]>([])

provide(formErrorsInjectionKey, errors)

const inputs = ref<{ [P in keyof I]?: { id?: string, pattern?: RegExp } }>({})
provide(formInputsInjectionKey, inputs as any)

const dirtyFields: Set<keyof I> = reactive(new Set<keyof I>())
const touchedFields: Set<keyof I> = reactive(new Set<keyof I>())
const blurredFields: Set<keyof I> = reactive(new Set<keyof I>())

// Bumped on every full validation (submit, `validate()`, a parent validating its nested forms) and reset:
// input typed and validations started before it are stale.
let epoch = 0
// Bumped on every reset: a submit whose validation was still running submits nothing
let resets = 0
const inputEpochs = new Map<keyof I, number>()
const validationRuns = new Map<keyof I, number>()
const dirtyEpochs = new Map<keyof I, number>()

function clearDirty() {
  // Fields edited since the last full validation (during an async `onSubmit`) stay dirty
  for (const field of dirtyFields) {
    if (dirtyEpochs.get(field) !== epoch) dirtyFields.delete(field)
  }
  for (const form of nestedForms.value.values()) {
    form.clearDirty()
  }
}

// A native reset puts the fields back as they were: no errors, nothing dirty, touched or blurred.
// The controls skip the form events of the reset, and validations still running are stale.
function reset() {
  epoch++
  resets++
  api.clear()
  dirtyFields.clear()
  touchedFields.clear()
  blurredFields.clear()
  for (const form of nestedForms.value.values()) {
    form.reset()
  }
}

// Like UI SDK's controls, once the event is over: a listener can still cancel the reset
function onReset(event: Event) {
  setTimeout(() => {
    if (!event.defaultPrevented) {
      reset()
    }
  })
}

function resolveErrorIds(errs: FormError[]): FormErrorWithId[] {
  return errs.map(err => ({
    ...err,
    id: err?.name ? inputs.value[err.name]?.id : undefined
  }))
}

const transformedState = ref<O | null>(null)

async function getErrors(): Promise<FormErrorWithId[]> {
  let errs = props.validate ? (await props.validate(state.value)) ?? [] : []

  if (props.schema) {
    const { errors, result } = await validateSchema(state.value, props.schema)
    if (errors) {
      errs = errs.concat(errors)
    } else {
      transformedState.value = result
    }
  }

  return resolveErrorIds(errs)
}

type ValidateOpts<Silent extends boolean, Transform extends boolean> = { name?: keyof I | (keyof I)[], silent?: Silent, nested?: boolean, transform?: Transform, isCurrent?: () => boolean }
async function _validate<T extends boolean>(opts: ValidateOpts<false, T>): Promise<FormData<S, T>>
async function _validate<T extends boolean>(opts: ValidateOpts<true, T>): Promise<FormData<S, T> | false>
async function _validate<T extends boolean>(opts: ValidateOpts<boolean, boolean> = { silent: false, nested: false, transform: false }): Promise<FormData<S, T> | false> {
  const names = opts.name && !Array.isArray(opts.name) ? [opts.name] : opts.name as (keyof O)[]
  const start = names ? epoch : ++epoch

  // Validate nested forms if needed
  let nestedResults: any[] = []
  let nestedErrors: FormError[] = []

  if (!names && opts.nested) {
    const validations = Array.from(nestedForms.value.values()).map(form =>
      validateNestedForm(form, opts)
    )
    const results = await Promise.all(validations)

    nestedErrors = results
      .filter(r => r.error)
      .flatMap(r => r.error!.errors.map(e => addFormPath(e, r.name)))

    nestedResults = results.filter(r => r.output !== undefined)
  }

  // Get all errors
  const currentErrors = await getErrors()
  if (opts.isCurrent?.() === false) return false

  const allErrors = [...currentErrors, ...nestedErrors]

  // Only the targeted fields decide the result, errors on other fields are kept as is
  let failedErrors = allErrors
  if (names) {
    const matchesNames = nameMatcher(names)
    failedErrors = allErrors.filter(matchesNames)
    errors.value = [...errors.value.filter(error => !matchesNames(error)), ...failedErrors]
  } else if (epoch === start) {
    // A reset or a newer full validation ran meanwhile: the errors are theirs
    errors.value = allErrors
  }

  // Handle validation failure
  if (failedErrors.length) {
    if (opts.silent) return false
    throw new FormValidationException(formId, failedErrors)
  }

  // Apply transformations
  if (opts.transform) {
    let output = transformedState.value
    nestedResults.forEach((result) => {
      if (result.name) {
        setAtPath(transformedState.value, result.name, result.output)
      } else {
        // A parent without a schema has no output yet, merge into a copy of the state
        output = Object.assign(output ?? { ...toRaw(state.value) }, result.output)
      }
    })
    return output ?? state.value
  }

  return state.value as FormData<S, T>
}

const loading = ref(false)
provide(formLoadingInjectionKey, readonly(loading))

async function onSubmitWrapper(payload: Event) {
  const event = payload as FormSubmitEvent<FormData<S, T>>
  // Read the controls before `loadingAuto` disables them, a disabled control is left out of a `FormData`
  event.formData = formRef.value instanceof HTMLFormElement
    ? new FormData(formRef.value, (payload as SubmitEvent).submitter)
    : new FormData()

  loading.value = !!props.loadingAuto
  const start = resets

  try {
    event.data = await _validate({ nested: true, transform: props.transform })
    // Reset while it validated: what it would submit is gone
    if (resets !== start) return
    await props.onSubmit?.(event)
    clearDirty()
  } catch (error) {
    if (!(error instanceof FormValidationException)) {
      throw error
    }
    if (resets !== start) return

    const errorEvent: FormErrorEvent = {
      ...event,
      errors: error.errors
    }

    // Enable the fields again first, so a listener can focus the first one in error
    loading.value = false
    await nextTick()
    emits('error', errorEvent)
  } finally {
    loading.value = false
  }
}

// eslint-disable-next-line vue/no-dupe-keys
const disabled = computed(() => props.disabled || loading.value)

provide(formOptionsInjectionKey, computed(() => ({
  disabled: disabled.value,
  validateOnInputDelay: props.validateOnInputDelay
})))

// Simple helper functions for nested forms
async function validateNestedForm(form: { validate: typeof _validate, name?: string }, opts: ValidateOpts<boolean, boolean>) {
  try {
    const result = await form.validate({ ...opts, silent: false })
    return { name: form.name, output: result }
  } catch (error: unknown) {
    if (!(error instanceof FormValidationException)) throw error
    return { name: form.name, error }
  }
}

function addFormPath(error: FormError, formPath?: string): FormError {
  if (!formPath || !error.name) return error
  return { ...error, name: formPath + '.' + error.name }
}

function stripFormPath(error: FormError, formPath: string): FormError {
  const prefix = formPath + '.'
  const name = error?.name?.startsWith(prefix)
    ? error.name.substring(prefix.length)
    : error.name
  return { ...error, name }
}

function filterFormErrors(errors: FormError[], formPath?: string): FormError[] {
  if (!formPath) return errors

  return errors
    .filter(e => e?.name?.startsWith(formPath + '.'))
    .map(e => stripFormPath(e, formPath))
}

function getFormErrors(form: { name?: string, api: Form<any> }): FormErrorWithId[] {
  return form.api.getErrors().map(e =>
    form.name ? { ...e, name: form.name + '.' + e.name } : e
  )
}

function matchesTarget(target: keyof I | string | RegExp | undefined, path?: string): boolean {
  if (!target || !path) return true
  if (target instanceof RegExp) return target.test(path)
  return path === target || (typeof target === 'string' && target.startsWith(path + '.'))
}

function getNestedTarget(target: keyof I | string | RegExp | undefined, formPath: string): keyof I | string | RegExp | undefined {
  if (!target || target instanceof RegExp) return target
  if (formPath === target) return undefined
  if (typeof target === 'string' && target.startsWith(formPath + '.')) {
    return target.substring(formPath.length + 1)
  }
  return target
}

function nameMatcher(names: (keyof O)[]): (error: FormErrorWithId) => boolean {
  const nameSet = new Set(names)
  const patterns = names
    .map(name => inputs.value?.[name]?.pattern)
    .filter(Boolean) as RegExp[]

  return (error) => {
    if (!error.name) return false
    if (nameSet.has(error.name)) return true
    return patterns.some(pattern => pattern.test(error.name!))
  }
}

function filterErrorsByTarget(currentErrors: FormErrorWithId[], target: keyof I | string | RegExp): FormErrorWithId[] {
  return currentErrors.filter(err =>
    target instanceof RegExp
      ? !(err.name && target.test(err.name))
      : !err.name || err.name !== target
  )
}

function isLocalError(error: FormError): boolean {
  return !error.name || !!inputs.value[error.name]
}

const api = {
  validate: _validate,
  errors,

  setErrors(errs: FormError[], name?: keyof I | string | RegExp) {
    // Handle local errors
    const localErrors = resolveErrorIds(errs.filter(isLocalError))

    // Handle nested form errors
    const nestedErrors: FormErrorWithId[] = []
    for (const form of nestedForms.value.values()) {
      if (matchesTarget(name, form.name)) {
        const formErrors = filterFormErrors(errs, form.name)
        form.api.setErrors(formErrors, getNestedTarget(name, form.name || ''))
        nestedErrors.push(...getFormErrors(form as any))
      }
    }

    if (name) {
      const keepErrors = filterErrorsByTarget(errors.value, name)
      errors.value = [...keepErrors, ...localErrors, ...nestedErrors]
    } else {
      errors.value = [...localErrors, ...nestedErrors]
    }
  },

  async submit() {
    if (formRef.value instanceof HTMLFormElement && formRef.value.reportValidity() === false) {
      return
    }

    await onSubmitWrapper(new Event('submit'))
  },

  getErrors(name?: keyof I | string | RegExp) {
    if (!name) return errors.value

    return errors.value.filter(err =>
      name instanceof RegExp
        ? err.name && name.test(err.name)
        : err.name === name
    )
  },

  clear(name?: keyof I | string | RegExp) {
    // Keep local errors not matching the target
    const localErrors = name
      ? errors.value.filter(err =>
          isLocalError(err)
          && (name instanceof RegExp
            ? !(err.name && name.test(err.name))
            : err.name !== name)
        )
      : []

    // Clear from nested forms and collect remaining errors
    const nestedErrors: FormError[] = []
    for (const form of nestedForms.value.values()) {
      // A RegExp is written against the parent's prefixed names, so it cannot be
      // re-tested inside the nested form and clears it whole.
      if (matchesTarget(name, form.name)) form.api.clear(name instanceof RegExp ? undefined : getNestedTarget(name, form.name || ''))
      nestedErrors.push(...getFormErrors(form as any))
    }

    errors.value = [...localErrors, ...nestedErrors]
  },

  disabled,
  loading,
  dirty: computed(() => !!dirtyFields.size || Array.from(nestedForms.value.values()).some(form => unref(form.api.dirty))),
  dirtyFields: readonly(dirtyFields),
  blurredFields: readonly(blurredFields),
  touchedFields: readonly(touchedFields)
} satisfies Form<S>

defineExpose(api)
</script>

<template>
  <component
    :is="parentBus ? 'div' : 'form'"
    :id="formId"
    ref="formRef"
    :name="parentBus ? undefined : props.name"
    :method="parentBus ? undefined : 'post'"
    data-slot="form"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @submit.prevent="onSubmitWrapper"
    @reset="onReset"
  >
    <slot :errors="errors" :loading="loading" />
  </component>
</template>
