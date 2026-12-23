<script setup lang="ts">
import type { CheckboxGroupItem } from '@nuxt/ui'

const items = [
  { label: 'Backups', value: 'backups', price: '$5', description: 'Daily, kept for 30 days.' },
  { label: 'Analytics', value: 'analytics', price: '$9', description: 'Traffic and Web Vitals.' }
] satisfies CheckboxGroupItem<{ price: string }>[]
</script>

<template>
  <UCheckboxGroup :items="items" variant="card" legend="Add-ons" :default-value="['backups']">
    <template #label="{ item }">
      {{ item.label }} <span class="text-muted font-normal">{{ item.price }} / month</span>
    </template>
  </UCheckboxGroup>
</template>
