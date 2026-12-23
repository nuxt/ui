<script setup lang="ts">
const density = ref('comfortable')
</script>

<template>
  <UField label="Density" help="Applies to every table">
    <USegmentedControl v-model="density" :items="[{ label: 'Compact', value: 'compact' }, { label: 'Comfortable', value: 'comfortable' }]" />
  </UField>
</template>
