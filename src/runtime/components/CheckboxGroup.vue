<script lang="ts">
import type { VNode } from 'vue'
import type { AriaDataAttributes, LooseItem } from '../types/utils'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { CheckboxGroupOptions, CheckboxGroupValueChangeReason } from '@ui-sdk/vue/checkbox'
import checkboxTheme from '../theme/checkbox'
import theme from '../theme/checkbox-group'
import type { CheckboxProps } from './Checkbox.vue'
import type { IconProps } from './Icon.vue'
import type { ComponentConfig } from '../types/tv'

type CheckboxGroup = ComponentConfig<typeof theme, AppConfig, 'checkboxGroup'>

export type { CheckboxGroupValueChangeReason, CheckboxGroupChangeOptions, CheckboxGroupState } from '@ui-sdk/vue/checkbox'
type Checkbox = ComponentConfig<typeof checkboxTheme, AppConfig, 'checkbox'>

/** The classes of each item's parts: the field around it (`item`), its checkbox and what the `checkbox` theme styles. */
type CheckboxGroupItemUI = Partial<Pick<CheckboxGroup['slots'], 'item' | 'container' | 'checkbox' | 'indicator' | 'icon' | 'wrapper' | 'label' | 'description'>>

interface CheckboxGroupItemBase extends AriaDataAttributes {
  label?: string
  description?: string
  disabled?: boolean
  /** What the group's value holds while this item is checked. Always a string, defaults to the index as a string. */
  value?: string
  /**
   * The icon displayed when checked, or above the label when `indicator` is `hidden`.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  class?: any
  ui?: CheckboxGroupItemUI
}

/**
 * A checkbox of the group, or its label as a string, which is also its value.
 * An object item takes the custom fields `TMeta` adds, like `CheckboxGroupItem<{ count: number }>`. They reach the slots typed.
 */
export type CheckboxGroupItem<TMeta extends object = {}> = LooseItem<string | (CheckboxGroupItemBase & TMeta)>

export interface CheckboxGroupSelectAll {
  /**
   * The label of the checkbox that checks every item.
   * @defaultValue t('checkboxGroup.selectAll')
   */
  label?: string
  description?: string
  class?: any
}

export interface CheckboxGroupProps<T extends CheckboxGroupItem = CheckboxGroupItem> extends Omit<CheckboxGroupOptions, 'value' | 'defaultValue' | 'onValueChange' | 'allValues'>, Pick<CheckboxProps, 'color' | 'highlight' | 'indicator' | 'icon' | 'indeterminateIcon'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  legend?: string
  items?: T[]
  /** The checked items' values, in the order of the items. Can be bound with `v-model`. */
  modelValue?: string[]
  /** The values checked at first, when uncontrolled. A form reset returns to them. */
  defaultValue?: string[]
  /**
   * Render a first checkbox that checks or unchecks every enabled item, and shows mixed while some are checked.
   * It submits nothing itself.
   * @defaultValue false
   */
  selectAll?: boolean | CheckboxGroupSelectAll
  /**
   * @defaultValue 'md'
   */
  size?: CheckboxGroup['variants']['size']
  /**
   * @defaultValue 'list'
   */
  variant?: CheckboxGroup['variants']['variant']
  /**
   * The orientation the checkboxes are laid out.
   * @defaultValue 'vertical'
   */
  orientation?: CheckboxGroup['variants']['orientation']
  class?: any
  ui?: CheckboxGroup['slots']
}

export interface CheckboxGroupEmits {
  'update:modelValue': [value: string[]]
  'valueChange': [value: string[], details: ChangeDetails<CheckboxGroupValueChangeReason>]
  'change': [event: Event]
}

type SlotProps<T extends CheckboxGroupItem> = (props: { item: Exclude<T, string> & { value: string } }) => VNode[]

export interface CheckboxGroupSlots<T extends CheckboxGroupItem = CheckboxGroupItem> {
  legend?(props?: {}): VNode[]
  label?: SlotProps<T>
  description?: SlotProps<T>
}
</script>

