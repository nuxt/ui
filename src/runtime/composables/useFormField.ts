import { inject, computed, provide, getCurrentScope, onScopeDispose, useAttrs, useId } from 'vue'
import type { InjectionKey, Ref, ComputedRef } from 'vue'
import { useDebounceFn } from '@vueuse/core'
import type { UseEventBusReturn } from '@vueuse/core'
import type { FormFieldProps } from '../components/FormField.vue'
import type { FormErrorWithId, FormEvent, FormInputEvents, FormFieldInjectedOptions, FormInjectedOptions } from '../types/form'
import type { GetObjectField } from '../types/utils'

type Props<T> = {
  id?: string
  name?: string
  size?: GetObjectField<T, 'size'>
  color?: GetObjectField<T, 'color'>
  highlight?: boolean
  disabled?: boolean
}

export const formOptionsInjectionKey: InjectionKey<ComputedRef<FormInjectedOptions>> = Symbol('nuxt-ui.form-options')
export const formBusInjectionKey: InjectionKey<UseEventBusReturn<FormEvent<any>, string>> = Symbol('nuxt-ui.form-events')
export const formStateInjectionKey: InjectionKey<ComputedRef<Record<string, any> | undefined>> = Symbol('nuxt-ui.form-state')
export const formFieldInjectionKey: InjectionKey<ComputedRef<FormFieldInjectedOptions<FormFieldProps>> | undefined> = Symbol('nuxt-ui.form-field')
export const inputIdInjectionKey: InjectionKey<Ref<string | undefined>> = Symbol('nuxt-ui.input-id')
export const groupIdsInjectionKey: InjectionKey<Ref<ComputedRef<string>[]>> = Symbol('nuxt-ui.group-ids')
export const formInputsInjectionKey: InjectionKey<Ref<Record<string, { id?: string, pattern?: RegExp }>>> = Symbol('nuxt-ui.form-inputs')
export const formLoadingInjectionKey: InjectionKey<Readonly<Ref<boolean>>> = Symbol('nuxt-ui.form-loading')
export const formErrorsInjectionKey: InjectionKey<Readonly<Ref<FormErrorWithId[]>>> = Symbol('nuxt-ui.form-errors')

/**
 * Wires an input to its wrapping `<UFormField>` (id/name/aria, validation events, error-driven color).
 *
 * **Always pass the raw `_props`, never the `useComponentProps` proxy.**
 * The internal fallback `props?.x ?? formField?.value.x` must distinguish
 * "explicit prop" from "theme default" — passing the proxy would leak
 * `<UTheme :props>` defaults into the explicit slot and let theme size/color
 * silently override the wrapping field (regression-tested in `Theme.spec.ts`).
 *
 * To get `<UTheme :props>` to apply when no `<UFormField>` wraps the input,
 * fall back to the proxy at the `tv()` call site:
 *
 * ```ts
 * size: size.value ?? props.size,
 * color: color.value ?? props.color,
 * highlight: highlight.value ?? props.highlight,
 * disabled: disabled.value ?? props.disabled
 * ```
 *
 * `highlight` and `disabled` are Boolean props, which Vue auto-casts to `false`
 * when unset, so they are normalized back to `undefined` here. Otherwise the
 * `??` above would short-circuit on `false` and the proxy would never be read.
 *
 * Final precedence: `explicit > FormField > <UTheme :props> > app.config > withDefaults > tv defaults`,
 * matching what `useComponentProps` resolves.
 */
export function useFormField<T>(props?: Props<T>, opts?: { bind?: boolean, deferInputValidation?: boolean }) {
  const formOptions = inject(formOptionsInjectionKey, undefined)
  const formBus = inject(formBusInjectionKey, undefined)
  const formField = inject(formFieldInjectionKey, undefined)
  const inputId = inject(inputIdInjectionKey, undefined)
  const groupIds = inject(groupIdsInjectionKey, undefined)
  let ownId: ComputedRef<string> | undefined

  // Blocks the FormField injection to avoid duplicating events when nesting input components.
  provide(formFieldInjectionKey, undefined)

  if (formField && inputId) {
    if (opts?.bind === false) {
      // Removes for="..." attribute on label for RadioGroup and alike.
      inputId.value = undefined
      // The form still needs an id to point its errors to. RadioGroup and alike take `id` as an attribute.
      const attrs = useAttrs()
      const fallbackId = useId()
      const groupId = computed(() => props?.id ?? attrs.id as string | undefined ?? fallbackId)
      ownId = groupId
      if (groupIds) {
        groupIds.value = [...groupIds.value, groupId]
        onScopeDispose(() => {
          groupIds.value = groupIds.value.filter(id => id !== groupId)
        })
      }
    } else if (props?.id) {
      // Updates for="..." attribute on label if props.id is provided.
      inputId.value = props?.id
    }
  }

  function emitFormEvent(type: FormInputEvents, name?: string, flags?: { eager?: boolean, track?: boolean, validate?: boolean }) {
    if (formBus && formField && name) {
      formBus.emit({ type, name, ...flags })
    }
  }

  function emitFormBlur() {
    emitFormEvent('blur', formField?.value.name)
  }

  function emitFormFocus() {
    emitFormEvent('focus', formField?.value.name)
  }

  function emitFormChange() {
    emitFormEvent('change', formField?.value.name)
  }

  // The trailing call still fires after teardown, which would validate a field
  // that is no longer rendered when the input unmounts inside the debounce window.
  let disposed = false
  if (getCurrentScope()) {
    onScopeDispose(() => {
      disposed = true
    })
  }

  // Only the validation is debounced: the form tracks the input right away so a
  // submit within the delay isn't followed by a late dirty or validation.
  const validateInput = useDebounceFn(
    () => {
      if (disposed) return

      emitFormEvent('input', formField?.value.name, { eager: !opts?.deferInputValidation || formField?.value.eagerValidation, track: false })
    },
    formField?.value.validateOnInputDelay ?? formOptions?.value.validateOnInputDelay ?? 0
  )

  function emitFormInput() {
    emitFormEvent('input', formField?.value.name, { validate: false })
    return validateInput()
  }

  return {
    id: computed(() => props?.id ?? ownId?.value ?? inputId?.value),
    labelId: computed(() => formField?.value.labelId),
    name: computed(() => props?.name ?? formField?.value.name),
    size: computed(() => props?.size ?? formField?.value.size),
    color: computed(() => formField?.value.error ? 'error' : props?.color),
    highlight: computed(() => formField?.value.error ? true : (props?.highlight || undefined)),
    disabled: computed(() => formOptions?.value.disabled || formField?.value.disabled || props?.disabled || undefined),
    emitFormBlur,
    emitFormInput,
    emitFormChange,
    emitFormFocus,
    ariaAttrs: computed(() => {
      if (!formField?.value) return

      const descriptiveAttrs = ['error' as const, 'hint' as const, 'description' as const, 'help' as const]
        .filter(type => formField?.value?.[type])
        .map(type => `${formField?.value.ariaId}-${type}`) || []

      const attrs: Record<string, any> = {
        'aria-invalid': !!formField?.value.error
      }

      if (descriptiveAttrs.length > 0) {
        attrs['aria-describedby'] = descriptiveAttrs.join(' ')
      }

      return attrs
    })
  }
}
