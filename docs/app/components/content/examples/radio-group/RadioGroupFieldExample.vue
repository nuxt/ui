<script setup lang="ts">
import type { RadioGroupItem } from '@nuxt/ui'

const items: RadioGroupItem[] = [
  { label: 'Standard', value: 'standard', description: '4 to 6 business days.' },
  { label: 'Express', value: 'express', description: '1 to 2 business days.' }
]
</script>

<template>
  <UField label="Shipping speed" description="Express ships the same day before noon.">
    <URadioGroup default-value="standard" :items="items" />
  </UField>
</template>
