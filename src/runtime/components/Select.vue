<script lang="ts">
import type { SelectRootProps, SelectRootEmits, SelectContentProps, SelectContentEmits, SelectArrowProps } from 'reka-ui'
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '#build/ui/select'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { AvatarProps } from './Avatar.vue'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { InputProps } from './Input.vue'
import type { ModelModifiers, ApplyModifiers } from '../types/input'
import type { ButtonHTMLAttributes } from '../types/html'
import type { AcceptableValue, ArrayOrNested, GetItemKeys, GetModelValue, GetSelectedItem, NestedItem, EmitsToProps } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type Select = ComponentConfig<typeof theme, AppConfig, 'select'>

export type SelectValue = AcceptableValue

export type SelectItem = SelectValue | {
  label?: string
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  avatar?: AvatarProps
  chip?: ChipProps
  /**
   * The item type.
   * @defaultValue 'item'
   */
  type?: 'label' | 'separator' | 'item'
  value?: SelectValue
  disabled?: boolean
  onSelect?: (e: Event) => void
  class?: any
  ui?: Partial<Pick<Select['slots'], 'label' | 'separator' | 'item' | 'itemLeadingIcon' | 'itemLeadingAvatarSize' | 'itemLeadingAvatar' | 'itemLeadingChipSize' | 'itemLeadingChip' | 'itemWrapper' | 'itemLabel' | 'itemDescription' | 'itemTrailing' | 'itemTrailingIcon'>>
  [key: string]: any
}

type ExcludeItem = { type: 'label' | 'separator' }

