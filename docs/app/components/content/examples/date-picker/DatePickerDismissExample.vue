<script setup lang="ts">
const modelValue = ref<[string, string] | null>(null)
const asking = ref(false)
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <UDatePicker
      v-model="modelValue"
      mode="range"
      :dismissible="modelValue !== null"
      aria-label="Stay"
      @value-change="asking = false"
      @open-change="(open: boolean) => open && (asking = false)"
      @dismiss-attempt="asking = true"
    />

    <p v-if="asking" class="text-sm text-muted">
      Pick a check-out date to close the calendar.
    </p>
  </div>
</template>
