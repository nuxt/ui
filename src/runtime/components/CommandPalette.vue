<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { ListboxRootProps, ListboxRootEmits } from 'reka-ui'
import type { VNode } from 'vue'
import type { FuseResult } from 'fuse.js'
import type { AppConfig } from '@nuxt/schema'
import type { UseFuseOptions } from '@vueuse/integrations/useFuse'
import theme from '#build/ui/command-palette'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { AvatarProps } from './Avatar.vue'
import type { ButtonProps } from './Button.vue'
import type { ChipProps } from './Chip.vue'
import type { KbdProps } from './Kbd.vue'
import type { InputProps } from './Input.vue'
import type { LinkProps, LinkPropsKeys } from './Link.vue'
import type { IconProps } from './Icon.vue'
import type { GetItemKeys } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type CommandPalette = ComponentConfig<typeof theme, AppConfig, 'commandPalette'>

export interface CommandPaletteItem extends Omit<LinkProps, 'type' | 'raw' | 'custom' | 'ui'> {
  prefix?: string
  label?: string
  suffix?: string
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  avatar?: AvatarProps
  chip?: ChipProps
  kbds?: KbdProps['value'][] | KbdProps[]
  active?: boolean
  loading?: boolean
  disabled?: boolean
  slot?: string
  /**
   * The placeholder to display when the item has children.
   */
  placeholder?: string
  children?: CommandPaletteItem[]
  onSelect?: (e: Event) => void
  class?: any
  ui?: Partial<Pick<CommandPalette['slots'], 'item' | 'itemLeadingIcon' | 'itemLeadingAvatarSize' | 'itemLeadingAvatar' | 'itemLeadingChipSize' | 'itemLeadingChip' | 'itemWrapper' | 'itemLabel' | 'itemDescription' | 'itemLabelPrefix' | 'itemLabelBase' | 'itemLabelSuffix' | 'itemTrailing' | 'itemTrailingKbds' | 'itemTrailingKbdsSize' | 'itemTrailingHighlightedIcon' | 'itemTrailingIcon'>>
  [key: string]: any
}

export interface CommandPaletteGroup<T extends CommandPaletteItem = CommandPaletteItem> {
  id: string
  label?: string
  slot?: string
  items?: T[]
  /**
   * Whether to filter group items with [useFuse](https://vueuse.org/integrations/useFuse).
   * When `true`, items will not be filtered which is useful for custom filtering (useAsyncData, useFetch, etc.).
   * @defaultValue false
   */
  ignoreFilter?: boolean
  /** Filter group items after the search happened. */
  postFilter?: (searchTerm: string, items: T[]) => T[]
  /**
   * The icon displayed when an item is highlighted.
   * @IconifyIcon
   */
  highlightedIcon?: IconProps['name']
}

