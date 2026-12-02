<script setup lang="ts">
const tags = ref(['Vue'])
</script>

<template>
  <UField label="Tags" required>
    <UInputTags v-model="tags" placeholder="Enter tags..." />
  </UField>
</template>
