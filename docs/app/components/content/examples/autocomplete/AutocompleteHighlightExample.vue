<script setup lang="ts">
const items = ref(['Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'France', 'Germany', 'Japan', 'Sweden', 'Switzerland'])
</script>

<template>
  <UAutocomplete :items="items" placeholder="Type &quot;an&quot;" aria-label="Country" class="w-48">
    <template #item-label="{ segments }">
      <template v-for="(segment, index) in segments" :key="index">
        <span v-if="segment.match" class="font-semibold text-accent-default">{{ segment.text }}</span>
        <template v-else>
          {{ segment.text }}
        </template>
      </template>
    </template>
  </UAutocomplete>
</template>