export interface SelectProps<T extends ArrayOrNested<SelectItem> = ArrayOrNested<SelectItem>, VK extends GetItemKeys<T> = 'value', M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> extends Omit<SelectRootProps<T>, 'dir' | 'multiple' | 'modelValue' | 'defaultValue' | 'by'>, UseComponentIconsProps, /** @vue-ignore */ Omit<ButtonHTMLAttributes, 'type' | 'disabled' | 'name'> {
  id?: string
  /** The placeholder text when the select is empty. */
  placeholder?: string
  /**
   * @defaultValue 'primary'
   */
  color?: Select['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: Select['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Select['variants']['size']
  /**
   * The icon displayed to open the menu.
   * @defaultValue appConfig.ui.icons.chevronDown
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  /**
   * The icon displayed when an item is selected.
   * @defaultValue appConfig.ui.icons.check
   * @IconifyIcon
   */
  selectedIcon?: IconProps['name']
  /**
   * The content of the menu.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8, position: 'popper' }
   */
  content?: Omit<SelectContentProps, 'as' | 'asChild' | 'forceMount'> & Partial<EmitsToProps<SelectContentEmits>>
  /**
   * Display an arrow alongside the menu.
   * `{ rounded: true }`{lang="ts-type"}
   * @defaultValue false
   */
  arrow?: boolean | Omit<SelectArrowProps, 'as' | 'asChild'>
  /**
   * Render the menu in a portal.
   * @defaultValue true
   */
  portal?: boolean | string | HTMLElement
  /**
   * When `items` is an array of objects, select the field to use as the value.
   * @defaultValue 'value'
   */
  valueKey?: VK
  /**
   * When `items` is an array of objects, select the field to use as the label.
   * @defaultValue 'label'
   */
  labelKey?: GetItemKeys<T>
  /**
   * When `items` is an array of objects, select the field to use as the description.
   * @defaultValue 'description'
   */
  descriptionKey?: GetItemKeys<T>
  items?: T
  /** The value of the Select when initially rendered. Use when you do not need to control the state of the Select. */
  defaultValue?: ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod>
  /** The controlled value of the Select. Can be bind as `v-model`. */
  modelValue?: ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod>
  modelModifiers?: Mod
  /** Whether multiple options can be selected or not. */
  multiple?: M & boolean
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /** Keep the mobile text size on all breakpoints. */
  fixed?: boolean
  autofocus?: boolean
  autofocusDelay?: number
  class?: any
  ui?: Select['slots']
}

export interface SelectEmits<
  A extends ArrayOrNested<SelectItem>,
  VK extends GetItemKeys<A> | undefined,
  M extends boolean,
  Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>
> extends Omit<SelectRootEmits, 'update:modelValue'> {
  'change': [event: Event]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
  'update:modelValue': [value: ApplyModifiers<GetModelValue<A, VK, M, ExcludeItem>, Mod>]
}

type SlotProps<T extends SelectItem> = (props: { item: T, index: number, ui: Select['ui'] }) => VNode[]

type TriggerSlotProps<
  A extends ArrayOrNested<SelectItem>,
  VK extends GetItemKeys<A> | undefined,
  M extends boolean,
  Mod extends Omit<ModelModifiers, 'lazy'>
> = (props: {
  modelValue: ApplyModifiers<GetModelValue<A, VK, M, ExcludeItem>, Mod>
  item: GetSelectedItem<A, M, ExcludeItem>
  open: boolean
  ui: Select['ui']
}) => VNode[]

export interface SelectSlots<
  A extends ArrayOrNested<SelectItem> = ArrayOrNested<SelectItem>,
  VK extends GetItemKeys<A> | undefined = undefined,
  M extends boolean = false,
  Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>,
  T extends NestedItem<A> = NestedItem<A>
> {
  'leading'?: TriggerSlotProps<A, VK, M, Mod>
  'default'?: TriggerSlotProps<A, VK, M, Mod>
  'trailing'?: TriggerSlotProps<A, VK, M, Mod>
  'item'?: SlotProps<T>
  'item-leading'?: SlotProps<T>
  'item-label'?(props: { item: T, index: number }): VNode[]
  'item-description'?(props: { item: T, index: number }): VNode[]
  'item-trailing'?: SlotProps<T>
  'content-top'?: (props?: {}) => VNode[]
  'content-bottom'?: (props?: {}) => VNode[]
}
</script>

<script setup lang="ts" generic="T extends ArrayOrNested<SelectItem>, VK extends GetItemKeys<T> = 'value', M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>">
import { useTemplateRef, computed, onMounted, onScopeDispose, toRef } from 'vue'
import { SelectRoot, SelectArrow, SelectTrigger, SelectPortal, SelectContent, SelectViewport, SelectValue as RSelectValue, SelectLabel, SelectGroup, SelectItem as RSelectItem, SelectItemIndicator, SelectItemText, SelectSeparator } from 'reka-ui'
import { defu } from 'defu'
import { useAppConfig } from '#imports'
import { useComponentProps } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFieldGroup, FieldGroupReset } from '../composables/useFieldGroup'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFormField } from '../composables/useFormField'
import { usePortal } from '../composables/usePortal'
import { get, getDisplayValue, getSelectedItem, isArrayOfArray, looseToNumber, omitUnsafeAttrs } from '../utils'
import { tv } from '../utils/tv'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import UChip from './Chip.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SelectProps<T, VK, M, Mod>>(), {
  valueKey: 'value' as never,
  labelKey: 'label',
  descriptionKey: 'description',
  portal: true,
  autofocusDelay: 0
})
const emits = defineEmits<SelectEmits<T, VK, M, Mod>>()
const slots = defineSlots<SelectSlots<T, VK, M, Mod>>()

const props = useComponentProps<SelectProps<T, VK, M, Mod>>('select', _props)

const appConfig = useAppConfig() as Select['AppConfig']

const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'disabled', 'autocomplete', 'required', 'multiple', 'nullableValue'], emits)
const portalProps = usePortal(toRef(() => props.portal))
const position = computed(() => props.content?.position ?? appConfig.ui?.select?.defaultVariants?.position ?? theme.defaultVariants?.position)
const contentProps = toRef(() => defu(props.content, { side: 'bottom', sideOffset: 8, collisionPadding: 8, position: position.value }) as SelectContentProps)
const arrowProps = toRef(() => defu(props.arrow, { rounded: true }) as SelectArrowProps)

const { emitFormChange, emitFormInput, emitFormBlur, emitFormFocus, size: formFieldSize, color: formFieldColor, id, name, highlight: formFieldHighlight, disabled: formFieldDisabled, ariaAttrs } = useFormField<InputProps>(_props)

