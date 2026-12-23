<script lang="ts">
import type { VNode, Ref } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { FieldOptions, FieldState, FieldErrorState } from '@ui-sdk/vue/field'
import theme from '../theme/field'
import type { ComponentConfig } from '../types/tv'

type Field = ComponentConfig<typeof theme, AppConfig, 'field'>

export type { FieldState, FieldErrorState, FieldDescriptionState, FieldSetState, ValidityKey } from '@ui-sdk/vue/field'

// `error` is the one way to mark the field invalid, so UI SDK's `invalid` is left out
export interface FieldProps extends Omit<FieldOptions, 'invalid'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /** The name the control submits under, when it has none of its own. Also used to match form errors. */
  name?: string
  /** A regular expression to match form error names. Useful for components with array values such as a multiple Combobox, where errors include array indices in their name (e.g. `tags.0`). */
  errorPattern?: RegExp
  label?: string
  description?: string
  help?: string
  /**
   * An error from your code, like a form or a server: a message to show, or `true` to only mark the field invalid.
   * `false` hides every error, the browser's included.
   */
  error?: boolean | string
  hint?: string
  /**
   * @defaultValue 'md'
   */
  size?: Field['variants']['size']
  /** If true, validation on input will be active immediately instead of waiting for a blur event. */
  eagerValidation?: boolean
  /**
   * Delay in milliseconds before validating the form on input events.
   * @defaultValue `300`
   */
  validateOnInputDelay?: number
  /**
   * The orientation of the form field.
   * @defaultValue 'vertical'
   */
  orientation?: Field['variants']['orientation']
  class?: any
  ui?: Field['slots']
}

export interface FieldSlots {
  label?(props: { label: string | undefined, state: FieldState }): VNode[]
  hint?(props: { hint: string | undefined, state: FieldState }): VNode[]
  description?(props: { description: string | undefined, state: FieldState }): VNode[]
  help?(props: { help: string | undefined, state: FieldState }): VNode[]
  error?(props: { error: string | true | undefined, state: FieldErrorState }): VNode[]
  /** `state.disabled` includes the `disabled` of the form. */
  default?(props: { error: string | true | undefined, state: FieldState }): VNode[]
}
</script>

<script setup lang="ts">
import { computed, inject, provide, watch, useTemplateRef, onBeforeUnmount, toRaw } from 'vue'
import { Field as FieldRoot, FieldLabel, FieldDescription, FieldError } from '@ui-sdk/vue/field'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { formFieldInjectionKey, formErrorsInjectionKey, formInputsInjectionKey, formOptionsInjectionKey } from '../composables/useFormField'
import { omit } from '../utils'
import { tv } from '../utils/tv'
import { useFieldParts } from '../parts/field'
import type { FormError, FormFieldInjectedOptions } from '../types/form'

// An `invalid` attribute would reach UI SDK's Field and win over `error`, so the attributes are bound without it
defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<FieldProps>(), {
  error: undefined,
  orientation: 'vertical'
})
const slots = defineSlots<FieldSlots>()

const props = useComponentProps('field', _props, theme)

// What the group passes down to its children: without `theme`, the proxy leaves
// out the `'*'` and `app.config.ui.defaultVariants` defaults, which each child
// applies itself, so a child's own `<UTheme :props>` key still beats them
const providedProps = useComponentProps('field', _props)

const overrides = useComponentOverrides((ui: Field['AppConfig']['ui']) => ui.field)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: props.size,
  orientation: props.orientation
}))

// The parts take the classes of their theme slot from here. The hint and the help are unstyled descriptions styled by their own slot
useFieldParts(ui, () => props.ui)

const formErrors = inject<Ref<FormError[]> | null>(formErrorsInjectionKey, null)

const formOptions = inject(formOptionsInjectionKey, undefined)

// The state of the default slot is disabled with the form too, like the controls of Nuxt UI, so a control of your own can follow it.
// The parts only dim with the field's own `disabled`, so the `loading` of a submit doesn't make them flicker.
function controlState(state: FieldState): FieldState {
  if (!formOptions?.value.disabled || state.disabled) {
    return state
  }
  // Copied by hand: UI SDK reads the fields of its state lazily, so a spread is empty
  const { invalid, valid, focused, required } = state
  return { invalid, valid, focused, required, disabled: true }
}

// eslint-disable-next-line vue/no-dupe-keys
const error = computed(() => props.error === false ? undefined : props.error || formErrors?.value?.find(error => error.name === props.name || (props.errorPattern && error.name?.match(props.errorPattern)))?.message)

