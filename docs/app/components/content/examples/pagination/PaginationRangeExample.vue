<script setup lang="ts">
import { paginationRange } from '@nuxt/ui/pagination'

const slide = ref(1)

const items = computed(() => paginationRange({ page: slide.value, pageCount: 20, siblings: 2, boundaries: 1 }))
</script>

<template>
  <div class="flex items-center gap-2" role="group" aria-label="Slides">
    <template v-for="item in items" :key="item">
      <button
        v-if="typeof item === 'number'"
        type="button"
        :aria-label="`Slide ${item}`"
        :aria-current="item === slide ? 'true' : undefined"
        class="size-2.5 rounded-full bg-border-strong aria-current:bg-neutral outline-focus focus-visible:outline-(length:--ui-focus-width) transition"
        @click="slide = item"
      />
      <span v-else class="size-1 rounded-full bg-border-strong" aria-hidden="true" />
    </template>
  </div>
</template>
