<script setup lang="ts">
const rating = useTemplateRef('rating')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Top score" color="neutral" variant="outline" @click="rating?.controller.setValue(5)" />
      <UButton label="Clear" color="neutral" variant="outline" @click="rating?.controller.setValue(null)" />
      <UButton label="Focus" color="neutral" variant="outline" @click="rating?.controller.focus()" />
    </div>

    <URating ref="rating" :default-value="3" aria-label="Score" />
  </div>
</template>