export interface CommandPaletteProps<G extends CommandPaletteGroup<T> = CommandPaletteGroup<any>, T extends CommandPaletteItem = CommandPaletteItem> extends Pick<ListboxRootProps, 'multiple' | 'disabled' | 'modelValue' | 'defaultValue' | 'highlightOnHover' | 'loop' | 'selectionBehavior' | 'by'>, Pick<UseComponentIconsProps, 'loading' | 'loadingIcon'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /**
   * @defaultValue 'md'
   */
  size?: CommandPalette['variants']['size']
  /**
   * The icon displayed in the input. Set to `false` to hide the icon.
   * @defaultValue appConfig.ui.icons.search
   * @IconifyIcon
   */
  icon?: IconProps['name'] | false
  /**
   * The icon displayed on the right side of the input.
   * @defaultValue appConfig.ui.icons.search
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
   * The icon displayed when an item has children.
   * @defaultValue appConfig.ui.icons.chevronRight
   * @IconifyIcon
   */
  childrenIcon?: IconProps['name']
  /**
   * The placeholder text for the input.
   * @defaultValue t('commandPalette.placeholder')
   */
  placeholder?: InputProps['placeholder']
  /**
   * Automatically focus the input when component is mounted.
   * @defaultValue true
   */
  autofocus?: boolean
  /**
   * Display a close button in the input (useful when inside a Modal for example).
   * `{ size: 'md', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @emits 'update:open'
   * @defaultValue false
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the close button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  closeIcon?: IconProps['name']
  /**
   * Display a button to navigate back in history.
   * `{ size: 'md', color: 'neutral', variant: 'link' }`{lang="ts-type"}
   * @defaultValue true
   */
  back?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the back button.
   * @defaultValue appConfig.ui.icons.arrowLeft
   * @IconifyIcon
   */
  backIcon?: IconProps['name']
  /**
   * Configure the input or hide it with `false`.
   * @defaultValue true
   */
  input?: boolean | Omit<InputProps, 'modelValue' | 'defaultValue'>
  groups?: G[]
  /**
   * Options for [useFuse](https://vueuse.org/integrations/useFuse).
   * @defaultValue {
      fuseOptions: {
        ignoreLocation: true,
        threshold: 0.1,
        keys: ['label', 'description', 'suffix']
      },
      resultLimit: 12,
      matchAllWhenSearchEmpty: true
    }
   */
  fuse?: UseFuseOptions<T>
  /**
   * Enable virtualization for large lists.
   * Note: when enabled, all groups are flattened into a single list due to a limitation of Reka UI (https://github.com/unovue/reka-ui/issues/1885).
   * @defaultValue false
   */
  virtualize?: boolean | {
    /**
     * Number of items rendered outside the visible area
     * @defaultValue 12
     */
    overscan?: number
    /**
     * Estimated size (in px) of each item, or a function that returns the size for a given index
     * @defaultValue 32
     */
    estimateSize?: number | ((index: number) => number)
  }
  /**
   * When `items` is an array of objects, select the field to use as the value instead of the object itself.
   * @defaultValue undefined
   */
  valueKey?: GetItemKeys<T>
  /**
   * The key used to get the label from the item.
   * @defaultValue 'label'
   */
  labelKey?: GetItemKeys<T>
  /**
   * The key used to get the description from the item.
   * @defaultValue 'description'
   */
  descriptionKey?: GetItemKeys<T>
  /**
   * Whether to preserve the order of groups as defined in the `groups` prop when filtering.
   * When `false`, groups will appear based on item matches.
   * @defaultValue false
   */
  preserveGroupOrder?: boolean
  /**
   * When `true`, items will not be filtered which is useful for custom filtering (useAsyncData, useFetch, etc.).
   * Applies to every group, unless the group sets its own `ignoreFilter` field.
   * @defaultValue false
   */
  ignoreFilter?: boolean
  /**
   * Delay (in milliseconds) before the search term is passed to Fuse (debounced).
   * Useful when indexing large datasets where fuzzy search becomes the bottleneck — the input stays responsive while Fuse and the result pipeline only re-run after typing settles.
   * Set to `0` (the default) to disable.
   * @defaultValue 0
   */
  searchDelay?: number
  class?: any
  ui?: CommandPalette['slots']
}

export type CommandPaletteEmits<T extends CommandPaletteItem = CommandPaletteItem> = Omit<ListboxRootEmits<T>, 'invalid'> & {
  'update:open': [value: boolean]
}

type SlotProps<T> = (props: { item: T, index: number, ui: CommandPalette['ui'] }) => VNode[]
type GroupSlotProps<T extends CommandPaletteItem = CommandPaletteItem, G extends CommandPaletteGroup<T> = CommandPaletteGroup<T>> = (props: { group: G, label: string, ui: CommandPalette['ui'] }) => VNode[]

type GroupSlots<T extends CommandPaletteItem = CommandPaletteItem, G extends CommandPaletteGroup<T> = CommandPaletteGroup<T>> = {
  'group-label'?: GroupSlotProps<T, G>
} & Record<`${string}-group-label`, GroupSlotProps<T, G>>

export type CommandPaletteSlots<T extends CommandPaletteItem = CommandPaletteItem, G extends CommandPaletteGroup<T> = CommandPaletteGroup<T>> = {
  'empty'?(props: { searchTerm: string }): VNode[]
  'footer'?(props: { ui: CommandPalette['ui'] }): VNode[]
  'back'?(props: { ui: CommandPalette['ui'] }): VNode[]
  'close'?(props: { ui: CommandPalette['ui'] }): VNode[]
  'item'?: SlotProps<T>
  'item-leading'?: SlotProps<T>
  'item-label'?: SlotProps<T>
  'item-description'?: SlotProps<T>
  'item-trailing'?: SlotProps<T>
} & Record<string, SlotProps<T>> & GroupSlots<T, G>