<script setup lang="ts" generic="T extends CheckboxGroupItem">
import { computed, useId } from 'vue'
import { CheckboxGroup as CheckboxGroupRoot, Checkbox, CheckboxIndicator, createCheckboxGroupController } from '@ui-sdk/vue/checkbox'
import { Field, FieldLabel, FieldDescription } from '@ui-sdk/vue/field'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { useModelValue } from '../utils/field'
import { getItemAttrs } from '../utils/attributes'
import { tv } from '../utils/tv'
import { usePartClasses } from '../utils/parts'
import { field } from '@ui-sdk/core/field'
import { checkbox, checkboxGroup } from '@ui-sdk/core/checkbox'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<CheckboxGroupProps<T>>(), {
  orientation: 'vertical'
})
const emits = defineEmits<CheckboxGroupEmits>()
const slots = defineSlots<CheckboxGroupSlots<T>>()

const props = useComponentProps<CheckboxGroupProps<T>>('checkboxGroup', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Checkbox['AppConfig']
const overrides = useComponentOverrides((ui: CheckboxGroup['AppConfig']['ui']) => ui.checkboxGroup)
// Each item is styled by the `checkbox` theme, with the app's checkbox overrides
const checkboxOverrides = useComponentOverrides((ui: Checkbox['AppConfig']['ui']) => ui.checkbox)

const rootProps = useForwardProps(props, ['readOnly', 'required', 'form', 'debug'])

const { emitFormChange, emitFormInput, color: formFieldColor, highlight: formFieldHighlight, name, size: formFieldSize, disabled: formFieldDisabled } = useFormField<CheckboxGroupProps<T>>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => [])

const legendId = useId()

// The caller's controller or our own, exposed to check items from a template ref
const ownController = createCheckboxGroupController()
const controller = computed(() => props.controller ?? ownController)

// `color`, `size` and `highlight` are group-level only, they are not part of the item API, so
// every item gets the group's resolved value.
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: size.value,
  required: props.required,
  orientation: props.orientation,
  color: color.value,
  variant: props.variant,
  highlight: highlight.value
}))

// The `checkbox` theme of the items
const checkboxUi = computed(() => tv(checkboxTheme, checkboxOverrides.value)({
  size: size.value,
  color: color.value,
  // `table` is the group's own, each item styles like a `list` checkbox there
  variant: props.variant === 'table' ? 'list' as const : props.variant,
  indicator: props.indicator,
  highlight: highlight.value
}))

// The parts of each item take the `checkbox` theme's classes with the group's slot on top
const itemUi = computed(() => {
  const group = ui.value
  const item = checkboxUi.value
  return {
    item: (options?: { class?: any }) => item.field({ class: [group.item(), options?.class] }),
    checkbox: (options?: { class?: any }) => item.root({ class: [group.checkbox(), options?.class] }),
    indicator: (options?: { class?: any }) => item.indicator({ class: [group.indicator(), options?.class] }),
    label: (options?: { class?: any }) => item.label({ class: [group.label(), options?.class] }),
    description: (options?: { class?: any }) => item.description({ class: [group.description(), options?.class] })
  }
})

// The parts take the classes of their slot from here, each item's own `ui` on top
usePartClasses([[checkboxGroup, { 'group': false, 'group-input': false }], [checkbox, { root: 'checkbox', input: false }], [field, { root: 'item', error: false, control: false }]], () => itemUi.value, () => props.ui)

const normalizedItems = computed(() => (props.items ?? []).map((item, index) => {
  if (typeof item === 'string') {
    return { value: item, label: item } as Exclude<T, string> & { value: string }
  }
  return { ...(item as CheckboxGroupItemBase), value: item.value ?? String(index) } as Exclude<T, string> & { value: string }
}))

// Every value the select all checkbox checks, so it shows its state on the server too
const allValues = computed(() => normalizedItems.value.map(item => item.value))

const selectAllOptions = computed<CheckboxGroupSelectAll | undefined>(() => {
  if (!props.selectAll) {
    return undefined
  }
  return props.selectAll === true ? {} : props.selectAll
})

// The select all field is an item of the group, with its own hook
const selectAllClass = computed(() => [ui.value.item(), ui.value.selectAll(), props.ui?.item, props.ui?.selectAll, selectAllOptions.value?.class])

// The group is named by its legend, or by the label of the `UField` around it
const ariaLabelledby = computed(() => (props.legend || !!slots.legend) ? legendId : undefined)

function onValueChange(value: string[], details: ChangeDetails<CheckboxGroupValueChangeReason>) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  emits('update:modelValue', value)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value } }))
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormChange()
    emitFormInput()
  }
}

