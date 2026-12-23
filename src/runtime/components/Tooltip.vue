<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { TooltipOptions, TooltipContentProps, TooltipContentState, TooltipController, TooltipOpenChangeReason, TooltipPayloadChangeReason } from '@ui-sdk/vue/tooltip'
import theme from '../theme/tooltip'
import type { KbdProps } from './Kbd.vue'
import type { ComponentConfig } from '../types/tv'

type Tooltip = ComponentConfig<typeof theme, AppConfig, 'tooltip'>

export type { TooltipOpenChangeReason, TooltipPayloadChangeReason, TooltipArrowState, TooltipContentState, TooltipShortcutState, TooltipTriggerState, TooltipContentProps } from '@ui-sdk/vue/tooltip'

export interface TooltipProps<P = unknown> extends Omit<TooltipOptions, 'controller' | 'onOpenChange' | 'onOpenChangeComplete' | 'onPayloadChange'> {
  /** The text content of the tooltip. */
  text?: string
  /** The keyboard keys to display in the tooltip. */
  kbds?: KbdProps['value'][] | KbdProps[]
  /**
   * The keyboard shortcut of what the trigger does, like `mod+s`, as a hint: the trigger gets `aria-keyshortcuts`
   * and the tooltip shows the keys for the platform. Defaults to the `kbds` when they are all strings.
   */
  shortcut?: string
  /**
   * Opens, closes and inspects the tooltip from anywhere, connects triggers outside it, like one tooltip shared by a toolbar, and gives it a typed `payload`.
   * Create one with `createTooltipController()`.
   */
  controller?: TooltipController<P>
  /**
   * The content of the tooltip: its position against the trigger, or an `anchor` to position it against instead, and its own `container`.
   * @defaultValue { side: 'top', sideOffset: 8, collisionPadding: 8 }
   */
  content?: TooltipContentProps
  /**
   * Display an arrow alongside the tooltip. The gap of `content.sideOffset` is then kept between the trigger and the tip of the arrow.
   * @defaultValue false
   */
  arrow?: boolean
  class?: any
  ui?: Tooltip['slots']
}

