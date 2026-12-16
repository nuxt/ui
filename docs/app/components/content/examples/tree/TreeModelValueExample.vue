<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const items: TreeItem[] = [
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
]

const value = ref<string | null>('app/components/Card.vue')
</script>

<template>
  <UTree v-model="value" :items="items" :default-expanded="['app', 'app/components']" aria-label="Files" />
</template>
