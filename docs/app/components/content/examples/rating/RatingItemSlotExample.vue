<script setup lang="ts">
const faces = ['i-lucide-angry', 'i-lucide-frown', 'i-lucide-meh', 'i-lucide-smile', 'i-lucide-laugh']
</script>

<template>
  <URating :default-value="4" aria-label="Mood">
    <template #item="{ index, filled }">
      <UIcon :name="faces[index - 1]!" :class="filled ? 'block size-5' : 'block size-full text-muted'" />
    </template>
  </URating>
</template>
