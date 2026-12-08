<script setup lang="ts">
const value = ref(5)
const committed = ref(5)
const reason = ref('')

function onValueChange(_value: number | null, details: { reason: string }) {
  reason.value = details.reason
}
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <UNumberInput v-model="value" @value-change="onValueChange" @value-commit="committed = $event ?? 0" />

    <p class="text-sm text-muted">
      {{ value }} ({{ reason || 'no change' }}), committed {{ committed }}
    </p>
  </div>
</template>
