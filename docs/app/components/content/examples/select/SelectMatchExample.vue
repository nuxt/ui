<script setup lang="ts">
const items = ref(['Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Denmark', 'France', 'Germany'])
const value = ref<string | null>(null)
</script>

<template>
  <USelect
    v-model="value"
    :items="items"
    aria-label="Country"
    input
    default-query="a"
    placeholder="Select country"
    class="w-48"
  >
    <template #item-label="{ segments }">
      <template v-for="(segment, index) in segments" :key="index">
        <span v-if="segment.match" class="font-semibold text-accent-default">{{ segment.text }}</span>
        <template v-else>
          {{ segment.text }}
        </template>
      </template>
    </template>
  </USelect>
</template>
