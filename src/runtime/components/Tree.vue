<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode, CSSProperties } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { TreeOptions, TreeItemData, TreeItemState, TreeMode, TreeController, TreeValueChangeReason, TreeExpandedChangeReason, TreeCheckedChangeReason, TreeAnnouncement, ListHighlightDetails } from '@ui-sdk/vue/tree'
import theme from '../theme/tree'
import type { IconProps } from './Icon.vue'
import type { LinkProps, LinkPropsKeys } from './Link.vue'
import type { DynamicSlots, AriaDataAttributes, LooseItem } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type Tree = ComponentConfig<typeof theme, AppConfig, 'tree'>

export type { TreeActionDetails, TreeValueChangeReason, TreeExpandedChangeReason, TreeCheckedChangeReason, TreeChangeOptions, TreeMode, TreeCheckStrategy, TreeCheckedState, TreeAnnouncement, TreeState, TreeItemState, TreeGroupState } from '@ui-sdk/vue/tree'

/**
 * An item: UI SDK's `TreeItemData` (`value`, `label`, `children`, `disabled`), with the fields Nuxt UI renders.
 * With `to` or `href` it is a link.
 */
interface TreeItemBase extends Omit<TreeItemData, 'children' | 'href'>, Pick<LinkProps, LinkPropsKeys>, AriaDataAttributes {
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * The icon displayed at the end of the row. On a branch it replaces the chevron.
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  /** Whether the children stay in the page, hidden, while the item is collapsed. Overrides the tree's. */
  keepMounted?: boolean
  /** Whether the children stay findable with `hidden="until-found"` while the item is collapsed. Overrides the tree's. */
  hiddenUntilFound?: boolean
  /** The name of a slot to render this item with, and `<slot>-leading`, `<slot>-label`, `<slot>-trailing`. */
  slot?: string
  class?: any
  ui?: Partial<Pick<Tree['slots'], 'item' | 'label' | 'checkbox' | 'itemIcon' | 'itemText' | 'itemTrailing' | 'itemTrailingIcon' | 'indicator' | 'group'>>
}

/**
 * An item with the custom fields `TMeta` adds, like `TreeItem<{ size: number }>`. They reach the item slots typed.
 * `children` makes it a branch, and an empty array a branch whose children load with `loadChildren`.
 */
export type TreeItem<TMeta extends object = {}> = TreeItemBase & TMeta & {
  children?: LooseItem<TreeItem<TMeta>>[]
}

/** The selected value: one item's `value` or `null`, or a list with `mode: 'multiple'`. */
export type TreeModelValue<M extends TreeMode = 'single'> = M extends 'multiple' ? string[] : string | null

