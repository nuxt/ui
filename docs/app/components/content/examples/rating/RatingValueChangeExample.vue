<script setup lang="ts">
const score = ref<number | null>(3)
const reason = ref('')

function onValueChange(_value: number | null, details: { reason: string }) {
  reason.value = details.reason
}
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <URating v-model="score" deselectable aria-label="Score" @value-change="onValueChange" />

    <p class="text-sm text-muted">
      {{ score ?? 'No score' }} ({{ reason || 'no change' }})
    </p>
  </div>
</template>
