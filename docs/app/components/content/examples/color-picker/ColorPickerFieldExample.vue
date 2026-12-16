<script setup lang="ts">
const brand = ref('#0ea5e9')
</script>

<template>
  <UField label="Brand color" :help="brand">
    <UColorPicker v-model="brand" />
  </UField>
</template>
