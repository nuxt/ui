<script setup lang="ts">
import type { GaugeLabelDetails } from '@nuxt/ui'

function getValueLabel(value: number | null, { max, formatted }: GaugeLabelDetails<number | null>) {
  return `${value} of ${max} files, ${formatted}`
}
</script>

<template>
  <UProgress
    :value="3"
    :max="12"
    label="Import"
    status
    :get-value-label="getValueLabel"
    class="w-80"
  >
    <template #value>
      3 / 12
    </template>
  </UProgress>
</template>