export interface TreeProps<T extends LooseItem<TreeItem> = TreeItem, M extends TreeMode = 'single'> extends Omit<TreeOptions, 'items' | 'mode' | 'value' | 'defaultValue' | 'onValueChange' | 'onExpandedChange' | 'onCheckedChange' | 'onHighlight' | 'controller'> {
  /** The items, each a `value` unique in the tree and a `label`, and `children` for a branch. */
  items?: T[]
  /**
   * How many items can be selected: one, several, or none, like a tree of links.
   * @defaultValue 'single'
   */
  mode?: M
  /** The selected value. Can be bound with `v-model`. `null` selects nothing, and with `mode: 'multiple'` it's a list. */
  modelValue?: TreeModelValue<M>
  /** The value selected at first, when uncontrolled. */
  defaultValue?: TreeModelValue<M>
  /** Drives the tree from anywhere: expand, collapse, select, check, reveal and focus. Create one with `createTreeController()`. */
  controller?: TreeController
  /**
   * Render the items nested, each branch's children in its group, or as a flat list indented by their level.
   * @defaultValue true
   */
  nested?: boolean
  /**
   * Render only the rows in view, for large trees. The rows are flat and aren't measured.
   * @defaultValue false
   */
  virtualize?: boolean | {
    /**
     * Number of rows rendered past each edge.
     * @defaultValue 4
     */
    overscan?: number
    /**
     * Size of a row, in pixels, from its index among the visible rows. Rows aren't measured, they take this height.
     * Defaults to the row height of the `size`.
     * @see https://ui-sdk.dev/docs/core/behaviors/create-virtualizer
     */
    estimate?: (index: number) => number
  }
  /**
   * @defaultValue 'primary'
   */
  color?: Tree['variants']['color']
  /**
   * @defaultValue 'md'
   */
  size?: Tree['variants']['size']
  /**
   * The icon displayed on the right side of a branch.
   * @defaultValue appConfig.ui.icons.chevronDown
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  /**
   * The icon displayed when a branch is expanded.
   * @defaultValue appConfig.ui.icons.folderOpen
   * @IconifyIcon
   */
  expandedIcon?: IconProps['name']
  /**
   * The icon displayed when a branch is collapsed.
   * @defaultValue appConfig.ui.icons.folder
   * @IconifyIcon
   */
  collapsedIcon?: IconProps['name']
  /**
   * The icon displayed while an item's action runs or a branch's children load.
   * @defaultValue appConfig.ui.icons.loading
   * @IconifyIcon
   */
  loadingIcon?: IconProps['name']
  /**
   * The icon displayed when a checkbox is checked.
   * @defaultValue appConfig.ui.icons.check
   * @IconifyIcon
   */
  checkedIcon?: IconProps['name']
  /**
   * The icon displayed when a checkbox is partly checked.
   * @defaultValue appConfig.ui.icons.minus
   * @IconifyIcon
   */
  indeterminateIcon?: IconProps['name']
  class?: any
  ui?: Tree['slots']
}

export interface TreeEmits<M extends TreeMode = 'single'> {
  'update:modelValue': [value: TreeModelValue<M>]
  'update:expanded': [expanded: string[]]
  'update:checked': [checked: string[]]
  /** Runs before `update:modelValue`. `details.reason` says why, and `details.cancel()` stops it. */
  'valueChange': [value: TreeModelValue<M>, details: ChangeDetails<TreeValueChangeReason>]
  /** Runs before `update:expanded`. `details.reason` says why, and `details.cancel()` stops it. */
  'expandedChange': [expanded: string[], details: ChangeDetails<TreeExpandedChangeReason>]
  /** Runs before `update:checked`. `details.reason` says why, and `details.cancel()` stops it. */
  'checkedChange': [checked: string[], details: ChangeDetails<TreeCheckedChangeReason>]
  /** Runs when the keyboard moves focus to an item, with its row among the items that show. */
  'highlight': [value: string, details: ListHighlightDetails]
}

type ItemSlotProps<T> = { item: T, index: number } & TreeItemState

export type TreeSlots<T extends LooseItem<TreeItem> = TreeItem> = {
  'item'?(props: ItemSlotProps<T> & { ui: Tree['ui'] }): VNode[]
  'item-leading'?(props: ItemSlotProps<T> & { ui: Tree['ui'] }): VNode[]
  'item-label'?(props: ItemSlotProps<T>): VNode[]
  'item-trailing'?(props: ItemSlotProps<T> & { ui: Tree['ui'] }): VNode[]
}
& DynamicSlots<T, 'label', Omit<ItemSlotProps<T>, 'item'>>
& DynamicSlots<T, 'leading' | 'trailing', Omit<ItemSlotProps<T>, 'item'> & { ui: Tree['ui'] }>

</script>

<script setup lang="ts" generic="T extends LooseItem<TreeItem>, M extends TreeMode = 'single'">
import { computed, mergeProps, onMounted, ref, useTemplateRef } from 'vue'
import { Tree as TreeRoot, TreeItem as TreeItemPart, TreeItemLabel, TreeItemIndicator, TreeItemCheckbox, TreeGroup, createTreeController, treeFromPaths, visibleTreeRows } from '@ui-sdk/vue/tree'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { pickLinkProps } from '../utils/link'
import { getItemAttrs } from '../utils/attributes'
import { useModelValue } from '../utils/field'
import { getEstimateSize } from '../utils/virtualizer'
import { useVirtualizer } from '../composables/useVirtualizer'
import { tv } from '../utils/tv'
import { useTreeParts } from '../parts/tree'
import ULink from './Link.vue'
import ULinkBase from './LinkBase.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TreeProps<T, M>>(), {
  nested: true
})
const emits = defineEmits<TreeEmits<M>>()
const slots = defineSlots<TreeSlots<T>>()

