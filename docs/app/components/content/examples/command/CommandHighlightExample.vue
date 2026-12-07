<script setup lang="ts">
const highlighted = ref<string | null>('Hugo Richard')

const items = ['Benjamin Canac', 'Hugo Richard', 'Sébastien Chopin', 'Romain Hamel', 'Sandro Circi']
</script>

<template>
  <div class="flex flex-col gap-2 flex-1">
    <UCommand v-model="highlighted" :items="items" class="h-60" />

    <p class="text-sm text-muted">
      Highlighted: {{ highlighted ?? 'nothing' }}
    </p>
  </div>
</template>
