<script setup lang="ts">
const status = ref('')
</script>

<template>
  <div class="flex flex-col gap-1 w-80">
    <UTextarea v-model="status" :maxlength="160" placeholder="What are you working on?" aria-label="Status" class="w-full" />

    <p class="text-xs text-muted text-end tabular-nums" aria-live="polite">
      {{ status.length }}/160
    </p>
  </div>
</template>