defineExpose({
  /** The controller of the group: `getValue()`, `setValue(value)` and `focus()`. */
  controller
})
</script>

<template>
  <CheckboxGroupRoot
    v-bind="{ 'aria-labelledby': ($attrs['aria-label'] ? undefined : ariaLabelledby), ...rootProps, ...$attrs }"
    :value="model"
    :default-value="props.defaultValue"
    :all-values="selectAllOptions ? allValues : undefined"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @value-change="onValueChange"
  >
    <template v-if="props.as" #render="{ props: part, children }">
      <component :is="props.as" v-bind="part">
        <component :is="children" />
      </component>
    </template>

    <fieldset data-slot="checkbox-group-fieldset" :class="ui.fieldset({ class: props.ui?.fieldset })">
      <legend v-if="props.legend || !!slots.legend" :id="legendId" data-slot="checkbox-group-legend" :class="ui.legend({ class: props.ui?.legend })">
        <slot name="legend">
          {{ props.legend }}
        </slot>
      </legend>

      <Field
        v-if="selectAllOptions"
        :disabled="disabled"
        unstyled
        :class="checkboxUi.field({ class: selectAllClass })"
      >
        <div data-slot="checkbox-group-container" :class="checkboxUi.container({ class: [ui.container(), props.ui?.container] })">
          <Checkbox parent>
            <CheckboxIndicator v-if="props.indicator !== 'hidden'" v-slot="{ state }">
              <UIcon :name="state.indeterminate ? (props.indeterminateIcon || appConfig.ui.icons.minus) : (props.icon || appConfig.ui.icons.check)" data-slot="checkbox-group-icon" :class="checkboxUi.icon({ class: [ui.icon(), props.ui?.icon] })" />
            </CheckboxIndicator>
          </Checkbox>
        </div>

        <div data-slot="checkbox-group-wrapper" :class="checkboxUi.wrapper({ class: [ui.wrapper(), props.ui?.wrapper] })">
          <FieldLabel>
            {{ selectAllOptions.label ?? t('checkboxGroup.selectAll') }}
          </FieldLabel>
          <FieldDescription v-if="selectAllOptions.description">
            {{ selectAllOptions.description }}
          </FieldDescription>
        </div>
      </Field>

      <Field
        v-for="item in normalizedItems"
        :key="item.value"
        v-bind="getItemAttrs(item, 'data')"
        :disabled="item.disabled || disabled"
        :class="[item.ui?.item, item.class]"
      >
        <div data-slot="checkbox-group-container" :class="checkboxUi.container({ class: [ui.container(), props.ui?.container, item.ui?.container] })">
          <Checkbox v-bind="getItemAttrs(item, 'aria')" :value="item.value" :disabled="item.disabled || disabled" :class="item.ui?.checkbox">
            <CheckboxIndicator v-if="props.indicator !== 'hidden'" :class="item.ui?.indicator">
              <UIcon :name="item.icon || props.icon || appConfig.ui.icons.check" data-slot="checkbox-group-icon" :class="checkboxUi.icon({ class: [ui.icon(), props.ui?.icon, item.ui?.icon] })" />
            </CheckboxIndicator>
          </Checkbox>
        </div>

        <div v-if="(props.indicator === 'hidden' && (item.icon || props.icon)) || item.label || !!slots.label || item.description || !!slots.description" data-slot="checkbox-group-wrapper" :class="checkboxUi.wrapper({ class: [ui.wrapper(), props.ui?.wrapper, item.ui?.wrapper] })">
          <UIcon v-if="props.indicator === 'hidden' && (item.icon || props.icon)" :name="(item.icon || props.icon)!" data-slot="checkbox-group-icon" :class="checkboxUi.icon({ class: [ui.icon(), props.ui?.icon, item.ui?.icon] })" />
          <FieldLabel v-if="item.label || !!slots.label" :class="item.ui?.label">
            <slot name="label" :item="item">
              {{ item.label }}
            </slot>
          </FieldLabel>
          <FieldDescription v-if="item.description || !!slots.description" :class="item.ui?.description">
            <slot name="description" :item="item">
              {{ item.description }}
            </slot>
          </FieldDescription>
        </div>
      </Field>
    </fieldset>
  </CheckboxGroupRoot>
</template>
