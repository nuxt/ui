<script setup lang="ts">
const open = ref(false)

defineShortcuts({
  o: () => open.value = !open.value
})
</script>

<template>
  <UHoverCard v-model:open="open" to="#">
    @hollis

    <template #content>
      <Placeholder class="size-48 m-4 inline-flex" />
    </template>
  </UHoverCard>
</template>