</script>

<script setup lang="ts" generic="G extends CommandPaletteGroup<T>, T extends CommandPaletteItem">
import { computed, ref, useTemplateRef, toRef, watch, nextTick } from 'vue'
import { ListboxRoot, ListboxFilter, ListboxContent, ListboxGroup, ListboxGroupLabel, ListboxVirtualizer, ListboxItem, ListboxItemIndicator } from 'reka-ui'
import { useForwardProps } from '../composables/useForwardProps'
import { defu } from 'defu'
import { createReusableTemplate, refDebounced, refThrottled } from '@vueuse/core'
import { useFuse } from '@vueuse/integrations/useFuse'
import { useAppConfig } from '#imports'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { omit, get } from '../utils'
import { highlight } from '../utils/search'
import { pickLinkProps } from '../utils/link'
import { getEstimateSize } from '../utils/virtualizer'
import { tv } from '../utils/tv'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import UButton from './Button.vue'
import UChip from './Chip.vue'
import ULinkBase from './LinkBase.vue'
import ULink from './Link.vue'
import UInput from './Input.vue'
import UKbd from './Kbd.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<CommandPaletteProps<G, T>>(), {
  labelKey: 'label',
  descriptionKey: 'description',
  input: true,
  autofocus: true,
  back: true,
  preserveGroupOrder: false,
  virtualize: false,
  highlightOnHover: true,
  searchDelay: 0
})
const emits = defineEmits<CommandPaletteEmits<T>>()
const slots = defineSlots<CommandPaletteSlots<T, G>>()

const props = useComponentProps<CommandPaletteProps<G, T>>('commandPalette', _props, theme)

const searchTerm = defineModel<string>('searchTerm', { default: '' })

const { t } = useLocale()
const appConfig = useAppConfig() as CommandPalette['AppConfig']
const overrides = useComponentOverrides(() => appConfig.ui?.commandPalette)

const rootProps = useForwardProps(props, ['as', 'disabled', 'multiple', 'modelValue', 'defaultValue', 'highlightOnHover', 'loop', 'by'], emits)
const virtualizerProps = toRef(() => {
  if (!props.virtualize) return false

  return defu(typeof props.virtualize === 'boolean' ? {} : props.virtualize, {
    estimateSize: getEstimateSize(filteredItems.value, 'md', props.descriptionKey as string, !!slots['item-description'])
  })
})

const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: CommandPaletteItem, group?: CommandPaletteGroup, index: number }>({
  props: {
    item: {
      type: Object,
      required: true
    },
    group: {
      type: Object,
      required: false
    },
    index: {
      type: Number,
      required: false
    }
  }
})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: props.size,
  virtualize: !!props.virtualize
}))

// eslint-disable-next-line vue/no-dupe-keys
const fuse = computed(() => defu({}, props.fuse, {
  fuseOptions: {
    ignoreLocation: true,
    threshold: 0.1,
    keys: [props.labelKey, props.descriptionKey, 'suffix']
  },
  resultLimit: 12,
  matchAllWhenSearchEmpty: true
}) as UseFuseOptions<T>)

const history = ref<(CommandPaletteGroup & { placeholder?: string })[]>([])

// eslint-disable-next-line vue/no-dupe-keys
const placeholder = computed(() => history.value[history.value.length - 1]?.placeholder || props.placeholder || t('commandPalette.placeholder'))

// eslint-disable-next-line vue/no-dupe-keys
const groups = computed(() => history.value?.length ? [history.value[history.value.length - 1] as G] : props.groups)

function isFilterIgnored(group: G) {
  return group.ignoreFilter ?? props.ignoreFilter
}

const items = computed(() => groups.value?.filter((group) => {
  if (!group.id) {
    console.warn(`[@nuxt/ui] CommandPalette group is missing an \`id\` property`)
    return false
  }
  if (isFilterIgnored(group)) {
    return false
  }
  return true
})?.flatMap(group => group.items?.map(item => ({ ...item, group: group.id })) || []) || [])

// Opt-in debounce for the value piped into Fuse. Default `0` short-circuits inside `refDebounced`
// so generic uses (menus, pickers) stay effectively instant, while large consumers (e.g. ContentSearch)
// can opt in to avoid running fuzzy search on every keystroke.
const fuseSearchTerm = refDebounced(searchTerm, () => props.searchDelay!)

