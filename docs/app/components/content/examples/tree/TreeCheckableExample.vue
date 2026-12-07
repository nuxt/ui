<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const items: TreeItem[] = [
  {
    value: 'frontend',
    label: 'Frontend',
    children: [
      { value: 'vue', label: 'Vue', icon: 'i-logos-vue' },
      { value: 'react', label: 'React', icon: 'i-logos-react' },
      { value: 'svelte', label: 'Svelte', icon: 'i-logos-svelte-icon' }
    ]
  },
  {
    value: 'backend',
    label: 'Backend',
    children: [
      { value: 'node', label: 'Node', icon: 'i-logos-nodejs-icon' },
      {
        value: 'databases',
        label: 'Databases',
        children: [
          { value: 'postgres', label: 'Postgres', icon: 'i-logos-postgresql' },
          { value: 'sqlite', label: 'SQLite', icon: 'i-logos-sqlite' }
        ]
      }
    ]
  }
]

const checked = ref(['vue', 'postgres'])
</script>

<template>
  <div class="flex flex-col gap-4">
    <UTree
      v-model:checked="checked"
      :items="items"
      :default-expanded="['frontend', 'backend', 'databases']"
      checkable
      mode="none"
      aria-label="Stack"
    />

    <p class="text-sm text-muted">
      Checked: {{ checked.join(', ') || 'nothing' }}
    </p>
  </div>
</template>
