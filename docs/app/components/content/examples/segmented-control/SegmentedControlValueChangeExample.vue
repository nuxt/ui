<script setup lang="ts">
const range = ref<string | null>('week')
const reason = ref('')

function onValueChange(_value: string | null, details: { reason: string }) {
  reason.value = details.reason
}
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <USegmentedControl v-model="range" :items="['day', 'week', 'month']" aria-label="Range" @value-change="onValueChange" />

    <p class="text-sm text-muted">
      {{ range }} ({{ reason || 'no change' }})
    </p>
  </div>
</template>
