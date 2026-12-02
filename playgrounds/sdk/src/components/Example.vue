<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <section class="flex flex-col gap-3">
    <div>
      <h2 class="text-sm font-medium text-strong">
        {{ title }}
      </h2>
      <p v-if="description" class="text-sm text-muted">
        {{ description }}
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <slot />
    </div>
  </section>
</template>
