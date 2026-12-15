<script setup lang="ts">
import { Carousel, CarouselViewport, CarouselContent, CarouselItem } from '@nuxt/ui/carousel'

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
  <Carousel aria-label="Photos" class="w-full max-w-xs mx-auto">
    <CarouselViewport>
      <CarouselContent>
        <CarouselItem v-for="item in items" :key="item">
          <img :src="item" width="320" height="320" class="rounded-lg" loading="lazy">
        </CarouselItem>
      </CarouselContent>
    </CarouselViewport>

    <div class="mt-4 h-1 rounded-full bg-border-strong overflow-hidden">
      <div class="h-full bg-primary origin-left rtl:origin-right scale-x-(--carousel-progress)" />
    </div>
  </Carousel>
</template>