const message = computed(() => typeof error.value === 'string' && error.value ? error.value : undefined)

// An error from code shows now, `false` hides every error, and without either the browser's validation shows after a submit

const invalid = computed(() => error.value ? true : props.error === false ? false : undefined)

// While code marks the field invalid, the error part shows its message or the slot, and nothing without either.
// Otherwise it shows the browser's message for any problem.
const match = computed(() => invalid.value === true ? !!(message.value || slots.error) : undefined)

const rootRef = useTemplateRef<{ $el: HTMLElement }>('rootRef')

// The id UI SDK gives the control, read when the form reports its errors. The label points at it
function controlId() {
  const el = rootRef.value?.$el
  if (!el?.querySelector) {
    return undefined
  }

  return el.querySelector<HTMLLabelElement>('label[data-slot="field-label"][for]')?.htmlFor
    || el.querySelector('[aria-labelledby][id], input:not([type="hidden"])[id], textarea[id], select[id]')?.id
    || undefined
}

const formInputs = inject(formInputsInjectionKey, undefined)
let formInput: { id?: string, pattern?: RegExp } | undefined
function registerFormInput() {
  if (formInputs && props.name) {
    formInput = {
      get id() {
        return controlId()
      },
      pattern: props.errorPattern
    }
    formInputs.value[props.name] = formInput
  }
}

watch(() => [props.name, props.errorPattern] as const, registerFormInput, { immediate: true })
// Registers again when another field with the same name unmounts.
watch(() => props.name && formInputs?.value[props.name], (input) => {
  if (!input) {
    registerFormInput()
  }
})

onBeforeUnmount(() => {
  if (formInputs && props.name && toRaw(formInputs.value[props.name]) === formInput) {
    // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
    delete formInputs.value[props.name]
  }
})

provide(formFieldInjectionKey, computed(() => ({
  error: error.value,
  name: props.name,
  size: providedProps.size,
  disabled: props.disabled,
  eagerValidation: props.eagerValidation,
  validateOnInputDelay: props.validateOnInputDelay,
  errorPattern: props.errorPattern
}) as FormFieldInjectedOptions<FieldProps>))
</script>

<template>
  <FieldRoot
    ref="rootRef"
    :name="props.name"
    :disabled="props.disabled"
    :invalid="invalid"
    :debug="props.debug"
    :data-orientation="props.orientation"
    :class="props.class"
    v-bind="omit($attrs, ['invalid'])"
  >
    <template v-if="props.as" #render="{ props: part, children }">
      <component :is="props.as" v-bind="part">
        <component :is="children" />
      </component>
    </template>

    <template #default="{ state }">
      <div data-slot="field-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
        <div v-if="props.label || !!slots.label || props.hint || !!slots.hint" data-slot="field-label-wrapper" :class="ui.labelWrapper({ class: props.ui?.labelWrapper })">
          <FieldLabel v-if="props.label || !!slots.label">
            <slot name="label" :label="props.label" :state="state">
              {{ props.label }}
            </slot>
          </FieldLabel>
          <FieldDescription v-if="props.hint || !!slots.hint" unstyled>
            <template #render="{ props: part }">
              <span v-bind="part" data-slot="field-hint" :class="ui.hint({ class: props.ui?.hint })">
                <slot name="hint" :hint="props.hint" :state="state">
                  {{ props.hint }}
                </slot>
              </span>
            </template>
          </FieldDescription>
        </div>

        <FieldDescription v-if="props.description || !!slots.description">
          <slot name="description" :description="props.description" :state="state">
            {{ props.description }}
          </slot>
        </FieldDescription>
      </div>

      <div data-slot="field-container" :class="[(props.label || !!slots.label || props.description || !!slots.description) && ui.container({ class: props.ui?.container })]">
        <slot :error="error" :state="controlState(state)" />

        <FieldError v-slot="{ state: errorState }" :match="match">
          <slot name="error" :error="error" :state="errorState">
            {{ message ?? errorState.message }}
          </slot>
        </FieldError>

        <FieldDescription v-if="(props.help || !!slots.help) && !state.invalid" unstyled>
          <template #render="{ props: part }">
            <div v-bind="part" data-slot="field-help" :class="ui.help({ class: props.ui?.help })">
              <slot name="help" :help="props.help" :state="state">
                {{ props.help }}
              </slot>
            </div>
          </template>
        </FieldDescription>
      </div>
    </template>
  </FieldRoot>
</template>
