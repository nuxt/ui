<script setup lang="ts">
const score = ref<number | null>(null)
</script>

<template>
  <UField label="How was your stay?" help="Your rating is shared with the host" required>
    <URating v-model="score" />
  </UField>
</template>
