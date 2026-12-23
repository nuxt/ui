<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ResizableOptions, ResizablePanelProps, ResizableHandleProps, ResizableHandleState, ResizableLayoutChangeDetails, ResizableLayoutCommitDetails, ResizableSize } from '@ui-sdk/vue/resizable'
import theme from '../theme/resizable'
import type { DynamicSlots } from '../types/utils'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Resizable = ComponentConfig<typeof theme, AppConfig, 'resizable'>

export type { ResizableLayoutChangeDetails, ResizableLayoutCommitDetails, ResizableLayoutChangeReason, ResizableChangeOptions, ResizableSize, ResizableStorage, ResizableState, ResizablePanelState, ResizableHandleState, ResizablePanelProps, ResizableHandleProps } from '@ui-sdk/vue/resizable'

/**
 * A panel of the group: the props of UI SDK's `ResizablePanel`, with the fields Nuxt UI renders.
 */
interface ResizableItemBase extends ResizablePanelProps {
  /**
   * Identifies the panel for the controller, `aria-controls` and saved layouts. It's the element's id. Generated when left out.
   * Also the Vue `key` of the panel.
   */
  id?: string
  /** The handle after the panel: `disabled` fixes it in place, `aria-label` names it. Ignored on the last panel. */
  handle?: ResizableHandleProps & { 'aria-label'?: string }
  slot?: string
  class?: any
  ui?: Partial<Pick<Resizable['slots'], 'panel' | 'handle'>>
}

/**
 * A panel with the custom fields `TMeta` adds, like `ResizableItem<{ title: string }>`.
 * They reach the slots typed.
 */
export type ResizableItem<TMeta extends object = {}> = ResizableItemBase & TMeta

export interface ResizableProps<T extends ResizableItem = ResizableItem> extends Omit<ResizableOptions, 'onLayoutChange' | 'onLayoutCommit'> {
  /**
   * The element each part should render as. A single value is the root.
   * @defaultValue { root: 'div', panel: 'div' }
   */
  as?: PartTag | { root?: PartTag, panel?: PartTag }
  items?: T[]
  /** Each panel's size in percent, in order. Can be bound with `v-model`, as `layout` is with `v-model:layout`. */
  modelValue?: number[]
  /**
   * The direction panels are laid out in. Horizontal panels sit side by side, vertical ones stack.
   * @defaultValue 'horizontal'
   */
  orientation?: Resizable['variants']['orientation']
  class?: any
  ui?: Resizable['slots']
}

export interface ResizableEmits {
  'update:modelValue': [layout: number[]]
  'update:layout': [layout: number[]]
  /** Runs while the layout changes: on every frame of a drag and every key. `details.reason` says why, and `details.cancel()` keeps the layout. */
  'layoutChange': [layout: number[], details: ResizableLayoutChangeDetails]
  /** Runs once an interaction that changed the layout ends: the pointer lifts, the key comes up, or a panel collapses. For saving. */
  'layoutCommit': [layout: number[], details: ResizableLayoutCommitDetails]
}

/**
 * What the slot of a panel receives: the item, its index, and the state and methods of its panel.
 */
interface ResizablePanelSlotProps {
  index: number
  /** Whether the panel is down at its `collapsedSize`. */
  collapsed: boolean
  /** Collapses the panel, if it's collapsible. */
  collapse: () => boolean
  /** Expands the panel to the size it had before it collapsed, or its minimum. */
  expand: () => boolean
  /** Resizes the panel, in percent or with a unit. Its neighbours give or take the difference. */
  resize: (size: ResizableSize) => boolean
  ui: Resizable['ui']
}

type SlotProps<T extends ResizableItem> = (props: { item: T } & ResizablePanelSlotProps) => VNode[]

export type ResizableSlots<T extends ResizableItem = ResizableItem> = {
  'resize-handle'?: (props: { index: number, ui: Resizable['ui'] } & Pick<ResizableHandleState, 'dragging' | 'hovering' | 'disabled'>) => VNode[]
} & DynamicSlots<T, undefined, ResizablePanelSlotProps> & {
  [key: `panel-${number}`]: SlotProps<T> | undefined
}

</script>

<script setup lang="ts" generic="T extends ResizableItem">
import { computed } from 'vue'
import { resizable } from '@ui-sdk/core/resizable'
import { Resizable as Root, ResizablePanel as Panel, ResizableHandle, createResizableController } from '@ui-sdk/vue/resizable'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { usePartsAs } from '../utils/parts'
import { tv } from '../utils/tv'
import { useResizableParts } from '../parts/resizable'

const _props = withDefaults(defineProps<ResizableProps<T>>(), {
  orientation: 'horizontal'
})
const emits = defineEmits<ResizableEmits>()
defineSlots<ResizableSlots<T>>()

const props = useComponentProps<ResizableProps<T>>('resizable', _props, theme)

const { t } = useLocale()
const overrides = useComponentOverrides((ui: Resizable['AppConfig']['ui']) => ui.resizable)

const rootProps = useForwardProps(props, ['modelValue', 'layout', 'defaultLayout', 'orientation', 'disabled', 'step', 'largeStep', 'autoSaveId', 'storage', 'debug'])

// The caller's controller or our own, so the panel slots and a template ref can always resize the group
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createResizableController()
const controller = computed(() => props.controller ?? ownController)

// The parts whose element `as` can change, ready-made for their own element
const { root: ResizableRoot, panel: ResizablePanel } = usePartsAs(resizable, () => props.as, { root: ['div', Root], panel: ['div', Panel] })

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation
}))

// The parts take the classes of their theme slot from here
useResizableParts(ui, () => props.ui)

defineExpose({
  /** The controller of the group: `getLayout()`, `setLayout(layout)`, `collapse(panel)`, `expand(panel)`, `resize(panel, size)` and `isCollapsed(panel)`, by panel id or index. */
  controller
})
</script>

<template>
  <ResizableRoot
    v-bind="rootProps"
    :controller="controller"
    :class="props.class"
    @layout-change="(layout: number[], details: ResizableLayoutChangeDetails) => emits('layoutChange', layout, details)"
    @layout-commit="(layout: number[], details: ResizableLayoutCommitDetails) => emits('layoutCommit', layout, details)"
    @update:layout="emits('update:layout', $event)"
    @update:model-value="emits('update:modelValue', $event)"
  >
    <template v-for="(item, index) in props.items" :key="item.id ?? index">
      <ResizablePanel
        :id="item.id"
        v-slot="{ state }"
        :default-size="item.defaultSize"
        :min-size="item.minSize"
        :max-size="item.maxSize"
        :collapsible="item.collapsible"
        :collapsed-size="item.collapsedSize"
        :class="[item.ui?.panel, item.class]"
      >
        <slot
          :name="((item.slot || `panel-${index}`) as keyof ResizableSlots<T>)"
          :item="(item as Extract<T, { slot: string }>)"
          :index="index"
          :collapsed="state.collapsed"
          :collapse="() => controller.collapse(index)"
          :expand="() => controller.expand(index)"
          :resize="(size: ResizableSize) => controller.resize(index, size)"
          :ui="ui"
        />
      </ResizablePanel>

      <ResizableHandle
        v-if="index < props.items!.length - 1"
        v-slot="{ state: handle }"
        :aria-label="t('resizable.resize')"
        v-bind="item.handle"
        :class="item.ui?.handle"
      >
        <slot
          name="resize-handle"
          :index="index"
          :dragging="handle.dragging"
          :hovering="handle.hovering"
          :disabled="handle.disabled"
          :ui="ui"
        />
      </ResizableHandle>
    </template>
  </ResizableRoot>
</template>
