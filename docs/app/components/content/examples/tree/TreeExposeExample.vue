<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const items: TreeItem[] = [
  {
    value: 'account',
    label: 'Account',
    icon: 'i-lucide-user',
    children: [
      { value: 'profile', label: 'Profile' },
      {
        value: 'security',
        label: 'Security',
        children: [
          { value: 'password', label: 'Password' },
          { value: 'two-factor', label: 'Two-factor authentication' }
        ]
      }
    ]
  },
  {
    value: 'workspace',
    label: 'Workspace',
    icon: 'i-lucide-building',
    children: [
      { value: 'members', label: 'Members' },
      { value: 'billing', label: 'Billing' }
    ]
  }
]

const tree = useTemplateRef('tree')

function findTwoFactor() {
  tree.value?.controller.setValue('two-factor')
  tree.value?.controller.reveal('two-factor')
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-2">
      <UButton label="Find two-factor" color="neutral" variant="outline" @click="findTwoFactor" />
      <UButton label="Expand all" color="neutral" variant="outline" @click="tree?.controller.expandAll()" />
      <UButton label="Collapse all" color="neutral" variant="outline" @click="tree?.controller.collapseAll()" />
    </div>

    <UTree ref="tree" :items="items" aria-label="Settings" />
  </div>
</template>
