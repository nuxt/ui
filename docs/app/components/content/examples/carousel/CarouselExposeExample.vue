<script setup lang="ts">
const items = [
  'https://picsum.photos/640/640?random=1',
  'https://picsum.photos/640/640?random=2',
  'https://picsum.photos/640/640?random=3',
  'https://picsum.photos/640/640?random=4',
  'https://picsum.photos/640/640?random=5',
  'https://picsum.photos/640/640?random=6'
]

const carousel = useTemplateRef('carousel')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Go to slide 4" color="neutral" variant="outline" @click="carousel?.controller.setPage(4)" />
      <UButton label="Play" color="neutral" variant="outline" @click="carousel?.controller.play()" />
      <UButton label="Pause" color="neutral" variant="outline" @click="carousel?.controller.pause()" />
    </div>

    <UCarousel
      ref="carousel"
      v-slot="{ item }"
      aria-label="Photos"
      loop
      dots
      :items="items"
      class="w-full max-w-xs mx-auto"
    >
      <img :src="item" width="320" height="320" class="rounded-lg" loading="lazy">
    </UCarousel>
  </div>
</template>
