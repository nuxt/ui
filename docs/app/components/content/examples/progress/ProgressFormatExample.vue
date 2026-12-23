<script setup lang="ts">
import type { ProgressProps } from '@nuxt/ui'

const bars: ProgressProps[] = [
  { label: 'Download', value: 12, max: 64, format: { style: 'unit', unit: 'gigabyte' } },
  { label: 'Fundraiser', value: 3200, max: 5000, format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } },
  { label: 'Import', value: 3, max: 12, format: (files: number) => `${files} of 12 files` },
  { label: 'Fortschritt', value: 40, locale: 'de-DE' }
]
</script>

<template>
  <div class="flex flex-col gap-4 w-80">
    <UProgress v-for="bar in bars" :key="bar.label" v-bind="bar" status />
  </div>
</template>
