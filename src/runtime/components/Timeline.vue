<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { TimelineOptions, TimelineStatus } from '@ui-sdk/vue/timeline'
import theme from '../theme/timeline'
import type { AvatarProps } from './Avatar.vue'
import type { IconProps } from './Icon.vue'
import type { DynamicSlots, AriaDataAttributes, LooseItem } from '../types/utils'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Timeline = ComponentConfig<typeof theme, AppConfig, 'timeline'>

export type { TimelineStatus, TimelineOrientation, TimelineState, TimelineItemState, TimelineMarkerState, TimelineConnectorState, TimelineTimeState, TimelineTitleState, TimelineDescriptionState } from '@ui-sdk/vue/timeline'

interface TimelineItemBase extends AriaDataAttributes {
  /** When the event happened, as people read it. */
  time?: string
  /** When the event happened, machine readable, like `2025-03-15`. Set on the `<time>` element. */
  datetime?: string
  /** What happened. It names the event for screen readers. */
  title?: string
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  avatar?: AvatarProps
  /** Names the event for the controller's `focus()`. Also the Vue `key` of the item. */
  value?: string
  /** Where the event stands in a process. The `current` one is announced as the current step and takes the tab stop first. */
  status?: TimelineStatus
  slot?: string
  class?: any
  ui?: Partial<Pick<Timeline['slots'], 'item' | 'container' | 'marker' | 'connector' | 'wrapper' | 'time' | 'title' | 'description'>>
}

/**
 * An event, with the custom fields `TMeta` adds, like `TimelineItem<{ author: string }>`.
 * They reach the slots typed.
 */
export type TimelineItem<TMeta extends object = {}> = TimelineItemBase & TMeta

export interface TimelineProps<T extends LooseItem<TimelineItem> = TimelineItem> extends Omit<TimelineOptions, 'orientation'> {
  /**
   * The element each part should render as. A single value is the root.
   * @defaultValue { root: 'div', title: 'div' }
   */
  as?: PartTag | { root?: PartTag, title?: PartTag }
  items: T[]
  /**
   * @defaultValue 'md'
   */
  size?: Timeline['variants']['size']
  /**
   * @defaultValue 'primary'
   */
  color?: Timeline['variants']['color']
  /**
   * Which way the events run, and which arrow keys move between them.
   * @defaultValue 'vertical'
   */
  orientation?: Timeline['variants']['orientation']
  class?: any
  ui?: Timeline['slots']
}

type SlotProps<T extends LooseItem<TimelineItem>> = (props: { item: T, index: number }) => VNode[]

export type TimelineSlots<T extends LooseItem<TimelineItem> = TimelineItem> = {
  marker?: SlotProps<T>
  wrapper?: SlotProps<T>
  time?: SlotProps<T>
  title?: SlotProps<T>
  description?: SlotProps<T>
} & DynamicSlots<T, 'marker' | 'wrapper' | 'time' | 'title' | 'description', { index: number }>

</script>

<script setup lang="ts" generic="T extends LooseItem<TimelineItem>">
import { computed, mergeProps } from 'vue'
import { timeline } from '@ui-sdk/core/timeline'
import { createTimelineController, Timeline as Root, TimelineItem as Item, TimelineMarker, TimelineConnector, TimelineTime, TimelineTitle as Title, TimelineDescription } from '@ui-sdk/vue/timeline'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { usePrefix } from '../composables/usePrefix'
import { getItemAttrs } from '../utils/attributes'
import { usePartsAs } from '../utils/parts'
import { tv } from '../utils/tv'
import { useTimelineParts } from '../parts/timeline'
import UAvatar from './Avatar.vue'

const _props = withDefaults(defineProps<TimelineProps<T>>(), {
  orientation: 'vertical'
})
const slots = defineSlots<TimelineSlots<T>>()

const props = useComponentProps<TimelineProps<T>>('timeline', _props, theme)

const overrides = useComponentOverrides((ui: Timeline['AppConfig']['ui']) => ui.timeline)
const prefix = usePrefix()

const rootProps = useForwardProps(props, ['orientation', 'loop', 'feed', 'busy', 'debug'])

const { root: TimelineRoot, title: TimelineTitle } = usePartsAs(timeline, () => props.as, { root: ['div', Root], title: ['div', Title] })

// The caller's controller or our own, exposed to focus an event from a template ref
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createTimelineController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  size: props.size,
  color: props.color
}))

// The parts take the classes of their theme slot from here
useTimelineParts(ui, () => props.ui)

// The marker's avatar: the item's, with the part's props merged in, so its `class` and `ui` add to ours
function avatarProps(item: T, part: Record<string, any>) {
  const avatar: Record<string, any> = item.avatar ?? {}
  return mergeProps({ size: props.size, icon: item.icon }, avatar, part, {
    ui: { ...avatar.ui, icon: [prefix('text-inherit'), avatar.ui?.icon], fallback: [prefix('text-inherit'), avatar.ui?.fallback] }
  })
}

function slotName(item: T, name: 'marker' | 'wrapper' | 'time' | 'title' | 'description') {
  return (item.slot ? `${item.slot}-${name}` : name) as keyof TimelineSlots<T>
}

defineExpose({
  /** The controller of the timeline: `focus(value?)`. */
  controller
})
</script>

<template>
  <TimelineRoot v-bind="rootProps" :controller="controller" :class="props.class">
    <Item
      v-for="(item, index) in props.items"
      :key="item.value ?? index"
      v-bind="getItemAttrs(item)"
      :value="item.value"
      :status="item.status"
      :class="[item.ui?.item, item.class]"
    >
      <div data-slot="timeline-container" :class="ui.container({ class: [props.ui?.container, item.ui?.container] })">
        <TimelineMarker :class="item.ui?.marker">
          <template #render="{ props: partProps }">
            <UAvatar v-bind="avatarProps(item, partProps)">
              <slot :name="slotName(item, 'marker')" :item="(item as Extract<T, { slot: string; }>)" :index="index" />
            </UAvatar>
          </template>
        </TimelineMarker>

        <TimelineConnector v-if="index < props.items.length - 1" :class="item.ui?.connector" />
      </div>

      <div data-slot="timeline-wrapper" :class="ui.wrapper({ class: [props.ui?.wrapper, item.ui?.wrapper] })">
        <slot :name="slotName(item, 'wrapper')" :item="(item as Extract<T, { slot: string; }>)" :index="index">
          <TimelineTime v-if="item.time || !!slots[slotName(item, 'time')]" :datetime="item.datetime" :class="item.ui?.time">
            <slot :name="slotName(item, 'time')" :item="(item as Extract<T, { slot: string; }>)" :index="index">
              {{ item.time }}
            </slot>
          </TimelineTime>
          <TimelineTitle v-if="item.title || !!slots[slotName(item, 'title')]" :class="item.ui?.title">
            <slot :name="slotName(item, 'title')" :item="(item as Extract<T, { slot: string; }>)" :index="index">
              {{ item.title }}
            </slot>
          </TimelineTitle>
          <TimelineDescription v-if="item.description || !!slots[slotName(item, 'description')]" :class="item.ui?.description">
            <slot :name="slotName(item, 'description')" :item="(item as Extract<T, { slot: string; }>)" :index="index">
              {{ item.description }}
            </slot>
          </TimelineDescription>
        </slot>
      </div>
    </Item>
  </TimelineRoot>
</template>
