<script setup lang="ts">
function onClick() {
  return new Promise<void>(res => setTimeout(res, 1500))
}
</script>

<template>
  <UButton color="neutral" variant="outline" @click="onClick">
    <UIcon name="i-lucide-arrow-down-to-line" class="size-5 in-data-pending:hidden" />
    <UIcon name="i-lucide-loader-circle" class="hidden size-5 animate-spin in-data-pending:block" />

    Save
  </UButton>
</template>
