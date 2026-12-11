<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/code-tree'
import type { ComponentConfig } from '../../types/tv'

type ProseCodeTree = ComponentConfig<typeof theme, AppConfig, 'codeTree', 'ui.prose'>

type TreeItem = {
  label: string
  icon?: string
  component: any
}

export interface ProseCodeTreeProps {
  items?: TreeItem[]
  /**
   * The selected path.
   * @example 'package.json'
   */
  modelValue?: string | null
  /**
   * The default path to select.
   * @example 'package.json'
   */
  defaultValue?: string
  /**
   * Expand all directories by default.
   * @defaultValue false
   */
  expandAll?: boolean
  class?: any
  ui?: ProseCodeTree['slots']
}

export interface ProseCodeTreeEmits {
  'update:modelValue': [value: string | null]
}

export interface ProseCodeTreeSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed, watch, onBeforeUpdate, onMounted, ref } from 'vue'
import { Tree, TreeItem as TreeItemPart, TreeItemLabel, TreeItemIndicator, TreeGroup, treeFromPaths } from '@ui-sdk/vue/tree'
import type { TreeItemData, TreeItemState, TreeAnnouncement } from '@ui-sdk/vue/tree'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../../composables/useComponentProps'
import { useLocale } from '../../composables/useLocale'
import { isAppComponent, omit } from '../../utils'
import { tv } from '../../utils/tv'
import UCodeIcon from './CodeIcon.vue'
import UIcon from '../Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseCodeTreeProps>()
const emits = defineEmits<ProseCodeTreeEmits>()
const slots = defineSlots<ProseCodeTreeSlots>()

const props = useComponentProps('prose.codeTree', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as ProseCodeTree['AppConfig']
const overrides = useComponentOverrides((ui: ProseCodeTree['AppConfig']['ui']) => ui.prose?.codeTree)

const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: TreeItemData }>()

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

const rerenderCount = ref(1)

const flatItems = computed<TreeItem[]>(() => {
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  rerenderCount.value
  return props.items?.filter(item => isAppComponent(item.component)) || slots.default?.()?.flatMap(transformSlot).filter(Boolean) || []
})

// The files as a tree, folders first, each level in alphabetical order
// eslint-disable-next-line vue/no-dupe-keys
const items = computed(() => sortTree(treeFromPaths(flatItems.value.map(item => item.label))))

function sortTree(items: TreeItemData[]): TreeItemData[] {
  return items
    .map(item => item.children ? { ...item, children: sortTree(item.children) } : item)
    .sort((a, b) => Number(!!b.children) - Number(!!a.children) || a.label.localeCompare(b.label))
}

function transformSlot(slot: any, index: number): TreeItem {
  if (typeof slot.type === 'symbol') {
    return slot.children?.map(transformSlot)
  }

  return {
    label: slot.props?.filename || slot.props?.label || `${index}`,
    icon: slot.props?.icon,
    component: slot
  }
}

// The folders that hold a path
function ancestors(path?: string | null) {
  const parts = path?.split('/') ?? []
  return parts.slice(0, -1).map((_, index) => parts.slice(0, index + 1).join('/'))
}

function folders(items: TreeItemData[]): string[] {
  return items.flatMap(item => item.children ? [item.value, ...folders(item.children)] : [])
}

const selected = ref<string | null>(props.modelValue ?? props.defaultValue ?? null)

// The expanded folders: every folder with `expandAll`, the folders of the selected file otherwise, until the tree changes them.
// Read while rendering, not in setup, which would invoke the slot outside of the render function
const expandedOverride = ref<string[] | null>(props.expandAll ? null : ancestors(selected.value))
const expanded = computed(() => expandedOverride.value ?? folders(items.value))

function onValue(value: string | null) {
  selected.value = value
  emits('update:modelValue', value)
}

// A path set from outside opens its folders, keeping the folders already open
watch(() => props.modelValue, (value) => {
  if (value === undefined || value === selected.value) {
    return
  }

  selected.value = value
  expandedOverride.value = [...new Set([...expanded.value, ...ancestors(value)])]
})

watch(() => props.expandAll, (value) => {
  expandedOverride.value = value ? null : ancestors(selected.value)
})

// Re-expand all when the files change with `expandAll`.
// Registered post-mount: `watch` evaluates its source eagerly, which would invoke the slot from setup.
// By then `flatItems` is still cached from the first render, so the slot is not invoked from the hook either.
onMounted(() => {
  watch(flatItems, (newItems, oldItems) => {
    if (!props.expandAll) return

    // Compare labels to detect actual changes (not just re-renders from rerenderCount)
    const newLabels = newItems.map(i => i.label).join('\n')
    const oldLabels = oldItems?.map(i => i.label).join('\n') ?? ''

    if (newLabels !== oldLabels) {
      expandedOverride.value = null
    }
  })
})

// A folder selected keeps the last file on screen
let lastFile: TreeItem | undefined
const currentFile = computed(() => {
  const item = flatItems.value.find(item => selected.value === item.label)
  if (item?.component) {
    lastFile = item
  }
  return lastFile
})

// What screen readers hear when a folder expands or collapses, from the locale
function announce(change: TreeAnnouncement) {
  return t(`tree.${change.type === 'load-failed' ? 'loadFailed' : change.type}`, { label: change.label })
}

onBeforeUpdate(() => rerenderCount.value++)
</script>

<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineItemTemplate v-slot="{ item }">
    <TreeItemPart :value="item.value" :class="ui.item({ class: props.ui?.item })">
      <TreeItemLabel v-slot="{ state }: { state: TreeItemState }" :class="ui.label({ class: props.ui?.label })">
        <UIcon
          v-if="item.children"
          :name="state.expanded ? appConfig.ui.icons.folderOpen : appConfig.ui.icons.folder"
          :class="ui.itemIcon({ class: props.ui?.itemIcon })"
        />
        <UCodeIcon
          v-else
          :filename="item.label"
          :class="ui.itemIcon({ class: props.ui?.itemIcon })"
        />

        <span :class="ui.itemText({ class: props.ui?.itemText })">
          {{ item.label }}
        </span>

        <span v-if="item.children" :class="ui.itemTrailing({ class: props.ui?.itemTrailing })">
          <TreeItemIndicator :class="ui.indicator({ class: props.ui?.indicator })">
            <UIcon :name="appConfig.ui.icons.chevronDown" />
          </TreeItemIndicator>
        </span>
      </TreeItemLabel>

      <TreeGroup v-if="item.children" :class="ui.group({ class: props.ui?.group })">
        <ReuseItemTemplate v-for="child in item.children" :key="child.value" :item="child" />
      </TreeGroup>
    </TreeItemPart>
  </DefineItemTemplate>

  <div v-bind="omit($attrs, ['aria-label', 'aria-labelledby'])" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <Tree
      :items="items"
      :value="selected"
      :expanded="expanded"
      :announcement="announce"
      :aria-label="($attrs['aria-label'] as string)"
      :aria-labelledby="($attrs['aria-labelledby'] as string)"
      :class="ui.tree({ class: props.ui?.tree })"
      @update:model-value="onValue($event as string | null)"
      @update:expanded="expandedOverride = $event"
    >
      <ReuseItemTemplate v-for="item in items" :key="item.value" :item="item" />
    </Tree>

    <div :class="ui.content({ class: props.ui?.content })">
      <component :is="currentFile?.component" />
    </div>
  </div>
</template>
