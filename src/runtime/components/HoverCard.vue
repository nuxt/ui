<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { HoverCardOptions, HoverCardController, HoverCardContentProps, HoverCardContentState, HoverCardOpenChangeReason, HoverCardPayloadChangeReason } from '@ui-sdk/vue/hover-card'
import theme from '../theme/hover-card'
import type { LinkProps, LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type HoverCard = ComponentConfig<typeof theme, AppConfig, 'hoverCard'>

export type { HoverCardOpenChangeReason, HoverCardPayloadChangeReason, HoverCardArrowState, HoverCardContentState, HoverCardTriggerState, HoverCardContentProps } from '@ui-sdk/vue/hover-card'

export interface HoverCardProps<P = unknown> extends Omit<HoverCardOptions, 'controller' | 'onOpenChange' | 'onOpenChangeComplete' | 'onPayloadChange'>, /** @vue-ignore */ Pick<LinkProps, LinkPropsKeys> {
  /** Opens, closes and inspects the card from anywhere, connects links outside it and gives it a typed `payload`. Create one with `createHoverCardController()`. */
  controller?: HoverCardController<P>
  /**
   * The content of the card: its position against the link or an `anchor`, `keepMounted` and its own `container`.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8 }
   */
  content?: HoverCardContentProps
  /**
   * Display an arrow alongside the card. The gap of `content.sideOffset` is then kept between the link and the tip of the arrow.
   * @defaultValue false
   */
  arrow?: boolean
  class?: any
  ui?: HoverCard['slots']
}

export interface HoverCardEmits<P = unknown> {
  'update:open': [open: boolean]
  'openChange': [open: boolean, details: ChangeDetails<HoverCardOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  'payloadChange': [payload: P, details: ChangeDetails<HoverCardPayloadChangeReason>]
}

export interface HoverCardSlots<P = unknown> {
  default?(props: { open: boolean }): VNode[]
  content?(props: { state: HoverCardContentState<P> }): VNode[]
}
</script>

<script setup lang="ts" generic="P = unknown">
import { computed, mergeProps, toRef } from 'vue'
import { defu } from 'defu'
import { HoverCard as HoverCardRoot, HoverCardTrigger, HoverCardContent, HoverCardArrow, createHoverCardController } from '@ui-sdk/vue/hover-card'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { ButtonGroupReset } from '../composables/useButtonGroup'
import { Slot, hasElement } from '../utils/primitive'
import { tv } from '../utils/tv'
import { useHoverCardParts } from '../parts/hover-card'
import ULink from './Link.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<HoverCardProps<P>>()
const emits = defineEmits<HoverCardEmits<P>>()
const slots = defineSlots<HoverCardSlots<P>>()

const props = useComponentProps<HoverCardProps<P>>('hoverCard', _props, theme)

const overrides = useComponentOverrides((ui: HoverCard['AppConfig']['ui']) => ui.hoverCard)

const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'delay', 'closeDelay', 'disabled', 'container', 'debug'], emits)

// The tip of the arrow sticks out of the content by half the diagonal of its square, 7px for the 10px one of the theme:
// the gap is then kept between the link and that tip.
const contentProps = toRef(() => {
  const content = defu(props.content, { side: 'bottom', sideOffset: 8, collisionPadding: 8 }) as HoverCardContentProps
  return props.arrow ? { ...content, sideOffset: (content.sideOffset ?? 0) + 7 } : content
})

// The content typed by the controller's payload, which its state hands to the slot
const HoverCardContentOf = HoverCardContent<P>

// The exposed controller, the caller's or our own
const ownController = createHoverCardController()
// eslint-disable-next-line vue/no-dupe-keys
const controller = computed(() => (props.controller ?? ownController) as HoverCardController<P>)

// The trigger binds to the element the slot renders, a bare text gets a `ULink`, which takes `to` from the attributes
// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

// The parts take the classes of their theme slot from here
useHoverCardParts(ui, () => props.ui, ['content'])

defineExpose({
  /** The controller of the card: `open({ payload, anchor })`, `close()`, `toggle()`, `isOpen()`, `getPayload()` and `focus()`. */
  controller
})
</script>

<template>
  <HoverCardRoot v-bind="rootProps" :controller="controller">
    <HoverCardTrigger v-if="!!slots.default">
      <template #render="{ props: triggerProps, state }">
        <component :is="hasElement(slots.default({ open: state.open })) ? Slot : ULink" v-bind="mergeProps($attrs, triggerProps)" :class="props.class">
          <slot :open="state.open" />
        </component>
      </template>
    </HoverCardTrigger>

    <ButtonGroupReset>
      <HoverCardContentOf v-slot="{ state }" data-slot="hover-card-content" v-bind="{ ...contentProps, ...(slots.default ? {} : $attrs) }" :class="ui.content({ class: [!slots.default && props.class, props.ui?.content] })">
        <slot name="content" :state="state" />

        <HoverCardArrow v-if="!!props.arrow" />
      </HoverCardContentOf>
    </ButtonGroupReset>
  </HoverCardRoot>
</template>
