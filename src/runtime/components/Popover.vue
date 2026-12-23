<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, DismissAttemptDetails } from '@ui-sdk/core'
import type { PopoverOptions, PopoverController, PopoverTriggerProps, PopoverContentProps, PopoverContentState, PopoverOpenChangeReason, PopoverPayloadChangeReason, PopoverDismissReason } from '@ui-sdk/vue/popover'
import theme from '../theme/popover'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Popover = ComponentConfig<typeof theme, AppConfig, 'popover'>

export type { PopoverOpenChangeReason, PopoverPayloadChangeReason, PopoverDismissReason, PopoverInitialFocus, PopoverFinalFocus, PopoverArrowState, PopoverContentState, PopoverShortcutState, PopoverTriggerState, PopoverTriggerProps, PopoverContentProps } from '@ui-sdk/vue/popover'

export interface PopoverProps<P = unknown> extends Omit<PopoverOptions, 'controller' | 'onOpenChange' | 'onOpenChangeComplete' | 'onPayloadChange' | 'onDismissAttempt'> {
  /**
   * The element each part should render as, like `{ title: 'h3' }`.
   * @defaultValue { title: 'h2', description: 'p' }
   */
  as?: { title?: PartTag, description?: PartTag }
  title?: string
  description?: string
  /** Opens, closes and inspects the popover from anywhere, connects triggers outside it and gives it a typed `payload`. Create one with `createPopoverController()`. */
  controller?: PopoverController<P, any>
  /** The trigger of the popover: its keyboard `shortcut`, the `payload` it opens the popover with, `disabled` and `focusableWhenDisabled`. */
  trigger?: Omit<PopoverTriggerProps, 'controller'>
  /**
   * The content of the popover: its position against the trigger or an `anchor`, where focus goes when it opens and closes, `keepMounted`, `inline` and its own `container`.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8 }
   */
  content?: PopoverContentProps
  /**
   * Display an arrow alongside the popover. The gap of `content.sideOffset` is then kept between the trigger and the tip of the arrow.
   * @defaultValue false
   */
  arrow?: boolean
  /**
   * Display a close button in the header of the popover.
   * `{ size: 'xs', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @defaultValue false
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the close button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  closeIcon?: IconProps['name']
  class?: any
  ui?: Popover['slots']
}

export interface PopoverEmits<P = unknown> {
  'update:open': [open: boolean]
  'openChange': [open: boolean, details: ChangeDetails<PopoverOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  'payloadChange': [payload: P, details: ChangeDetails<PopoverPayloadChangeReason>]
  'dismissAttempt': [details: DismissAttemptDetails<PopoverDismissReason>]
}

export interface PopoverSlotProps<P = unknown> {
  /** Closes the popover. A string is reported as `returnValue` by the controller's `open()`. */
  close: (returnValue?: unknown) => void
  /** The state of the content: `open`, `modal`, `presentation` and `payload`. */
  state: PopoverContentState<P>
}

export interface PopoverSlots<P = unknown> {
  default?(props: { open: boolean }): VNode[]
  content?(props: PopoverSlotProps<P>): VNode[]
  title?(props: Pick<PopoverSlotProps<P>, 'state'>): VNode[]
  description?(props: Pick<PopoverSlotProps<P>, 'state'>): VNode[]
  close?(props: { ui: Popover['ui'] }): VNode[]
}
</script>

<script setup lang="ts" generic="P = unknown">
import { computed, mergeProps, toRef } from 'vue'
import { defu } from 'defu'
import { popover } from '@ui-sdk/core/popover'
import { Popover as PopoverRoot, PopoverTrigger, PopoverContent, PopoverArrow, PopoverTitle as Title, PopoverDescription as Description, PopoverClose, createPopoverController } from '@ui-sdk/vue/popover'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { ButtonGroupReset } from '../composables/useButtonGroup'
import { useLocale } from '../composables/useLocale'
import { usePartsAs } from '../utils/parts'
import { Slot, hasElement } from '../utils/primitive'
import { tv } from '../utils/tv'
import { usePopoverParts } from '../parts/popover'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<PopoverProps<P>>()
const emits = defineEmits<PopoverEmits<P>>()
const slots = defineSlots<PopoverSlots<P>>()