export interface TooltipEmits<P = unknown> {
  'update:open': [value: boolean]
  'openChange': [open: boolean, details: ChangeDetails<TooltipOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  'payloadChange': [payload: P, details: ChangeDetails<TooltipPayloadChangeReason>]
}

export interface TooltipSlots<P = unknown> {
  default?(props: { open: boolean }): VNode[]
  content?(props: { ui: Tooltip['ui'], state: TooltipContentState<P> }): VNode[]
}
</script>

<script setup lang="ts" generic="P = unknown">
import { computed, mergeProps, toRef, useAttrs } from 'vue'
import { defu } from 'defu'
import { Tooltip as TooltipRoot, TooltipTrigger, TooltipContent, TooltipArrow, TooltipShortcut, createTooltipController } from '@ui-sdk/vue/tooltip'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { ButtonGroupReset } from '../composables/useButtonGroup'
import { Slot, hasElement, joinDescribedBy } from '../utils/primitive'
import { tv } from '../utils/tv'
import { useTooltipParts } from '../parts/tooltip'
import UKbd from './Kbd.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<TooltipProps<P>>()
const emits = defineEmits<TooltipEmits<P>>()
const slots = defineSlots<TooltipSlots<P>>()

const props = useComponentProps<TooltipProps<P>>('tooltip', _props, theme)
const attrs = useAttrs()

const overrides = useComponentOverrides((ui: Tooltip['AppConfig']['ui']) => ui.tooltip)

// The tip of the arrow sticks out of the content by half the diagonal of its square, 7px for the 10px one of the theme:
// the gap is then kept between the trigger and that tip.
const contentProps = toRef(() => {
  const content = defu(props.content, { side: 'top', sideOffset: 8, collisionPadding: 8 }) as TooltipContentProps
  return props.arrow ? { ...content, sideOffset: (content.sideOffset ?? 0) + 7 } : content
})

function onOpenChange(open: boolean, details: ChangeDetails<TooltipOpenChangeReason>) {
  emits('openChange', open, details)
  if (!details.canceled) {
    emits('update:open', open)
  }
}

// The `kbds` as UI SDK's `shortcut`, which gives the trigger its `aria-keyshortcuts`. The kbds stay ours to display.
const kbdsShortcut = computed(() => {
  const keys = (props.kbds ?? []).map(kbd => typeof kbd === 'object' ? kbd.value : kbd)
  return keys.length && keys.every(key => typeof key === 'string') ? keys.map(key => key!.toLowerCase()).join('+') : undefined
})

// The trigger keeps an `aria-describedby` of its own next to the tooltip's, from the attributes or the element in the slot
function triggerAttrs(triggerProps: Record<string, any>) {
  return mergeProps(attrs, triggerProps, { 'aria-describedby': joinDescribedBy(attrs['aria-describedby'], triggerProps['aria-describedby']) })
}

// The content typed by the controller's payload, which its state hands to the slot
const TooltipContentOf = TooltipContent<P>

// The exposed controller, the caller's or our own
const ownController = createTooltipController()
// eslint-disable-next-line vue/no-dupe-keys
const controller = computed(() => (props.controller ?? ownController) as TooltipController<P>)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

// The parts take the classes of their theme slot from here
useTooltipParts(ui, () => props.ui)

defineExpose({
  /** The controller of the tooltip: `open({ payload, anchor })`, `close()`, `toggle()`, `isOpen()`, `getPayload()` and `focus()`. */
  controller
})
</script>

<template>
  <TooltipRoot
    :open="props.open"
    :default-open="props.defaultOpen"
    :delay="props.delay"
    :close-delay="props.closeDelay"
    :disabled="!(props.text || props.kbds?.length || props.shortcut || !!slots.content || !!props.controller) || props.disabled"
    :toggleable="props.toggleable"
    :close-on-press="props.closeOnPress"
    :type="props.type"
    :shortcut="props.shortcut ?? kbdsShortcut"
    :controller="controller"
    :debug="props.debug"
    :container="props.container"
    @open-change="onOpenChange"
    @open-change-complete="emits('openChangeComplete', $event)"
    @payload-change="(payload: unknown, details: ChangeDetails<TooltipPayloadChangeReason>) => emits('payloadChange', payload as P, details)"
  >
    <TooltipTrigger v-if="!!slots.default">
      <template #render="{ props: triggerProps, state: triggerState }">
        <Slot v-if="hasElement(slots.default({ open: triggerState.open }))" v-bind="triggerAttrs(triggerProps)" :class="props.class">
          <slot :open="triggerState.open" />
        </Slot>
        <span v-else v-bind="triggerAttrs(triggerProps)" :class="props.class">
          <slot :open="triggerState.open" />
        </span>
      </template>
    </TooltipTrigger>

    <ButtonGroupReset>
      <TooltipContentOf v-slot="{ state }" v-bind="{ ...contentProps, ...(slots.default ? {} : $attrs) }" :class="!slots.default && props.class">
        <slot name="content" :ui="ui" :state="state">
          <span v-if="props.text" data-slot="tooltip-text" :class="ui.text({ class: props.ui?.text })">{{ props.text }}</span>

          <span v-if="props.kbds?.length" data-slot="tooltip-kbds" aria-hidden="true" :class="ui.kbds({ class: props.ui?.kbds })">
            <UKbd v-for="(kbd, index) in props.kbds" :key="index" size="sm" v-bind="typeof kbd === 'string' ? { value: kbd } : kbd" />
          </span>
          <span v-else-if="props.shortcut" data-slot="tooltip-kbds" :class="ui.kbds({ class: props.ui?.kbds })">
            <UKbd size="sm">
              <TooltipShortcut />
            </UKbd>
          </span>
        </slot>

        <TooltipArrow v-if="!!props.arrow" />
      </TooltipContentOf>
    </ButtonGroupReset>
  </TooltipRoot>
</template>
