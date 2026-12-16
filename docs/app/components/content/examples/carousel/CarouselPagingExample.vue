<script setup lang="ts">
import { Carousel, CarouselViewport, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@nuxt/ui/carousel'

const items = [
  'https://picsum.photos/640/640?random=1',
  'https://picsum.photos/640/640?random=2',
  'https://picsum.photos/640/640?random=3',
  'https://picsum.photos/640/640?random=4',
  'https://picsum.photos/640/640?random=5',
  'https://picsum.photos/640/640?random=6'
]

const carousel = createCarouselController()

const page = ref(1)
onScopeDispose(carousel.subscribe(() => {
  page.value = carousel.getPage() ?? 1
}))
</script>

<template>
  <section class="flex flex-col gap-4 w-full max-w-xs mx-auto">
    <div class="flex items-center gap-1">
      <h3 class="text-sm font-semibold text-strong">
        New arrivals
      </h3>

      <span class="text-sm text-muted ms-auto me-2 tabular-nums">{{ page }} / {{ items.length }}</span>

      <CarouselPrevious :controller="carousel" size="sm" />
      <CarouselNext :controller="carousel" size="sm" />
    </div>

    <Carousel :controller="carousel" :drag="false" aria-label="New arrivals">
      <CarouselViewport>
        <CarouselContent>
          <CarouselItem v-for="item in items" :key="item">
            <img :src="item" width="320" height="320" class="rounded-lg" loading="lazy">
          </CarouselItem>
        </CarouselContent>
      </CarouselViewport>
    </Carousel>
  </section>
</template>
