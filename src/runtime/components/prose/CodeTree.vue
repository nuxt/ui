<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/code-tree'
import type { ComponentConfig } from '../../types/tv'

type ProseCodeTree = ComponentConfig<typeof theme, AppConfig, 'codeTree', 'ui.prose'>

type TreeNode = {
  label: string
  path: string
  children?: TreeNode[]
}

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
  modelValue?: string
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
  'update:modelValue': [value: string | undefined]
}

export interface ProseCodeTreeSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed, watch, onBeforeUpdate, onMounted, ref } from 'vue'
import { TreeRoot, TreeItem } from 'reka-ui'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../../composables/useComponentProps'
import { isAppComponent } from '../../utils'
import { tv } from '../../utils/tv'
import UCodeIcon from './CodeIcon.vue'
import UIcon from '../Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseCodeTreeProps>()
const emits = defineEmits<ProseCodeTreeEmits>()
const slots = defineSlots<ProseCodeTreeSlots>()

const props = useComponentProps('prose.codeTree', _props, theme)

const appConfig = useThemeConfig() as ProseCodeTree['AppConfig']
const overrides = useComponentOverrides((ui: ProseCodeTree['AppConfig']['ui']) => ui.prose?.codeTree)

const [DefineTreeTemplate, ReuseTreeTemplate] = createReusableTemplate<{ items: TreeNode[], level: number }>()

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

const initialPath = props.modelValue ?? props.defaultValue
const model = ref(initialPath ? { path: initialPath } : undefined)

watch(model, (value) => {
  if (value?.path !== props.modelValue) {
    emits('update:modelValue', value?.path)
  }
})
watch(() => props.modelValue, (value) => {
  if (value === model.value?.path) return

  model.value = value ? { path: value } : undefined
  // Expand the tree to show the selected item, keeping paths already expanded
  const next = [...expanded.value]
  for (const path of getExpandedPaths(value)) {
    if (!next.includes(path)) {
      next.push(path)
    }
  }
  expanded.value = next
})
const rerenderCount = ref(1)

const flatItems = computed<TreeItem[]>(() => {
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  rerenderCount.value
  return props.items?.filter(item => isAppComponent(item.component)) || slots.default?.()?.flatMap(transformSlot).filter(Boolean) || []
})

// eslint-disable-next-line vue/no-dupe-keys
const items = computed(() => buildTree(flatItems.value))

function buildTree(items: { label: string }[]): TreeNode[] {
  const map = new Map<string, TreeNode>()
  const root: TreeNode[] = []

  items.forEach((item) => {
    const parts = item.label.split('/')
    let path = ''

    parts.forEach((part, i) => {
      path = path ? `${path}/${part}` : part

      if (!map.has(path)) {
        const node = { label: part, path, ...(i < parts.length - 1 && { children: [] }) }
        map.set(path, node)

        if (i === 0) {
          root.push(node)
        } else {
          map.get(parts.slice(0, i).join('/'))?.children?.push(node)
        }
      }
    })
  })

  const sort = (nodes: TreeNode[]): TreeNode[] =>
    nodes.sort((a, b) =>
      !!a.children === !!b.children ? a.label.localeCompare(b.label) : b.children ? 1 : -1
    ).map(n => ({ ...n, children: n.children && sort(n.children) }))

  return sort(root)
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

function getExpandedPaths(path?: string) {
  if (props.expandAll) {
    const allPaths = new Set<string>()
    flatItems.value.forEach((item) => {
      const parts = item.label.split('/')
      for (let i = 1; i < parts.length; i++) {
        allPaths.add(parts.slice(0, i).join('/'))
      }
    })
    return Array.from(allPaths)
  }

  if (!path) {
    return []
  }

  const parts = path.split('/')
  return parts.slice(0, -1).map((_, index) => parts.slice(0, index + 1).join('/'))
}

const expandedOverride = ref<string[] | null>(props.expandAll ? null : getExpandedPaths(model.value?.path))
const expanded = computed<string[]>({
  get: () => expandedOverride.value ?? getExpandedPaths(),
  set: (value) => { expandedOverride.value = value }
})

watch(() => props.expandAll, (value) => {
  expandedOverride.value = value ? null : getExpandedPaths(model.value?.path)
})

// Re-expand all when flatItems actually change and expandAll is true.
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

let lastFile: TreeItem | undefined
const currentFile = computed(() => {
  const item = flatItems.value.find(item => model.value?.path === item.label)
  if (item?.component) {
    lastFile = item
  }
  return lastFile
})

onBeforeUpdate(() => rerenderCount.value++)
</script>

<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineTreeTemplate v-slot="{ items, level }">
    <li
      v-for="(item, index) in items"
      :key="`${level}-${index}`"
      role="presentation"
      :class="level > 1 ? ui.itemWithChildren({ class: props.ui?.itemWithChildren }) : ui.item({ class: props.ui?.item })"
    >
      <TreeItem
        v-slot="{ isExpanded, isSelected }"
        :level="level"
        :value="item"
        as-child
      >
        <button
          type="button"
          :class="ui.link({ class: props.ui?.link, active: isSelected })"
        >
          <UIcon
            v-if="item.children?.length"
            :name="isExpanded ? appConfig.ui.icons.folderOpen : appConfig.ui.icons.folder"
            :class="ui.linkLeadingIcon({ class: props.ui?.linkLeadingIcon })"
          />
          <UCodeIcon
            v-else
            :filename="item.label"
            :class="ui.linkLeadingIcon({ class: props.ui?.linkLeadingIcon })"
          />

          <span :class="ui.linkLabel({ class: props.ui?.linkLabel })">
            {{ item.label }}
          </span>

          <span v-if="item.children?.length" :class="ui.linkTrailing({ class: props.ui?.linkTrailing })">
            <UIcon
              :name="appConfig.ui.icons.chevronDown"
              :class="ui.linkTrailingIcon({ class: props.ui?.linkTrailingIcon })"
            />
          </span>
        </button>

        <ul
          v-if="item.children?.length && isExpanded"
          role="group"
          :class="ui.listWithChildren({ class: props.ui?.listWithChildren })"
        >
          <ReuseTreeTemplate :items="item.children" :level="level + 1" />
        </ul>
      </TreeItem>
    </li>
  </DefineTreeTemplate>

  <div v-bind="$attrs" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <TreeRoot
      v-model="model"
      v-model:expanded="expanded"
      :class="ui.list({ class: props.ui?.list })"
      :items="items"
      :get-key="(item) => item.path"
    >
      <ReuseTreeTemplate :items="items" :level="1" />
    </TreeRoot>

    <div :class="ui.content({ class: props.ui?.content })">
      <component :is="currentFile?.component" />
    </div>
  </div>
</template>
