<script setup lang="ts">
const items = Array.from({ length: 1000 }, (_, index) => `item-${index}`)
</script>

<template>
  <UCommand virtualize :items="items" class="flex-1 h-80" />
</template>
