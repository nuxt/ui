<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const items = [
  {
    value: 'app',
    label: 'app/',
    slot: 'app' as const,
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
] satisfies TreeItem[]
</script>

<template>
  <UTree :items="items" :default-expanded="['app', 'app/components']" aria-label="Files">
    <template #app-label="{ item, expanded }">
      <span class="italic font-bold">{{ item.label }}</span>
      <UBadge
        v-if="!expanded"
        label="4 files"
        color="neutral"
        variant="soft"
        size="sm"
        class="ms-2"
      />
    </template>
  </UTree>
</template>
