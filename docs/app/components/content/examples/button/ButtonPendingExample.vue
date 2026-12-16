<script setup lang="ts">
function onClick() {
  return new Promise<void>(res => setTimeout(res, 1500))
}
</script>

<template>
  <UButton @click="onClick">
    Save
  </UButton>
</template>
