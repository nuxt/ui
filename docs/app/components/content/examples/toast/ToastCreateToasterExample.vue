<script setup lang="ts">
import { ToastRegion, Toast, ToastAvatar, ToastWrapper, ToastTitle, ToastDescription, ToastActions, ToastClose } from '@nuxt/ui/toast'

// A queue of its own, which only this region shows
const toaster = createToaster()

onUnmounted(() => toaster.dismiss())

function newMessage() {
  toaster({
    title: 'Hollis Grant',
    description: 'Can you review the draft?',
    // Anything else the toast renders
    data: { initials: 'HG' }
  })
}
</script>

<template>
  <UButton label="New message" color="neutral" variant="outline" @click="newMessage" />

  <ToastRegion v-slot="{ toast }" :toaster="toaster" side="top" align="center" aria-label="Messages">
    <Toast orientation="horizontal">
      <ToastAvatar :text="(toast.data as { initials: string }).initials" />

      <ToastWrapper>
        <ToastTitle>{{ toast.title }}</ToastTitle>
        <ToastDescription>{{ toast.description }}</ToastDescription>
      </ToastWrapper>

      <ToastActions orientation="horizontal">
        <ToastClose />
      </ToastActions>
    </Toast>
  </ToastRegion>
</template>
