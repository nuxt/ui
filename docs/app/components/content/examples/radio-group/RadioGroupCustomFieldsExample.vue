<script setup lang="ts">
import type { RadioGroupItem } from '@nuxt/ui'

const items = [
  { label: 'Monthly', value: 'monthly', price: '$10' },
  { label: 'Yearly', value: 'yearly', price: '$100', savings: 'Save 17%' }
] satisfies RadioGroupItem<{ price: string, savings?: string }>[]
</script>

<template>
  <URadioGroup :items="items" variant="card" orientation="horizontal" legend="Billing" default-value="yearly">
    <template #label="{ item }">
      {{ item.label }} <span class="text-muted font-normal">{{ item.price }}</span>
    </template>
    <template #description="{ item, modelValue }">
      <span :class="modelValue === item.value ? 'text-primary' : undefined">{{ item.savings ?? 'Cancel anytime' }}</span>
    </template>
  </URadioGroup>
</template>
