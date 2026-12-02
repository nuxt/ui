<script setup lang="ts">
const retries = ref(0)
</script>

<template>
  <UField label="Retries" help="Specify number of attempts" required>
    <UNumberInput v-model="retries" placeholder="Enter retries" />
  </UField>
</template>