const props = useComponentProps<TreeProps<T, M>>('tree', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Tree['AppConfig']
const overrides = useComponentOverrides((ui: Tree['AppConfig']['ui']) => ui.tree)

const rootProps = useForwardProps(props, ['mode', 'defaultValue', 'activation', 'defaultExpanded', 'expandOnPress', 'checkable', 'defaultChecked', 'checkStrategy', 'onAction', 'loadChildren', 'current', 'disabled', 'focusableWhenDisabled', 'keepMounted', 'hiddenUntilFound', 'debug'])

// With `v-model`, `v-model:expanded` or `v-model:checked` bound, a model set back to `undefined` empties the tree
const model = useModelValue(() => props.modelValue, () => props.mode === 'multiple' ? [] : null)
const expandedModel = useModelValue(() => props.expanded, () => [], 'expanded')
const checkedModel = useModelValue(() => props.checked, () => [], 'checked')

// The caller's controller or our own, exposed to drive the tree from a template ref. Read through a computed,
// like Command's, so a controller passed later or swapped takes over
const ownController = createTreeController()
const treeController = computed(() => props.controller ?? ownController)

// `paths` gives the items too: the tree renders them as it renders `items`.
// UI SDK types them `TreeItemData`, whose `href` is a string, where ours takes the `to` and `href` of a link
const treeItems = computed(() => (props.items ?? (props.paths ? treeFromPaths(props.paths) : [])) as T[])

const focused = ref<string>()

// Virtualized through UI SDK's `createVirtualizer`: every item stays in `items`, only the rows in view render,
// each placed from its row index, and `@highlight` scrolls the tree to the row
const virtual = computed(() => {
  if (!props.virtualize) {
    return
  }
  const options = typeof props.virtualize === 'object' ? props.virtualize : {}
  // Read here, not in `estimate`, so a new `size` lays the rows out again
  const height = getEstimateSize([], props.size ?? 'md')(0)
  return {
    overscan: options.overscan ?? 4,
    estimate: options.estimate ?? (() => height)
  }
})

// eslint-disable-next-line vue/no-dupe-keys
const nested = computed(() => !virtual.value && props.nested)

// Flat, the rows are the items of the expanded branches. UI SDK holds the expanded branches while the tree is
// uncontrolled, so they are mirrored here from `update:expanded`, and once mounted, with the ancestors of `current`.
const uncontrolledExpanded = ref<string[]>(props.defaultExpanded ?? [])

const expanded = computed(() => expandedModel.value ?? uncontrolledExpanded.value)
const rows = computed(() => nested.value ? [] : visibleTreeRows(treeItems.value as unknown as TreeItemData[], expanded.value) as unknown as { item: T, level: number, index: number }[])

onMounted(() => {
  if (!nested.value) {
    uncontrolledExpanded.value = treeController.value.getExpanded()
  }
})

function onExpanded(value: string[]) {
  uncontrolledExpanded.value = value
  emits('update:expanded', value)
}

const rootRef = useTemplateRef('rootRef')
// Scrolled out of view, the focused row stays rendered, in its place: without it the focus drops to the page and the keyboard with it
const focusedRow = computed(() => focused.value === undefined ? -1 : rows.value.findIndex(row => row.item.value === focused.value))
const { VirtualRows, scrollToIndex } = useVirtualizer(() => virtual.value && { ...virtual.value, keep: focusedRow.value }, () => virtual.value ? rootRef.value?.$el as HTMLElement | undefined : undefined)

function onHighlight(value: string, details: ListHighlightDetails) {
  emits('highlight', value, details)

  if (virtual.value) {
    scrollToIndex(details.index)
  }
}

// What screen readers hear when a branch expands, collapses, starts loading or fails to load, from the locale
function announce(change: TreeAnnouncement) {
  if (props.announcement) {
    return props.announcement(change)
  }
  return t(`tree.${change.type === 'load-failed' ? 'loadFailed' : change.type}`, { label: change.label })
}

// The state of a part reads its fields lazily, so `v-bind` would spread nothing: the slots get them copied
function stateProps(state: TreeItemState): TreeItemState {
  const { expanded, selected, checked, disabled, branch, level, current, loading, failed, pending } = state
  return { expanded, selected, checked, disabled, branch, level, current, loading, failed, pending }
}

// The slot of a row, or of one of its parts: the `slot` of the item names it, `item` otherwise
function slotName(item: { slot?: string }): 'item'
function slotName(item: { slot?: string }, part: 'leading' | 'trailing'): 'item-leading'
function slotName(item: { slot?: string }, part: 'label'): 'item-label'
function slotName(item: { slot?: string }, part?: string) {
  return [item.slot || 'item', part].filter(Boolean).join('-')
}

// An item's `aria-*` go to its treeitem, which takes the focus, and its `data-*` to the label.
// `aria-label` stays on the label too: the treeitem is named by it through `aria-labelledby`, which wins over its own `aria-label`
function treeitemAttrs(item: Record<string, unknown>) {
  const { 'aria-label': _, ...attrs } = getItemAttrs(item, 'aria')
  return attrs
}

function labelAttrs(item: Record<string, unknown>) {
  return { ...getItemAttrs(item, 'data'), 'aria-label': item['aria-label'] as string | undefined }
}

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  size: props.size,
  nested: nested.value,
  virtualize: !!virtual.value
}))

