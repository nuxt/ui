<script setup lang="ts">
defineProps<{
  count: number
}>()

const emit = defineEmits(['close'])
</script>

<template>
  <UDrawer
    side="right"
    :inset="false"
    close
    title="Programmatic drawer"
    :description="`This drawer was opened programmatically ${count} times`"
    @open-change="(open: boolean) => !open && emit('close')"
  >
    <template #body>
      <Placeholder class="h-full" />
    </template>

    <template #footer>
      <UButton color="neutral" label="Close" @click="emit('close')" />
    </template>
  </UDrawer>
</template>