const { results: fuseResults } = useFuse<typeof items.value[number]>(fuseSearchTerm, items, fuse)

const throttledFuseResults = refThrottled(fuseResults, 16, true)

function processGroupItems(group: G, items: (T & { matches?: FuseResult<T>['matches'] })[]) {
  let processedItems = items

  if (group?.postFilter && typeof group.postFilter === 'function') {
    processedItems = group.postFilter(fuseSearchTerm.value, processedItems)
  }

  return {
    ...group,
    items: processedItems.slice(0, fuse.value.resultLimit).map((item) => {
      return {
        ...item,
        labelHtml: item.labelHtml ?? highlight<T>(item, fuseSearchTerm.value, props.labelKey!, undefined, fuse.value.fuseOptions?.useTokenSearch),
        suffixHtml: item.suffixHtml ?? highlight<T>(item, fuseSearchTerm.value, 'suffix' as GetItemKeys<T>, [props.labelKey!], fuse.value.fuseOptions?.useTokenSearch),
        descriptionHtml: item.descriptionHtml ?? highlight<T>(item, fuseSearchTerm.value, props.descriptionKey as GetItemKeys<T>, [props.labelKey!, 'suffix' as GetItemKeys<T>], fuse.value.fuseOptions?.useTokenSearch)
      }
    })
  }
}

const filteredGroups = computed(() => {
  const currentGroups = groups.value

  const groupsById = throttledFuseResults.value.reduce((acc, result) => {
    const { item, matches } = result
    if (!item.group) {
      return acc
    }

    acc[item.group] ||= []
    acc[item.group]?.push({ ...item, matches })

    return acc
  }, {} as Record<string, (T & { matches?: FuseResult<T>['matches'] })[]>)

  if (props.preserveGroupOrder) {
    const processedGroups: Array<ReturnType<typeof processGroupItems>> = []

    for (const group of currentGroups || []) {
      if (!group.items?.length) {
        continue
      }

      const items = isFilterIgnored(group) ? group.items : groupsById[group.id]
      if (!items?.length) {
        continue
      }

      const processedGroup = processGroupItems(group, items)

      // Filter out groups that become empty after postFilter
      if (processedGroup.items?.length) {
        processedGroups.push(processedGroup)
      }
    }

    return processedGroups
  }

  const fuseGroups = Object.entries(groupsById).map(([id, items]) => {
    const group = currentGroups?.find(group => group.id === id)
    if (!group) {
      return
    }

    const processedGroup = processGroupItems(group, items)
    // Filter out groups without items after postFilter
    return processedGroup.items?.length ? processedGroup : undefined
  }).filter(group => !!group)

  const result = [...fuseGroups]

  for (const group of currentGroups || []) {
    if (!isFilterIgnored(group) || !group.items?.length) {
      continue
    }

    const processedGroup = processGroupItems(group, group.items)
    if (!processedGroup.items?.length) {
      continue
    }

    const originalIndex = currentGroups!.indexOf(group)
    const precedingIds = new Set<string>()
    for (let i = 0; i < originalIndex; i++) {
      precedingIds.add(currentGroups![i]!.id)
    }

    let insertAfter = -1
    for (let i = 0; i < result.length; i++) {
      if (precedingIds.has(result[i]!.id)) {
        insertAfter = i
      }
    }

    result.splice(insertAfter + 1, 0, processedGroup)
  }

  return result
})

const filteredItems = computed(() => filteredGroups.value.flatMap(group => group.items || []))

const rootRef = useTemplateRef('rootRef')

watch(filteredGroups, () => {
  nextTick(() => {
    // Re-highlight the first item when results change (e.g. after debounced or
    // async data renders). Only scroll it into view when the palette already has
    // focus — otherwise results resolving while the palette is below the fold
    // (e.g. `useLazyFetch`) would scroll the whole page to it.
    const root = rootRef.value
    // `$el` is on the component instance but not part of reka-ui's exposed type.
    const rootEl = (root as unknown as { $el?: HTMLElement } | null)?.$el
    if (rootEl?.contains(document.activeElement)) {
      root?.highlightFirstItem()
    } else {
      root?.highlightSelected(undefined, false)
    }
  })
})

