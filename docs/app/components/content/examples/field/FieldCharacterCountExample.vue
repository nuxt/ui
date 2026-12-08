<script setup lang="ts">
const bio = ref('')
</script>

<template>
  <UField label="Bio" :description="`${bio.length} / 280`" class="w-full max-w-sm">
    <UTextarea v-model="bio" :maxlength="280" class="w-full" />
  </UField>
</template>