const props = useComponentProps<PopoverProps<P>>('popover', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Popover['AppConfig']
const overrides = useComponentOverrides((ui: Popover['AppConfig']['ui']) => ui.popover)

const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'modal', 'openOnHover', 'delay', 'closeDelay', 'dismissible', 'presentation', 'container', 'debug'], emits)

// The tip of the arrow sticks out of the content by half the diagonal of its square, 7px for the 10px one of the theme:
// the gap is then kept between the trigger and that tip.
const contentProps = toRef(() => {
  const content = defu(props.content, { side: 'bottom', sideOffset: 8, collisionPadding: 8 }) as PopoverContentProps
  return props.arrow ? { ...content, sideOffset: (content.sideOffset ?? 0) + 7 } : content
})

// The content typed by the controller's payload, which its state hands to the slots
const PopoverContentOf = PopoverContent<P>

// The parts whose element `as` can change, ready-made for their own element
const { title: PopoverTitle, description: PopoverDescription } = usePartsAs(popover, () => props.as, { title: ['h2', Title], description: ['p', Description] })

// The slots close the popover through its controller, the caller's or our own
const ownController = createPopoverController()
// eslint-disable-next-line vue/no-dupe-keys
const controller = computed(() => (props.controller ?? ownController) as PopoverController<P, any>)

// A button's `@click` hands its event over, only a string is a return value
// eslint-disable-next-line vue/no-dupe-keys
function close(returnValue?: unknown) {
  controller.value.close({ reason: 'close-press', returnValue: typeof returnValue === 'string' ? returnValue : undefined })
}

// A part binds to the element its slot renders, a bare text gets the part's own button
// Functions and not computeds: slots aren't reactive in production, so they read them on each render
const hasTitle = () => !!(props.title || slots.title)
const hasDescription = () => !!(props.description || slots.description)
const hasClose = () => !!(props.close || slots.close)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  content: !!slots.content
}))

// The parts take the classes of their theme slot from here
usePopoverParts(ui, () => props.ui, ['content', 'close'])

defineExpose({
  /** The controller of the popover: `open({ payload, anchor })`, `close({ returnValue })`, `toggle()`, `isOpen()`, `getPayload()` and `focus()`. */
  controller
})
</script>

<template>
  <PopoverRoot v-bind="rootProps" :controller="controller">
    <PopoverTrigger v-if="!!slots.default" v-bind="props.trigger">
      <template #render="{ props: triggerProps, state }">
        <component :is="hasElement(slots.default({ open: state.open })) ? Slot : 'button'" v-bind="mergeProps($attrs, triggerProps)" :class="props.class">
          <slot :open="state.open" />
        </component>
      </template>
    </PopoverTrigger>

    <ButtonGroupReset>
      <PopoverContentOf v-slot="{ state }" data-slot="popover-content" v-bind="{ ...contentProps, ...(slots.default ? {} : $attrs) }" :class="ui.content({ class: [!slots.default && props.class, props.ui?.content] })">
        <div v-if="hasTitle() || hasDescription() || hasClose()" data-slot="popover-header" :class="ui.header({ class: props.ui?.header })">
          <div v-if="hasTitle() || hasDescription()" data-slot="popover-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
            <PopoverTitle v-if="hasTitle()">
              <slot name="title" :state="state">
                {{ props.title }}
              </slot>
            </PopoverTitle>

            <PopoverDescription v-if="hasDescription()">
              <slot name="description" :state="state">
                {{ props.description }}
              </slot>
            </PopoverDescription>
          </div>

          <PopoverClose v-if="hasClose()">
            <template #render="{ props: closeProps }">
              <component :is="!slots.close || hasElement(slots.close({ ui })) ? Slot : 'button'" v-bind="closeProps">
                <slot name="close" :ui="ui">
                  <UButton
                    :icon="props.closeIcon || appConfig.ui.icons.close"
                    color="neutral"
                    variant="ghost"
                    size="xs"
                    :aria-label="t('dialog.close')"
                    data-slot="popover-close"
                    v-bind="typeof props.close === 'object' ? props.close : {}"
                    :class="ui.close({ class: props.ui?.close })"
                  />
                </slot>
              </component>
            </template>
          </PopoverClose>
        </div>

        <slot name="content" :close="close" :state="state" />

        <PopoverArrow v-if="!!props.arrow" />
      </PopoverContentOf>
    </ButtonGroupReset>
  </PopoverRoot>
</template>