function navigate(item: T) {
  if (!item.children?.length) {
    return
  }

  history.value.push({
    id: `history-${history.value.length}`,
    label: item.label,
    slot: item.slot,
    placeholder: item.placeholder,
    items: item.children,
    // Children come from the item itself so the `ignoreFilter` prop doesn't apply to them
    ignoreFilter: false
  } as any)

  searchTerm.value = ''

  rootRef.value?.highlightFirstItem()
}

function navigateBack() {
  if (!history.value.length) {
    return
  }

  history.value.pop()

  searchTerm.value = ''

  rootRef.value?.highlightFirstItem()
}

function onBackspace() {
  if (!searchTerm.value) {
    navigateBack()
  }
}

function onSelect(e: Event, item: T) {
  if (item.children?.length) {
    e.preventDefault()

    navigate(item)
  } else {
    item.onSelect?.(e)
  }
}
</script>

<!-- eslint-disable vue/no-v-html -->
<template>
  <DefineItemTemplate v-slot="{ item, index, group }">
    <ULink v-slot="{ active, ...slotProps }" v-bind="pickLinkProps(item)" custom>
      <ListboxItem
        :value="props.valueKey ? get(item, props.valueKey as string) : omit(item, ['matches' as any, 'group' as any, 'onSelect', 'labelHtml', 'suffixHtml', 'descriptionHtml', 'children'])"
        :disabled="item.disabled"
        as-child
        @select="onSelect($event, item as T)"
      >
        <ULinkBase v-bind="slotProps" data-slot="command-palette-item" :class="ui.item({ class: [props.ui?.item, item.ui?.item, item.class], active: active || item.active })">
          <slot :name="((item.slot || group?.slot || 'item') as keyof CommandPaletteSlots<T>)" :item="(item as any)" :index="index" :ui="ui">
            <slot :name="((item.slot ? `${item.slot}-leading` : group?.slot ? `${group.slot}-leading` : `item-leading`) as keyof CommandPaletteSlots<T>)" :item="(item as any)" :index="index" :ui="ui">
              <UIcon v-if="item.loading" :name="props.loadingIcon || appConfig.ui.icons.loading" data-slot="command-palette-itemLeadingIcon" :class="ui.itemLeadingIcon({ class: [props.ui?.itemLeadingIcon, item.ui?.itemLeadingIcon], loading: true })" />
              <UIcon v-else-if="item.icon" :name="item.icon" data-slot="command-palette-itemLeadingIcon" :class="ui.itemLeadingIcon({ class: [props.ui?.itemLeadingIcon, item.ui?.itemLeadingIcon], active: active || item.active })" />
              <UAvatar v-else-if="item.avatar" :size="((item.ui?.itemLeadingAvatarSize || props.ui?.itemLeadingAvatarSize || ui.itemLeadingAvatarSize()) as AvatarProps['size'])" v-bind="item.avatar" data-slot="command-palette-itemLeadingAvatar" :class="ui.itemLeadingAvatar({ class: [props.ui?.itemLeadingAvatar, item.ui?.itemLeadingAvatar], active: active || item.active })" />
              <UChip
                v-else-if="item.chip"
                :size="((item.ui?.itemLeadingChipSize || props.ui?.itemLeadingChipSize || ui.itemLeadingChipSize()) as ChipProps['size'])"
                inset
                standalone
                v-bind="item.chip"
                data-slot="command-palette-itemLeadingChip"
                :class="ui.itemLeadingChip({ class: [props.ui?.itemLeadingChip, item.ui?.itemLeadingChip], active: active || item.active })"
              />
            </slot>

            <span v-if="(item.prefix || (item.labelHtml || get(item, props.labelKey as string)) || (item.suffixHtml || item.suffix) || !!slots[(item.slot ? `${item.slot}-label` : group?.slot ? `${group.slot}-label` : `item-label`) as keyof CommandPaletteSlots<T>]) || (get(item, props.descriptionKey as string) || !!slots[(item.slot ? `${item.slot}-description` : group?.slot ? `${group.slot}-description` : `item-description`) as keyof CommandPaletteSlots<T>])" data-slot="command-palette-itemWrapper" :class="ui.itemWrapper({ class: [props.ui?.itemWrapper, item.ui?.itemWrapper] })">
              <span data-slot="command-palette-itemLabel" :class="ui.itemLabel({ class: [props.ui?.itemLabel, item.ui?.itemLabel], active: active || item.active })">
                <slot :name="((item.slot ? `${item.slot}-label` : group?.slot ? `${group.slot}-label` : `item-label`) as keyof CommandPaletteSlots<T>)" :item="(item as any)" :index="index" :ui="ui">
                  <span v-if="item.prefix" data-slot="command-palette-itemLabelPrefix" :class="ui.itemLabelPrefix({ class: [props.ui?.itemLabelPrefix, item.ui?.itemLabelPrefix] })">{{ item.prefix }}</span>

                  <span v-if="item.labelHtml" data-slot="command-palette-itemLabelBase" :class="ui.itemLabelBase({ class: [props.ui?.itemLabelBase, item.ui?.itemLabelBase], active: active || item.active })" v-html="item.labelHtml" />
                  <span v-else data-slot="command-palette-itemLabelBase" :class="ui.itemLabelBase({ class: [props.ui?.itemLabelBase, item.ui?.itemLabelBase], active: active || item.active })">{{ get(item, props.labelKey as string) }}</span>

                  <span v-if="item.suffixHtml" data-slot="command-palette-itemLabelSuffix" :class="ui.itemLabelSuffix({ class: [props.ui?.itemLabelSuffix, item.ui?.itemLabelSuffix], active: active || item.active })" v-html="item.suffixHtml" />
                  <span v-else-if="item.suffix" data-slot="command-palette-itemLabelSuffix" :class="ui.itemLabelSuffix({ class: [props.ui?.itemLabelSuffix, item.ui?.itemLabelSuffix], active: active || item.active })">{{ item.suffix }}</span>
                </slot>
              </span>

              <span v-if="item.descriptionHtml" data-slot="command-palette-itemDescription" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })" v-html="item.descriptionHtml" />
              <span v-else-if="get(item, props.descriptionKey as string) || !!slots[(item.slot ? `${item.slot}-description` : group?.slot ? `${group.slot}-description` : `item-description`) as keyof CommandPaletteSlots<T>]" data-slot="command-palette-itemDescription" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })">
                <slot :name="((item.slot ? `${item.slot}-description` : group?.slot ? `${group.slot}-description` : `item-description`) as keyof CommandPaletteSlots<T>)" :item="(item as any)" :index="index" :ui="ui">
                  {{ get(item, props.descriptionKey as string) }}
                </slot>
              </span>
            </span>

            <span data-slot="command-palette-itemTrailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
              <slot :name="((item.slot ? `${item.slot}-trailing` : group?.slot ? `${group.slot}-trailing` : `item-trailing`) as keyof CommandPaletteSlots<T>)" :item="(item as any)" :index="index" :ui="ui">
                <UIcon
                  v-if="item.children && item.children.length > 0"
                  :name="props.childrenIcon || appConfig.ui.icons.chevronRight"
                  data-slot="command-palette-itemTrailingIcon"
                  :class="ui.itemTrailingIcon({ class: [props.ui?.itemTrailingIcon, item.ui?.itemTrailingIcon] })"
                />

                <span v-else-if="item.kbds?.length" data-slot="command-palette-itemTrailingKbds" :class="ui.itemTrailingKbds({ class: [props.ui?.itemTrailingKbds, item.ui?.itemTrailingKbds] })">
                  <UKbd v-for="(kbd, kbdIndex) in item.kbds" :key="kbdIndex" :size="((item.ui?.itemTrailingKbdsSize || props.ui?.itemTrailingKbdsSize || ui.itemTrailingKbdsSize()) as KbdProps['size'])" v-bind="typeof kbd === 'string' ? { value: kbd } : kbd" />
                </span>

                <UIcon v-else-if="group?.highlightedIcon" :name="group.highlightedIcon" data-slot="command-palette-itemTrailingHighlightedIcon" :class="ui.itemTrailingHighlightedIcon({ class: [props.ui?.itemTrailingHighlightedIcon, item.ui?.itemTrailingHighlightedIcon] })" />
              </slot>

              <ListboxItemIndicator v-if="!item.children?.length" as-child>
                <UIcon :name="props.selectedIcon || appConfig.ui.icons.check" data-slot="command-palette-itemTrailingIcon" :class="ui.itemTrailingIcon({ class: [props.ui?.itemTrailingIcon, item.ui?.itemTrailingIcon] })" />
              </ListboxItemIndicator>
            </span>
          </slot>
        </ULinkBase>
      </ListboxItem>
    </ULink>
  </DefineItemTemplate>

  <ListboxRoot ref="rootRef" data-slot="command-palette" v-bind="{ ...rootProps, ...$attrs }" :selection-behavior="props.selectionBehavior" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <ListboxFilter v-if="props.input" v-model="searchTerm" as-child>
      <UInput
        variant="none"
        :size="props.size"
        :placeholder="placeholder"
        :autofocus="props.autofocus"
        :loading="props.loading"
        :loading-icon="props.loadingIcon"
        :trailing-icon="props.trailingIcon"
        :icon="props.icon === false ? undefined : (props.icon ?? appConfig.ui.icons.search)"
        v-bind="typeof props.input === 'object' ? props.input : {}"
        data-slot="command-palette-input"
        :class="ui.input({ class: props.ui?.input })"
        @keydown.backspace="onBackspace"
      >
        <template v-if="history?.length && (props.back || !!slots.back)" #leading>
          <slot name="back" :ui="ui">
            <UButton
              :size="props.size"
              :icon="props.backIcon || appConfig.ui.icons.arrowLeft"
              color="neutral"
              variant="link"
              :aria-label="t('commandPalette.back')"
              v-bind="(typeof props.back === 'object' ? props.back : {})"
              data-slot="command-palette-back"
              :class="ui.back({ class: props.ui?.back })"
              @click="navigateBack"
            />
          </slot>
        </template>

        <template v-if="props.close || !!slots.close" #trailing>
          <slot name="close" :ui="ui">
            <UButton
              v-if="props.close"
              :size="props.size"
              :icon="props.closeIcon || appConfig.ui.icons.close"
              color="neutral"
              variant="ghost"
              :aria-label="t('commandPalette.close')"
              v-bind="(typeof props.close === 'object' ? props.close : {})"
              data-slot="command-palette-close"
              :class="ui.close({ class: props.ui?.close })"
              @click="emits('update:open', false)"
            />
          </slot>
        </template>
      </UInput>
    </ListboxFilter>

    <ListboxContent v-if="filteredGroups.length" data-slot="content" :aria-label="t('commandPalette.results')" :class="ui.content({ class: props.ui?.content })">
      <div role="presentation" data-slot="viewport" :class="ui.viewport({ class: props.ui?.viewport })">
        <ListboxVirtualizer
          v-if="!!props.virtualize"
          v-slot="{ option: item, virtualItem }"
          :options="(filteredItems as any[])"
          :text-content="item => get(item, props.labelKey as string)"
          v-bind="virtualizerProps"
        >
          <ReuseItemTemplate :item="item" :index="virtualItem.index" />
        </ListboxVirtualizer>

        <template v-else>
          <ListboxGroup v-for="group in filteredGroups" :key="`group-${group.id}`" data-slot="command-palette-group" :class="ui.group({ class: props.ui?.group })">
            <ListboxGroupLabel v-if="get(group, props.labelKey as string) || !!slots[(group.slot ? `${group.slot}-group-label` : 'group-label') as keyof CommandPaletteSlots<T, G>]" data-slot="command-palette-label" :class="ui.label({ class: props.ui?.label })">
              <slot :name="((group.slot ? `${group.slot}-group-label` : 'group-label') as keyof GroupSlots<T, G>)" :group="group" :label="get(group, props.labelKey as string)" :ui="ui">
                {{ get(group, props.labelKey as string) }}
              </slot>
            </ListboxGroupLabel>

            <ReuseItemTemplate
              v-for="(item, index) in group.items"
              :key="`group-${group.id}-${index}`"
              :item="item"
              :index="index"
              :group="(group as CommandPaletteGroup)"
            />
          </ListboxGroup>
        </template>
      </div>
    </ListboxContent>

    <div v-else data-slot="content" :class="ui.content({ class: props.ui?.content })">
      <div data-slot="empty" :class="ui.empty({ class: props.ui?.empty })">
        <slot name="empty" :search-term="searchTerm">
          {{ searchTerm ? t('commandPalette.noMatch', { searchTerm }) : t('commandPalette.noData') }}
        </slot>
      </div>
    </div>

    <div v-if="!!slots.footer" data-slot="command-palette-footer" :class="ui.footer({ class: props.ui?.footer })">
      <slot name="footer" :ui="ui" />
    </div>
  </ListboxRoot>
</template>
