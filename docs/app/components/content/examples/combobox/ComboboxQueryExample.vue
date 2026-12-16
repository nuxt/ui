<script setup lang="ts">
const query = ref('D')
const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
const value = ref<string | null>(null)
</script>

<template>
  <UCombobox v-model="value" v-model:query="query" :items="items" aria-label="Status" />
</template>
