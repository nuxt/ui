<script setup lang="ts">
const open = ref(false)
const anchor = ref({ x: 0, y: 0 })
</script>

<template>
  <UPopover :open="open" :content="{ anchor, side: 'top', sideOffset: 16, initialFocus: 'none' }">
    <div
      class="flex items-center justify-center rounded-md border border-dashed border-strong text-sm aspect-video w-72"
      @pointerenter="open = true"
      @pointerleave="open = false"
      @pointermove="(ev: PointerEvent) => {
        anchor = { x: ev.clientX, y: ev.clientY }
      }"
    >
      Hover me
    </div>

    <template #content>
      <div class="p-4">
        {{ anchor.x.toFixed(0) }} - {{ anchor.y.toFixed(0) }}
      </div>
    </template>
  </UPopover>
</template>
