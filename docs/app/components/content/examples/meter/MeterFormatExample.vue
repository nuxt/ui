<script setup lang="ts">
import type { MeterProps } from '@nuxt/ui'

const meters: MeterProps[] = [
  { label: 'Storage', value: 120, max: 250, format: { style: 'unit', unit: 'gigabyte' } },
  { label: 'Budget', value: 1840, max: 2500, format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } },
  { label: 'Seats', value: 18, max: 25, format: (seats: number) => `${seats} of 25 seats` },
  { label: 'Auslastung', value: 40, locale: 'de-DE' }
]
</script>

<template>
  <div class="flex flex-col gap-4 w-80">
    <UMeter v-for="meter in meters" :key="meter.label" v-bind="meter" status />
  </div>
</template>
