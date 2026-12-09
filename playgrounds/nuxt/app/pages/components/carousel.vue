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
  label: 'Loop',
  type: 'checkbox' as const,
  checked: loop.value,
  onSelect: (e: Event) => {
    e.preventDefault()
    loop.value = !loop.value
  }
}, {
  label: 'Skip Snaps',
  type: 'checkbox' as const,
  checked: skipSnaps.value,
  onSelect: (e: Event) => {
    e.preventDefault()
    skipSnaps.value = !skipSnaps.value
  }
}, {
  label: 'Arrows',
  type: 'checkbox' as const,
  checked: arrows.value,
  onSelect: (e: Event) => {
    e.preventDefault()
    arrows.value = !arrows.value
  }
}, {
  label: 'Dots',
  type: 'checkbox' as const,
  checked: dots.value,
  onSelect: (e: Event) => {
    e.preventDefault()
    dots.value = !dots.value
  }
}])

const features = computed(() => [{
  label: 'Drag Free',
  type: 'checkbox' as const,
  checked: dragFree.value,
  onSelect: (e: Event) => {
    e.preventDefault()
    dragFree.value = !dragFree.value
  }
}, {
  label: 'Playing',
  type: 'checkbox' as const,
  checked: playing.value,
  onSelect: (e: Event) => {
    e.preventDefault()
    playing.value = !playing.value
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
    <UDropdownMenu :items="options" :content="{ align: 'end' }" :modal="false">
      <UButton :label="`Options (${options.filter(option => option.checked).length})`" color="neutral" variant="outline" trailing-icon="i-lucide-chevron-down" />
    </UDropdownMenu>
    <UDropdownMenu :items="features" :content="{ align: 'end' }" :modal="false">
      <UButton :label="`Features (${features.filter(feature => feature.checked).length})`" color="neutral" variant="outline" trailing-icon="i-lucide-chevron-down" />
    </UDropdownMenu>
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
