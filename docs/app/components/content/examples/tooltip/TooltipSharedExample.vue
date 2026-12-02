<script setup lang="ts">
import { createTooltipController, TooltipTrigger } from '@ui-sdk/vue/tooltip'

const formats = [
  { icon: 'i-lucide-bold', label: 'Bold' },
  { icon: 'i-lucide-italic', label: 'Italic' },
  { icon: 'i-lucide-underline', label: 'Underline' }
]

const tooltip = createTooltipController<string>()
</script>

<template>
  <div class="flex items-center gap-1" role="group" aria-label="Formatting">
    <TooltipTrigger
      v-for="format in formats"
      :key="format.label"
      :controller="tooltip"
      :payload="format.label"
    >
      <template #render="{ props }">
        <UButton :icon="format.icon" :aria-label="format.label" color="neutral" variant="ghost" v-bind="props" />
      </template>
    </TooltipTrigger>

    <UTooltip :controller="tooltip">
      <template #content="{ payload }">
        {{ payload }}
      </template>
    </UTooltip>
  </div>
</template>
