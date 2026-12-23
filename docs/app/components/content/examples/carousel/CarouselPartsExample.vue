<script setup lang="ts">
import { Carousel, CarouselViewport, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselPlayToggle, CarouselIndicatorGroup, CarouselIndicator } from '@nuxt/ui/carousel'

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
  <Carousel aria-label="Photos" loop default-playing :interval="3000" class="w-full max-w-xs mx-auto">
    <CarouselViewport>
      <CarouselContent>
        <CarouselItem v-for="item in items" :key="item">
          <img :src="item" width="320" height="320" class="rounded-lg" loading="lazy">
        </CarouselItem>
      </CarouselContent>
    </CarouselViewport>

    <CarouselPrevious />
    <CarouselNext />

    <div class="flex items-center justify-center gap-3 pt-4">
      <CarouselPlayToggle>
        <template #render="{ props, state }">
          <UButton
            v-bind="props"
            :icon="state.playing ? 'i-lucide-pause' : 'i-lucide-play'"
            :aria-label="state.playing ? 'Pause' : 'Play'"
            color="neutral"
            variant="ghost"
            size="xs"
          />
        </template>
      </CarouselPlayToggle>

      <CarouselIndicatorGroup aria-label="Choose a photo" class="static">
        <CarouselIndicator v-for="(item, index) in items" :key="item" :page="index + 1" :aria-label="`Photo ${index + 1}`" />
      </CarouselIndicatorGroup>
    </div>
  </Carousel>
</template>
