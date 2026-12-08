<script setup lang="ts">
const tags = ref(['Vue'])
</script>

<template>
  <UField label="Tags">
    <UInputTags v-model="tags" placeholder="Enter tags..." required />
  </UField>
</template>
