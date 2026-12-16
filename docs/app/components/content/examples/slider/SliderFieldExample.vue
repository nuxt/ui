<script setup lang="ts">
const volume = ref(40)
</script>

<template>
  <UField label="Volume" help="Applies to every speaker">
    <USlider v-model="volume" />
  </UField>
</template>