const { orientation, size: fieldGroupSize } = useFieldGroup<InputProps>(_props)
// Pass only the props the composable reads: `defu(props, ...)` copied every prop
// through the `useComponentProps` proxy and subscribed this computed (and `ui`,
// which reads `isLeading`/`isTrailing`) to all of them, re-running the whole tv
// pipeline on unrelated prop changes.
const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(computed(() => ({
  icon: props.icon,
  leading: props.leading,
  leadingIcon: props.leadingIcon,
  trailing: props.trailing,
  trailingIcon: props.trailingIcon ?? appConfig.ui.icons.chevronDown,
  loading: props.loading,
  loadingIcon: props.loadingIcon
})))

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => fieldGroupSize.value ?? formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const isItemAligned = computed(() => position.value === 'item-aligned')

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.select || {}) })({
  color: color.value,
  variant: props.variant,
  size: size.value,
  loading: props.loading,
  highlight: highlight.value,
  fixed: props.fixed,
  leading: isLeading.value || !!props.avatar || !!slots.leading,
  trailing: isTrailing.value || !!slots.trailing,
  fieldGroup: orientation.value,
  position: position.value,
  multiple: props.multiple
}))

const groups = computed<SelectItem[][]>(() =>
  props.items?.length
    ? isArrayOfArray(props.items)
      ? props.items
      : [props.items]
    : []
)
// eslint-disable-next-line vue/no-dupe-keys
const items = computed(() => groups.value.flatMap(group => group) as T[])

function displayValue(value: ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod> | ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod>[]): string | undefined {
  if (props.multiple && Array.isArray(value)) {
    const displayedValues = value
      .map(item => getDisplayValue<T[], ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod>>(items.value, item, {
        labelKey: props.labelKey,
        valueKey: props.valueKey
      }))
      .filter((v): v is string => v != null && v !== '')

    return displayedValues.length > 0 ? displayedValues.join(', ') : undefined
  }

  return getDisplayValue<T[], ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod>>(items.value, value as ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod>, {
    labelKey: props.labelKey,
    valueKey: props.valueKey
  })
}

function resolveSelectedItem(slot: 'leading' | 'default' | 'trailing', value: unknown) {
  if (!slots[slot]) {
    return undefined as GetSelectedItem<T, M, ExcludeItem>
  }

  return getSelectedItem(items.value, value, {
    valueKey: props.valueKey,
    multiple: props.multiple
  }) as GetSelectedItem<T, M, ExcludeItem>
}

const triggerRef = useTemplateRef('triggerRef')

function autoFocus() {
  if (props.autofocus) {
    triggerRef.value?.$el?.focus({
      focusVisible: true
    })
  }
}

let autofocusTimeoutId: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  autofocusTimeoutId = setTimeout(() => {
    autoFocus()
  }, props.autofocusDelay)
})

onScopeDispose(() => clearTimeout(autofocusTimeoutId))

function onUpdate(value: any) {
  if (props.modelModifiers?.trim && (typeof value === 'string' || value === null || value === undefined)) {
    value = value?.trim() ?? null
  }

  if (props.modelModifiers?.number) {
    value = looseToNumber(value)
  }

  if (props.modelModifiers?.nullable) {
    value ??= null
  }

  if (props.modelModifiers?.optional && !props.modelModifiers?.nullable && value !== null) {
    value ??= undefined
  }

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  const event = new Event('change', { target: { value } })
  emits('change', event)

  emitFormChange()
  emitFormInput()
}
function onUpdateOpen(value: boolean) {
  if (!value) {
    const event = new FocusEvent('blur')
    emits('blur', event)
    emitFormBlur()
  } else {
    const event = new FocusEvent('focus')
    emits('focus', event)
    emitFormFocus()
  }
}

function isSelectItem(item: SelectItem): item is Exclude<SelectItem, SelectValue> {
  return typeof item === 'object' && item !== null
}

// Tracks real pointer presses on the trigger by pointerId. A `<label for>` click
// forwards only a `click`, never a `pointerdown`, and that absence tells the two apart.
// A Map (not a single id) is required because Pointer Events allows a mouse and a pen
// to be primary at the same time: replacing the active id would let the second press's
// outside-release clear tracking for the first, so the first's click would synthesize
// another pointerdown and reopen the menu.
//
// 'awaiting-up' — finger/pen/mouse is still down (document listener needed)
// 'awaiting-click' — released on the trigger; keep until click so it counts as real
const pointerPresses = new Map<number, 'awaiting-up' | 'awaiting-click'>()
let documentPointerListenersAttached = false

