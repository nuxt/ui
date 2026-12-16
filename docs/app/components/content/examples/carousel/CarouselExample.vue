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
    v-slot="{ item }"
    aria-label="Photos"
    loop
    arrows
    default-playing
    :interval="2000"
    :prev="{ variant: 'solid' }"
    :next="{ variant: 'solid' }"
    :items="items"
    :ui="{
      item: 'basis-1/3 ps-0',
      viewport: 'ms-0',
      previous: 'sm:inset-s-8',
      next: 'sm:inset-e-8'
    }"
  >
    <img :src="item" width="320" height="320">
  </UCarousel>
</template>
