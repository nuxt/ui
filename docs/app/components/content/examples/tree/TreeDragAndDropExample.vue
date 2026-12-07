<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'
import { useSortable } from '@vueuse/integrations/useSortable'

const items = shallowRef<TreeItem[]>([
  {
    value: 'app',
    label: 'app/',
    children: [
      {
        value: 'app/composables',
        label: 'composables/',
        children: [
          { value: 'app/composables/useAuth.ts', label: 'useAuth.ts', icon: 'i-vscode-icons-file-type-typescript' },
          { value: 'app/composables/useUser.ts', label: 'useUser.ts', icon: 'i-vscode-icons-file-type-typescript' }
        ]
      },
      {
        value: 'app/components',
        label: 'components/',
        children: [
          { value: 'app/components/Card.vue', label: 'Card.vue', icon: 'i-vscode-icons-file-type-vue' },
          { value: 'app/components/Button.vue', label: 'Button.vue', icon: 'i-vscode-icons-file-type-vue' }
        ]
      }
    ]
  },
  { value: 'app.vue', label: 'app.vue', icon: 'i-vscode-icons-file-type-vue' },
  { value: 'nuxt.config.ts', label: 'nuxt.config.ts', icon: 'i-vscode-icons-file-type-nuxt' }
])

const expanded = ref(['app', 'app/components'])

// The rows as they show, each with the list it belongs to and its place in it
function flatten(list: TreeItem[]): { item: TreeItem, parent: TreeItem[], index: number }[] {
  return list.flatMap((item, index) => [
    { item, parent: list, index },
    ...(item.children?.length && expanded.value.includes(item.value) ? flatten(item.children) : [])
  ])
}

function moveItem(oldIndex: number, newIndex: number) {
  if (oldIndex === newIndex) return

  const flat = flatten(items.value)
  const source = flat[oldIndex]
  const target = flat[newIndex]

  if (!source || !target) return

  const [moved] = source.parent.splice(source.index, 1)
  if (!moved) return

  const updatedTarget = flatten(items.value).find(({ item }) => item === target.item)
  if (!updatedTarget) return

  const insertIndex = oldIndex < newIndex ? updatedTarget.index + 1 : updatedTarget.index
  updatedTarget.parent.splice(insertIndex, 0, moved)
  triggerRef(items)
}

const container = useTemplateRef('container')

useSortable(() => container.value?.querySelector<HTMLElement>('[data-slot="tree"]') ?? null, items, {
  animation: 150,
  ghostClass: 'opacity-50',
  onUpdate: (e: any) => moveItem(e.oldIndex, e.newIndex)
})
</script>

<template>
  <div ref="container">
    <UTree v-model:expanded="expanded" :nested="false" :items="items" aria-label="Files" />
  </div>
</template>