function attachDocumentPointerListeners() {
  if (!documentPointerListenersAttached && typeof document !== 'undefined') {
    document.addEventListener('pointerup', onDocumentPointerUp, { capture: true })
    // A pen that leaves the trigger can be cancelled on the hit-tested element,
    // not the original target — listen on the document so the press cannot stick.
    document.addEventListener('pointercancel', onDocumentPointerCancel, { capture: true })
    documentPointerListenersAttached = true
  }
}

function detachDocumentPointerListeners() {
  if (documentPointerListenersAttached && typeof document !== 'undefined') {
    document.removeEventListener('pointerup', onDocumentPointerUp, { capture: true })
    document.removeEventListener('pointercancel', onDocumentPointerCancel, { capture: true })
    documentPointerListenersAttached = false
  }
}

function detachDocumentPointerListenersIfIdle() {
  for (const state of pointerPresses.values()) {
    if (state === 'awaiting-up') {
      return
    }
  }
  detachDocumentPointerListeners()
}

function onTriggerPointerDown(event: PointerEvent) {
  // Only a primary press without Ctrl ends in a `click` on the trigger. A right-click,
  // or Ctrl+click on macOS, opens the context menu instead and fires no `click`.
  if (event.button !== 0 || event.ctrlKey) {
    return
  }

  pointerPresses.set(event.pointerId, 'awaiting-up')
  attachDocumentPointerListeners()
}

// A press released outside the trigger fires no `click` on it either, so that id
// has to be cleared here or it would make the next label click look like a real press.
// Only the pointer that started a press can end it — ignore unrelated pointers.
function onDocumentPointerUp(event: PointerEvent) {
  if (pointerPresses.get(event.pointerId) !== 'awaiting-up') {
    return
  }
  if (!triggerRef.value?.$el?.contains(event.target as Node | null)) {
    pointerPresses.delete(event.pointerId)
  } else {
    // Released on the trigger: a `click` follows. Keep the id until then.
    pointerPresses.set(event.pointerId, 'awaiting-click')
  }
  detachDocumentPointerListenersIfIdle()
}

function onDocumentPointerCancel(event: PointerEvent) {
  if (pointerPresses.delete(event.pointerId)) {
    detachDocumentPointerListenersIfIdle()
  }
}

onScopeDispose(() => {
  detachDocumentPointerListeners()
  pointerPresses.clear()
})

// A cancelled sequence on the trigger itself (touch scrolling, the browser taking
// over the gesture) fires no `click`, so clear that press here too.
function onTriggerPointerCancel(event: PointerEvent) {
  if (pointerPresses.delete(event.pointerId)) {
    detachDocumentPointerListenersIfIdle()
  }
}

function onTriggerClick(open: boolean) {
  // A real pointer click opens the menu via `pointerdown` (so `open` is already `true`
  // here), and keyboard activation opens via `keydown`. A `<label for>` click only
  // forwards a `click` with no `pointerdown`, so the menu is still closed. In that case
  // re-dispatch a `pointerdown` to open it, matching SelectMenu (Combobox opens on click).
  //
  // `open` alone is not enough to detect that. While the menu is open, Reka's
  // dismissable layer normally makes the trigger unclickable, but a `pointer-events`
  // utility on the trigger or an ancestor lets the click through: the outside
  // `pointerdown` has already closed the menu, so `open` is `false` by the time `click`
  // fires and the menu would immediately reopen. Requiring the absence of a real
  // `pointerdown` keeps the label case working without reopening on a genuine click.
  const forwardedFromLabel = pointerPresses.size === 0
  if (!open && forwardedFromLabel) {
    triggerRef.value?.$el?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }))
  }
  // Drop all press tracking last. The synthetic `pointerdown` above re-enters
  // `onTriggerPointerDown`; clearing afterward prevents an orphaned listener.
  pointerPresses.clear()
  detachDocumentPointerListeners()
}

