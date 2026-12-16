<script setup lang="ts">
import theme from '#build/ui/carousel'

const orientations = Object.keys(theme.variants.orientation)

const orientation = ref('horizontal' as keyof typeof theme.variants.orientation)
const loop = ref(false)
const skipSnaps = ref(false)
const dragFree = ref(false)
const playing = ref(false)
const arrows = ref(false)
const dots = ref(false)
const bind = computed(() => ({
  loop: loop.value,
  skipSnaps: skipSnaps.value,
  orientation: orientation.value,
  dragFree: dragFree.value,
  arrows: arrows.value,
  dots: dots.value
}))

const options = computed(() => [{
  type: 'checkbox' as const,
  value: 'loop',
  label: 'Loop',
  checked: loop.value,
  onCheckedChange: (checked: boolean) => {
    loop.value = checked
  }
}, {
  type: 'checkbox' as const,
  value: 'skip-snaps',
  label: 'Skip Snaps',
  checked: skipSnaps.value,
  onCheckedChange: (checked: boolean) => {
    skipSnaps.value = checked
  }
}, {
  type: 'checkbox' as const,
  value: 'arrows',
  label: 'Arrows',
  checked: arrows.value,
  onCheckedChange: (checked: boolean) => {
    arrows.value = checked
  }
}, {
  type: 'checkbox' as const,
  value: 'dots',
  label: 'Dots',
  checked: dots.value,
  onCheckedChange: (checked: boolean) => {
    dots.value = checked
  }
}])

const features = computed(() => [{
  type: 'checkbox' as const,
  value: 'drag-free',
  label: 'Drag Free',
  checked: dragFree.value,
  onCheckedChange: (checked: boolean) => {
    dragFree.value = checked
  }
}, {
  type: 'checkbox' as const,
  value: 'playing',
  label: 'Playing',
  checked: playing.value,
  onCheckedChange: (checked: boolean) => {
    playing.value = checked
  }
}])

const items = Array.from({ length: 6 }).map((_, index) => ({
  id: index,
  title: `Item ${index + 1}`,
  description: `Description for item ${index + 1}`,
  src: `https://picsum.photos/640/640?v=${index}`
}))
</script>

<template>
  <Navbar>
    <UMenu :items="options" :content="{ align: 'end' }">
      <UButton :label="`Options (${options.filter(option => option.checked).length})`" color="neutral" variant="outline" trailing-icon="i-lucide-chevron-down" />
    </UMenu>
    <UMenu :items="features" :content="{ align: 'end' }">
      <UButton :label="`Features (${features.filter(feature => feature.checked).length})`" color="neutral" variant="outline" trailing-icon="i-lucide-chevron-down" />
    </UMenu>
    <USelect v-model="orientation" :items="orientations" placeholder="Orientation" />
  </Navbar>

  <div class="space-y-11 min-h-0">
    <UCarousel
      v-slot="{ item }"
      v-model:playing="playing"
      v-bind="bind"
      :items="items"
      class="w-[320px] mx-auto"
      :ui="{ content: 'h-84' }"
    >
      <img :src="item.src" class="rounded-lg">
    </UCarousel>

    <template v-if="orientation === 'horizontal'">
      <UCarousel v-slot="{ item }" v-bind="bind" :items="items" :ui="{ item: 'basis-1/3' }" class="w-full max-w-xs mx-auto">
        <img :src="item.src" class="rounded-lg">
      </UCarousel>
    </template>
  </div>
</template>
