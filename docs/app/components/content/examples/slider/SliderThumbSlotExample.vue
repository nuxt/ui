<script setup lang="ts">
const value = ref(50)
</script>

<template>
  <USlider v-model="value" aria-label="Volume" class="mt-8">
    <template #thumb="{ thumbValue }">
      <span class="absolute bottom-full inset-s-1/2 mb-2 -translate-x-1/2 rtl:translate-x-1/2 rounded-sm bg-overlay px-1.5 py-0.5 text-xs text-strong tabular-nums shadow-sm ring ring-default">
        {{ thumbValue }}
      </span>
    </template>
  </USlider>
</template>