const viewportRef = useTemplateRef('viewportRef')

defineExpose({
  triggerRef: toRef(() => triggerRef.value?.$el as HTMLButtonElement),
  viewportRef: toRef(() => {
    const instance = viewportRef.value
    return (instance && typeof instance === 'object' && '$el' in instance ? instance.$el : instance) as HTMLElement | null
  })
})
</script>

<!-- eslint-disable vue/no-template-shadow -->
<template>
  <SelectRoot
    v-slot="{ modelValue, open }"
    :name="name"
    v-bind="rootProps"
    :autocomplete="props.autocomplete"
    :disabled="disabled"
    :default-value="(props.defaultValue as Exclude<SelectItem, boolean> | Exclude<SelectItem, boolean>[])"
    :model-value="(modelValue as Exclude<SelectItem, boolean> | Exclude<SelectItem, boolean>[])"
    @update:model-value="onUpdate"
    @update:open="onUpdateOpen"
  >
    <SelectTrigger
      :id="id"
      ref="triggerRef"
      data-slot="base"
      :class="ui.base({ class: [props.ui?.base, props.class] })"
      v-bind="{ ...omitUnsafeAttrs($attrs), ...ariaAttrs }"
      @pointerdown="onTriggerPointerDown"
      @pointercancel="onTriggerPointerCancel"
      @click="onTriggerClick(open)"
    >
      <span v-if="isLeading || !!props.avatar || !!slots.leading" data-slot="leading" :class="ui.leading({ class: props.ui?.leading })">
        <slot name="leading" :model-value="(modelValue as ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod>)" :item="resolveSelectedItem('leading', modelValue)" :open="open" :ui="ui">
          <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="leadingIcon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
          <UAvatar v-else-if="!!props.avatar" :size="((props.ui?.itemLeadingAvatarSize || ui.itemLeadingAvatarSize()) as AvatarProps['size'])" v-bind="props.avatar" data-slot="itemLeadingAvatar" :class="ui.itemLeadingAvatar({ class: props.ui?.itemLeadingAvatar })" />
        </slot>
      </span>

      <template v-for="displayedModelValue in [displayValue(modelValue as any)]" :key="displayedModelValue">
        <RSelectValue
          :data-slot="displayedModelValue != null ? 'value' : 'placeholder'"
          :class="displayedModelValue != null ? ui.value({ class: props.ui?.value }) : ui.placeholder({ class: props.ui?.placeholder })"
        >
          <slot :model-value="(modelValue as ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod>)" :item="resolveSelectedItem('default', modelValue)" :open="open" :ui="ui">
            {{ displayedModelValue ?? (props.placeholder ?? '&nbsp;') }}
          </slot>
        </RSelectValue>
      </template>

      <span v-if="isTrailing || !!slots.trailing" data-slot="trailing" :class="ui.trailing({ class: props.ui?.trailing })">
        <slot name="trailing" :model-value="(modelValue as ApplyModifiers<GetModelValue<T, VK, M, ExcludeItem>, Mod>)" :item="resolveSelectedItem('trailing', modelValue)" :open="open" :ui="ui">
          <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="trailingIcon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, leading: isLeading })" />
        </slot>
      </span>
    </SelectTrigger>

    <SelectPortal v-bind="portalProps">
      <FieldGroupReset>
        <SelectContent data-slot="content" :class="ui.content({ class: props.ui?.content })" v-bind="contentProps">
          <slot name="content-top" />

          <component :is="isItemAligned ? SelectViewport : 'div'" ref="viewportRef" role="presentation" data-slot="viewport" :class="ui.viewport({ class: props.ui?.viewport })">
            <SelectGroup v-for="(group, groupIndex) in groups" :key="`group-${groupIndex}`" data-slot="group" :class="ui.group({ class: props.ui?.group })">
              <template v-for="(item, index) in group" :key="`group-${groupIndex}-${index}`">
                <SelectLabel v-if="isSelectItem(item) && item.type === 'label'" data-slot="label" :class="ui.label({ class: [props.ui?.label, item.ui?.label, item.class] })">
                  {{ get(item, props.labelKey as string) }}
                </SelectLabel>

                <SelectSeparator v-else-if="isSelectItem(item) && item.type === 'separator'" data-slot="separator" :class="ui.separator({ class: [props.ui?.separator, item.ui?.separator, item.class] })" />

                <RSelectItem
                  v-else
                  data-slot="item"
                  :class="ui.item({ class: [props.ui?.item, isSelectItem(item) && item.ui?.item, isSelectItem(item) && item.class] })"
                  :disabled="isSelectItem(item) && item.disabled"
                  :value="isSelectItem(item) ? get(item, props.valueKey as string) : item"
                  @select="isSelectItem(item) && item.onSelect?.($event)"
                >
                  <slot name="item" :item="(item as NestedItem<T>)" :index="index" :ui="ui">
                    <slot name="item-leading" :item="(item as NestedItem<T>)" :index="index" :ui="ui">
                      <UIcon v-if="isSelectItem(item) && item.icon" :name="item.icon" data-slot="itemLeadingIcon" :class="ui.itemLeadingIcon({ class: [props.ui?.itemLeadingIcon, item.ui?.itemLeadingIcon] })" />
                      <UAvatar v-else-if="isSelectItem(item) && item.avatar" :size="((item.ui?.itemLeadingAvatarSize || props.ui?.itemLeadingAvatarSize || ui.itemLeadingAvatarSize()) as AvatarProps['size'])" v-bind="item.avatar" data-slot="itemLeadingAvatar" :class="ui.itemLeadingAvatar({ class: [props.ui?.itemLeadingAvatar, item.ui?.itemLeadingAvatar] })" />
                      <UChip
                        v-else-if="isSelectItem(item) && item.chip"
                        :size="((item.ui?.itemLeadingChipSize || props.ui?.itemLeadingChipSize || ui.itemLeadingChipSize()) as ChipProps['size'])"
                        inset
                        standalone
                        v-bind="item.chip"
                        data-slot="itemLeadingChip"
                        :class="ui.itemLeadingChip({ class: [props.ui?.itemLeadingChip, item.ui?.itemLeadingChip] })"
                      />
                    </slot>

                    <span data-slot="itemWrapper" :class="ui.itemWrapper({ class: [props.ui?.itemWrapper, isSelectItem(item) && item.ui?.itemWrapper] })">
                      <SelectItemText data-slot="itemLabel" :class="ui.itemLabel({ class: [props.ui?.itemLabel, isSelectItem(item) && item.ui?.itemLabel] })">
                        <slot name="item-label" :item="(item as NestedItem<T>)" :index="index">
                          {{ isSelectItem(item) ? get(item, props.labelKey as string) : item }}
                        </slot>
                      </SelectItemText>

                      <span v-if="isSelectItem(item) && (get(item, props.descriptionKey as string) || !!slots['item-description'])" data-slot="itemDescription" :class="ui.itemDescription({ class: [props.ui?.itemDescription, isSelectItem(item) && item.ui?.itemDescription] })">
                        <slot name="item-description" :item="(item as NestedItem<T>)" :index="index">
                          {{ get(item, props.descriptionKey as string) }}
                        </slot>
                      </span>
                    </span>

                    <span data-slot="itemTrailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, isSelectItem(item) && item.ui?.itemTrailing] })">
                      <slot name="item-trailing" :item="(item as NestedItem<T>)" :index="index" :ui="ui" />

                      <SelectItemIndicator as-child>
                        <UIcon :name="props.selectedIcon || appConfig.ui.icons.check" data-slot="itemTrailingIcon" :class="ui.itemTrailingIcon({ class: [props.ui?.itemTrailingIcon, isSelectItem(item) && item.ui?.itemTrailingIcon] })" />
                      </SelectItemIndicator>
                    </span>
                  </slot>
                </RSelectItem>
              </template>
            </SelectGroup>
          </component>

          <slot name="content-bottom" />

          <SelectArrow v-if="!!props.arrow" v-bind="arrowProps" data-slot="arrow" :class="ui.arrow({ class: props.ui?.arrow })" />
        </SelectContent>
      </FieldGroupReset>
    </SelectPortal>
  </SelectRoot>
</template>
