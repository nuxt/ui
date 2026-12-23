<script setup lang="ts">
const open = ref(false)
const toast = useToast()

function onDismissAttempt({ reason }: { reason: string }) {
  toast.add({ title: `Refused: ${reason}`, description: 'Choose an item to close the menu.' })
}
</script>

<template>
  <UMenu
    v-model:open="open"
    :items="['Keep editing', 'Discard changes']"
    :dismissible="false"
    :ui="{ content: 'w-48' }"
    @dismiss-attempt="onDismissAttempt"
  >
    <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />
  </UMenu>
</template>
