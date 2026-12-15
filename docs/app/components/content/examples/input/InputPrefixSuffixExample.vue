<script setup lang="ts">
const value = ref('nuxt')
</script>

<template>
  <UInput v-model="value" aria-label="Website domain">
    <template #leading>
      <span class="text-muted">https://</span>
    </template>

    <template #trailing>
      <span class="text-muted">.com</span>
    </template>
  </UInput>
</template>
