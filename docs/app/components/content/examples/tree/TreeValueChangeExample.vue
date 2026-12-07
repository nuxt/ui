<script setup lang="ts">
import type { TreeItem, TreeEmits } from '@nuxt/ui'

const items: TreeItem[] = [
  {
    value: 'app',
    label: 'app/',
    children: [
      { value: 'app/app.vue', label: 'app.vue', icon: 'i-vscode-icons-file-type-vue' },
      { value: 'app/error.vue', label: 'error.vue', icon: 'i-vscode-icons-file-type-vue' }
    ]
  },
  { value: '.env', label: '.env', icon: 'i-vscode-icons-file-type-dotenv' },
  { value: 'nuxt.config.ts', label: 'nuxt.config.ts', icon: 'i-vscode-icons-file-type-nuxt' }
]

const value = ref<string | null>('nuxt.config.ts')
const toast = useToast()

type ValueChange = TreeEmits['valueChange']

function onValueChange(value: ValueChange[0], details: ValueChange[1]) {
  if (value === '.env') {
    details.cancel()

    toast.add({ title: '.env is private', description: `The change came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <UTree v-model="value" :items="items" :default-expanded="['app']" aria-label="Files" @value-change="onValueChange" />
</template>
