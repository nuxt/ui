<script setup lang="ts">
import type { ToggleGroupItem } from '@nuxt/ui'

const items: ToggleGroupItem[] = [{ label: 'Day', value: 'day' }, { label: 'Week', value: 'week' }, { label: 'Month', value: 'month' }]

const group = useTemplateRef('group')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Week" color="neutral" variant="outline" @click="group?.controller.setValue(['week'])" />
      <UButton label="Clear" color="neutral" variant="outline" @click="group?.controller.setValue([])" />
    </div>

    <UToggleGroup ref="group" :items="items" variant="outline" active-variant="subtle" attached />
  </div>
</template>
