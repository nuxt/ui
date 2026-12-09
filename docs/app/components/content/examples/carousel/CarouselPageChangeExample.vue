<script setup lang="ts">
import type { CarouselEmits } from '@nuxt/ui'

const items = [
  'https://picsum.photos/640/640?random=1',
  'https://picsum.photos/640/640?random=2',
  'https://picsum.photos/640/640?random=3',
  'https://picsum.photos/640/640?random=4',
  'https://picsum.photos/640/640?random=5',
  'https://picsum.photos/640/640?random=6'
]

const page = ref(1)
const reason = ref<string>()

type PageChange = CarouselEmits['pageChange']

function onPageChange(_: PageChange[0], details: PageChange[1]) {
  reason.value = details.reason
}
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <p class="text-sm text-muted">
      Page {{ page }}<template v-if="reason">
        from <code>{{ reason }}</code>
      </template>
    </p>

    <UCarousel
      v-slot="{ item }"
      v-model:page="page"
      aria-label="Photos"
      arrows
      dots
      :items="items"
      class="w-full max-w-xs mx-auto"
      @page-change="onPageChange"
    >
      <img :src="item" width="320" height="320" class="rounded-lg" loading="lazy">
    </UCarousel>
  </div>
</template>
