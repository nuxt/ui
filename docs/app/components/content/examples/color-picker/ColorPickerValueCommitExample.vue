<script setup lang="ts">
const color = ref('#0ea5e9')
const saved = ref('#0ea5e9')
const reason = ref('')

function onValueCommit(value: string, details: { reason: string }) {
  saved.value = value
  reason.value = details.reason
}
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <UColorPicker v-model="color" aria-label="Theme color" @value-commit="onValueCommit" />

    <p class="text-sm text-muted">
      {{ color }}, saved {{ saved }} ({{ reason || 'no change' }})
    </p>
  </div>
</template>
