<script setup lang="ts">
const color = ref('oklch(0.62 0.19 259)')
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <UColorPicker v-model="color" space="oklch" aria-label="Accent" />

    <p class="text-sm text-muted">
      {{ color }}
    </p>
  </div>
</template>
