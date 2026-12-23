<script setup lang="ts">
const value = ref(5)
</script>

<template>
  <UNumberInput
    v-model="value"
    :increment="false"
    :decrement="false"
  />
</template>