// The parts take the classes of their theme slot from here
useTreeParts(ui, () => props.ui)

// `any`: the item slots are typed from `items`, which the template can't follow through a reusable template
const [DefineRowTemplate, ReuseRowTemplate] = createReusableTemplate<{ item: any, index: number, state: TreeItemState }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    state: { type: Object, required: true }
  }
})
const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: any, index: number, rowStyle?: CSSProperties }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    rowStyle: { type: Object, required: false }
  }
})

defineExpose({
  /** The controller of the tree: `expand(value)`, `collapse(value)`, `expandAll()`, `setValue(value)`, `reveal(value)`, `focus()`... */
  controller: treeController
})
</script>

<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineRowTemplate v-slot="{ item, index, state }">
    <slot :name="slotName(item)" :item="item" :index="index" v-bind="state" :ui="ui">
      <TreeItemCheckbox v-if="props.checkable" :class="item.ui?.checkbox">
        <UIcon v-if="state.checked" :name="state.checked === 'indeterminate' ? (props.indeterminateIcon || appConfig.ui.icons.minus) : (props.checkedIcon || appConfig.ui.icons.check)" />
      </TreeItemCheckbox>

      <slot :name="slotName(item, 'leading')" :item="item" :index="index" v-bind="state" :ui="ui">
        <UIcon v-if="state.pending" :name="props.loadingIcon || appConfig.ui.icons.loading" data-slot="tree-item-icon" :class="ui.itemIcon({ class: [props.ui?.itemIcon, item.ui?.itemIcon], loading: true })" />
        <UIcon v-else-if="item.icon" :name="item.icon" data-slot="tree-item-icon" :class="ui.itemIcon({ class: [props.ui?.itemIcon, item.ui?.itemIcon] })" />
        <UIcon v-else-if="state.branch" :name="state.expanded ? (props.expandedIcon || appConfig.ui.icons.folderOpen) : (props.collapsedIcon || appConfig.ui.icons.folder)" data-slot="tree-item-icon" :class="ui.itemIcon({ class: [props.ui?.itemIcon, item.ui?.itemIcon] })" />
      </slot>

      <span v-if="item.label || !!slots[slotName(item, 'label')]" data-slot="tree-item-text" :class="ui.itemText({ class: [props.ui?.itemText, item.ui?.itemText] })">
        <slot :name="slotName(item, 'label')" :item="item" :index="index" v-bind="state">
          {{ item.label }}
        </slot>
      </span>

      <span v-if="state.branch || item.trailingIcon || !!slots[slotName(item, 'trailing')]" data-slot="tree-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
        <slot :name="slotName(item, 'trailing')" :item="item" :index="index" v-bind="state" :ui="ui">
          <TreeItemIndicator v-if="state.branch" :loading="state.loading" :class="item.ui?.indicator">
            <UIcon :name="state.loading ? (props.loadingIcon || appConfig.ui.icons.loading) : state.failed ? appConfig.ui.icons.reload : (item.trailingIcon || props.trailingIcon || appConfig.ui.icons.chevronDown)" />
          </TreeItemIndicator>
          <UIcon v-else-if="item.trailingIcon" :name="item.trailingIcon" data-slot="tree-item-trailing-icon" :class="ui.itemTrailingIcon({ class: [props.ui?.itemTrailingIcon, item.ui?.itemTrailingIcon] })" />
        </slot>
      </span>
    </slot>
  </DefineRowTemplate>

  <DefineItemTemplate v-slot="{ item, index, rowStyle }">
    <TreeItemPart
      v-slot="{ state }"
      v-bind="treeitemAttrs(item)"
      :value="item.value"
      :label="item.label"
      :disabled="item.disabled"
      :branch="item.children !== undefined"
      :style="rowStyle"
      :class="item.ui?.item"
      @focusin="virtual && (focused = item.value)"
    >
      <ULink v-if="item.to || item.href" v-slot="linkProps" v-bind="pickLinkProps(item)" custom>
        <TreeItemLabel v-bind="labelAttrs(item)" :class="[item.ui?.label, item.class]">
          <template #render="{ props: partProps, children }">
            <ULinkBase v-bind="mergeProps(partProps, linkProps)" :disabled="item.disabled">
              <component :is="children" />
            </ULinkBase>
          </template>

          <ReuseRowTemplate :item="item" :index="index" :state="stateProps(state)" />
        </TreeItemLabel>
      </ULink>

      <TreeItemLabel v-else v-bind="labelAttrs(item)" :class="[item.ui?.label, item.class]">
        <ReuseRowTemplate :item="item" :index="index" :state="stateProps(state)" />
      </TreeItemLabel>

      <TreeGroup v-if="nested && item.children" :keep-mounted="item.keepMounted" :hidden-until-found="item.hiddenUntilFound" :class="item.ui?.group">
        <ReuseItemTemplate v-for="(child, childIndex) in (item.children as T[])" :key="child.value" :item="child" :index="childIndex" />
      </TreeGroup>
    </TreeItemPart>
  </DefineItemTemplate>

  <TreeRoot
    ref="rootRef"
    v-bind="{ ...$attrs, ...rootProps }"
    :items="(treeItems as unknown as TreeItemData[])"
    :value="model"
    :expanded="expandedModel"
    :checked="checkedModel"
    :controller="treeController"
    :pending-announcement="props.pendingAnnouncement ?? t('tree.pending')"
    :announcement="announce"
    :class="props.class"
    @update:model-value="emits('update:modelValue', $event as TreeModelValue<M>)"
    @value-change="(value, details) => emits('valueChange', value as TreeModelValue<M>, details)"
    @update:expanded="onExpanded"
    @expanded-change="(value, details) => emits('expandedChange', value, details)"
    @update:checked="emits('update:checked', $event)"
    @checked-change="(value, details) => emits('checkedChange', value, details)"
    @highlight="onHighlight"
  >
    <VirtualRows v-if="virtual" v-slot="{ item: row, style }" :rows="rows">
      <ReuseItemTemplate :key="row.item.value" :item="row.item" :index="row.index" :row-style="style" />
    </VirtualRows>

    <template v-else-if="!nested">
      <ReuseItemTemplate v-for="{ item, index } in rows" :key="item.value" :item="item" :index="index" />
    </template>

    <template v-else>
      <ReuseItemTemplate v-for="(item, index) in treeItems" :key="item.value" :item="item" :index="index" />
    </template>
  </TreeRoot>
</template>
