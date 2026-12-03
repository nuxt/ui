<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { TooltipContentProps, TooltipController, TooltipOpenChangeReason, TooltipPayloadChangeReason } from '@ui-sdk/vue/tooltip'
import theme from '../theme/tooltip'
import type { KbdProps } from './Kbd.vue'
import type { ComponentConfig } from '../types/tv'

type Tooltip = ComponentConfig<typeof theme, AppConfig, 'tooltip'>

export interface TooltipProps {
  /** The text content of the tooltip. */
  text?: string
  /** The keyboard keys to display in the tooltip. */
  kbds?: KbdProps['value'][] | KbdProps[]
  /** Whether the tooltip is open. Pass it to control the tooltip. */
  open?: boolean
  /** Whether the tooltip starts open, when uncontrolled. */
  defaultOpen?: boolean
  /**
   * Milliseconds the pointer rests on the trigger before the tooltip opens. While another tooltip is open, or was a moment ago, the next one opens at once.
   * @defaultValue 600
   */
  delay?: number
  /**
   * Milliseconds before the tooltip closes once the pointer leaves the trigger and the tooltip.
   * @defaultValue 0
   */
  closeDelay?: number
  /** Stops the tooltip from opening. The trigger keeps working. */
  disabled?: boolean
  /** Whether pressing the trigger opens and closes the tooltip, so touch screens can show it too. */
  toggleable?: boolean
  /**
   * Whether pressing the trigger closes the tooltip.
   * @defaultValue true
   */
  closeOnPress?: boolean
  /** Whether the tooltip names its trigger (`label`) or describes it (`description`). Guessed from the trigger by default. */
  type?: 'label' | 'description'
  /**
   * The keyboard shortcut of what the trigger does, like `mod+s`, as a hint: the trigger gets `aria-keyshortcuts`
   * and the tooltip shows the keys for the platform. Defaults to the `kbds` when they are all strings.
   */
  shortcut?: string
  /**
   * Opens, closes and inspects the tooltip from anywhere, and connects triggers outside it, like one tooltip shared by a toolbar.
   * Create one with `createTooltipController()`.
   */
  controller?: TooltipController<any>
  /** Logs every state change with its reason to the console, in development builds. */
  debug?: boolean
  /**
   * The content of the tooltip: its position against the trigger, or an `anchor` to position it against instead.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8 }
   */
  content?: Omit<TooltipContentProps, 'container'>
  /**
   * Display an arrow alongside the tooltip. The gap of `content.sideOffset` is then kept between the trigger and the tip of the arrow.
   * @defaultValue false
   */
  arrow?: boolean
  /** Renders the tooltip into this element instead of in place. */
  container?: Element | DocumentFragment | null
  class?: any
  ui?: Tooltip['slots']
}

export interface TooltipEmits {
  'update:open': [value: boolean]
  'openChange': [open: boolean, details: ChangeDetails<TooltipOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  'payloadChange': [payload: unknown, details: ChangeDetails<TooltipPayloadChangeReason>]
}

export interface TooltipSlots {
  default?(props: { open: boolean }): VNode[]
  content?(props: { ui: Tooltip['ui'], payload: unknown }): VNode[]
}
</script>

<script setup lang="ts">
import { Comment, Fragment, Text, computed, toRef } from 'vue'
import { defu } from 'defu'
import { Tooltip as TooltipRoot, TooltipTrigger, TooltipContent, TooltipArrow, TooltipShortcut } from '@ui-sdk/vue/tooltip'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { FieldGroupReset } from '../composables/useFieldGroup'
import { Slot } from '../utils/primitive'
import { tv } from '../utils/tv'
import UKbd from './Kbd.vue'

defineOptions({ inheritAttrs: false })

// Booleans default to `undefined`: a `false` is a choice for UI SDK, like a controlled closed tooltip
const _props = withDefaults(defineProps<TooltipProps>(), {
  open: undefined,
  defaultOpen: undefined,
  disabled: undefined,
  toggleable: undefined,
  closeOnPress: undefined,
  debug: undefined
})
const emits = defineEmits<TooltipEmits>()
const slots = defineSlots<TooltipSlots>()

const props = useComponentProps('tooltip', _props, theme)

const overrides = useComponentOverrides((ui: Tooltip['AppConfig']['ui']) => ui.tooltip)

// The tip of the arrow sticks out of the content by half the diagonal of its square, 7px for the 10px one of the theme:
// the gap is then kept between the trigger and that tip.
const contentProps = toRef(() => {
  const content = defu(props.content, { side: 'bottom', sideOffset: 8, collisionPadding: 8 }) as TooltipContentProps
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
  return keys.length && keys.every(key => typeof key === 'string') ? keys.map(key => key === 'meta' ? 'mod' : key!.toLowerCase()).join('+') : undefined
})

// The trigger binds to the element the slot renders, a bare text gets a `span`
function hasElement(open: boolean) {
  const flat = (nodes: VNode[] | undefined): VNode[] => (nodes ?? []).flatMap(node => node.type === Fragment ? flat(node.children as VNode[]) : [node])
  return flat(slots.default?.({ open })).some(node => node.type !== Comment && node.type !== Text)
}

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <TooltipRoot
    :open="props.open"
    :default-open="props.defaultOpen"
    :delay="props.delay"
    :close-delay="props.closeDelay"
    :disabled="!(props.text || props.kbds?.length || !!slots.content || !!props.controller) || props.disabled"
    :toggleable="props.toggleable"
    :close-on-press="props.closeOnPress"
    :type="props.type"
    :shortcut="props.shortcut ?? kbdsShortcut"
    :controller="props.controller"
    :debug="props.debug"
    :container="props.container"
    @open-change="onOpenChange"
    @open-change-complete="emits('openChangeComplete', $event)"
    @payload-change="(payload: unknown, details: ChangeDetails<TooltipPayloadChangeReason>) => emits('payloadChange', payload, details)"
  >
    <TooltipTrigger v-if="!!slots.default">
      <template #render="{ props: triggerProps, state: triggerState }">
        <Slot v-if="hasElement(triggerState.open)" v-bind="{ ...$attrs, ...triggerProps }" :class="props.class">
          <slot :open="triggerState.open" />
        </Slot>
        <span v-else v-bind="{ ...$attrs, ...triggerProps }" :class="props.class">
          <slot :open="triggerState.open" />
        </span>
      </template>
    </TooltipTrigger>

    <FieldGroupReset>
      <TooltipContent v-slot="{ state }" v-bind="contentProps" :class="ui.content({ class: [!slots.default && props.class, props.ui?.content] })">
        <slot name="content" :ui="ui" :payload="state.payload">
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

        <TooltipArrow v-if="!!props.arrow" :class="ui.arrow({ class: props.ui?.arrow })" />
      </TooltipContent>
    </FieldGroupReset>
  </TooltipRoot>
</template>
