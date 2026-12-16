<script setup lang="ts">
const query = ref('')

const items = ['Benjamin Canac', 'Hugo Richard', 'Sébastien Chopin', 'Romain Hamel', 'Sandro Circi']
</script>

<template>
  <div class="flex flex-col gap-2 flex-1">
    <UCommand v-model:query="query" :items="items" class="h-60" />

    <UButton label="Clear the search" color="neutral" variant="subtle" class="self-start" @click="query = ''" />
  </div>
</template>
