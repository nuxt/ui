<script setup lang="ts">
function getValueLabel(value: number, { max, formatted }: { max: number, formatted: string }) {
  return `${value} of ${max} requests, ${formatted}`
}
</script>

<template>
  <UMeter :value="750" :max="1000" label="API requests" :get-value-label="getValueLabel" class="w-80">
    <template #value>
      750 / 1,000
    </template>
  </UMeter>
</template>
