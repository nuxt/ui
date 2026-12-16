<script setup lang="ts">
const toast = useToast()

function showToast() {
  toast.add({
    title: 'Your session expires in 5 minutes',
    duration: 0,
    dismissible: false,
    close: false,
    actions: [{ label: 'Got it', color: 'neutral', variant: 'outline' }]
  })
}
</script>

<template>
  <UButton label="Show toast" color="neutral" variant="outline" @click="showToast" />
</template>
