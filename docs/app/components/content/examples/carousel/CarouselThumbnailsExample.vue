<script setup lang="ts">
const items = [
  'https://picsum.photos/640/640?random=1',
  'https://picsum.photos/640/640?random=2',
  'https://picsum.photos/640/640?random=3',
  'https://picsum.photos/640/640?random=4',
  'https://picsum.photos/640/640?random=5',
  'https://picsum.photos/640/640?random=6'
]
</script>

<template>
  <UCarousel
    aria-label="Photos"
    arrows
    dots
    :items="items"
    :ui="{
      indicatorGroup: 'static flex-nowrap justify-between gap-1 pt-4',
      indicator: 'size-11 rounded-lg bg-transparent data-selected:bg-transparent opacity-25 hover:opacity-100 data-selected:opacity-100 transition-opacity'
    }"
    class="w-full max-w-xs mx-auto"
  >
    <template #default="{ item }">
      <img :src="item" width="320" height="320" class="rounded-lg" loading="lazy">
    </template>

    <template #indicator="{ page }">
      <img :src="items[page - 1]" width="44" height="44" class="rounded-lg" loading="lazy">
    </template>
  </UCarousel>
</template>
