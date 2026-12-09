<script setup lang="ts">
const value = ref([20, 80])
const committed = ref([20, 80])
const reason = ref('')

function onValueChange(_value: number[], details: { reason: string }) {
  reason.value = details.reason
}
</script>

<template>
  <div class="flex flex-col items-center gap-4 w-full">
    <USlider v-model="value" aria-label="Temperature" @value-change="onValueChange" @value-commit="committed = $event" />

    <p class="text-sm text-muted">
      {{ value.join(' to ') }} ({{ reason || 'no change' }}), committed {{ committed.join(' to ') }}
    </p>
  </div>
</template>
