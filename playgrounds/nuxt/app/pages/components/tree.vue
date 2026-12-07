<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'
import theme from '#build/ui/tree'

const colors = Object.keys(theme.variants.color)
const sizes = Object.keys(theme.variants.size)
const modes = ['single', 'multiple', 'none'] as const

const attrs = reactive({
  color: [theme.defaultVariants.color],
  size: [theme.defaultVariants.size]
})

const mode = ref<typeof modes[number]>('single')
const nested = ref(true)
const virtualize = ref(false)
const checkable = ref(false)

const items = [
  {
    value: 'app',
    label: 'app',
    slot: 'app' as const,
    children: [{
      value: 'app/composables',
      label: 'composables',
      children: [
        { value: 'app/composables/useAuth.ts', label: 'useAuth.ts', icon: 'i-vscode-icons-file-type-typescript' },
        { value: 'app/composables/useUser.ts', label: 'useUser.ts', icon: 'i-vscode-icons-file-type-typescript', disabled: true }
      ]
    }, {
      value: 'app/components',
      label: 'components',
      children: [{
        value: 'app/components/Home',
        label: 'Home',
        children: [
          { value: 'app/components/Home/Card.vue', label: 'Card.vue', icon: 'i-vscode-icons-file-type-vue' },
          { value: 'app/components/Home/Button.vue', label: 'Button.vue', icon: 'i-vscode-icons-file-type-vue' }
        ]
      }]
    }]
  },
  { value: 'docs', label: 'Docs', icon: 'i-lucide-book', to: '/components/tabs' },
  { value: 'app.vue', label: 'app.vue', icon: 'i-vscode-icons-file-type-vue' },
  { value: 'nuxt.config.ts', label: 'nuxt.config.ts', icon: 'i-vscode-icons-file-type-nuxt' }
] satisfies TreeItem[]

const largeItems = Array.from({ length: 1000 }, (_, i) => ({
  value: `item-${i + 1}`,
  label: `Item ${i + 1}`,
  icon: 'i-lucide-file',
  children: [
    { value: `item-${i + 1}/1`, label: `Child ${i + 1}-1`, icon: 'i-lucide-file-text' },
    { value: `item-${i + 1}/2`, label: `Child ${i + 1}-2`, icon: 'i-lucide-file-text' }
  ]
})) satisfies TreeItem[]

const value = ref<string | null>('app.vue')
const values = ref<string[]>(['app.vue'])
const expanded = ref(['app', 'app/composables'])
const checked = ref<string[]>([])
</script>

<template>
  <Navbar>
    <USelect v-model="mode" :items="[...modes]" placeholder="Mode" />
    <USwitch v-model="nested" label="Nested" />
    <USwitch v-model="virtualize" label="Virtualize" />
    <USwitch v-model="checkable" label="Checkable" />
    <USelect v-model="attrs.color" :items="colors" placeholder="Color" multiple />
    <USelect v-model="attrs.size" :items="sizes" placeholder="Size" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs" container-class="w-60">
    <UTree
      v-if="virtualize"
      virtualize
      :items="largeItems"
      :checkable="checkable"
      aria-label="Large tree"
      v-bind="props"
      class="w-full h-80"
    />
    <UTree
      v-else-if="mode === 'multiple'"
      v-model="values"
      v-model:expanded="expanded"
      v-model:checked="checked"
      mode="multiple"
      :items="items"
      :nested="nested"
      :checkable="checkable"
      aria-label="Files"
      v-bind="props"
      class="w-full"
    />
    <UTree
      v-else
      v-model="value"
      v-model:expanded="expanded"
      v-model:checked="checked"
      :mode="mode"
      :items="items"
      :nested="nested"
      :checkable="checkable"
      aria-label="Files"
      v-bind="props"
      class="w-full"
    />
  </Matrix>

  <!-- Typescript tests -->
  <template v-if="false">
    <UTree :model-value="values" :items="items" mode="multiple" />
    <UTree :default-value="values" :items="items" mode="multiple" />
    <UTree :items="items" mode="multiple" @update:model-value="(payload: string[]) => payload" />
    <UTree :model-value="value" :items="items" />
    <UTree :default-value="value" :items="items" />
    <UTree :items="items" @update:model-value="(payload: string | null) => payload" />
    <UTree :items="items" @update:expanded="(payload: string[]) => payload" />
    <UTree :items="items">
      <template #app-label="{ item, level }">
        {{ item.label?.toUpperCase() }} {{ level.toFixed() }}
      </template>
    </UTree>
  </template>
</template>
