<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const LazyDialogExample = defineAsyncComponent(() => import('../../components/DialogExample.vue'))

const open = ref(false)
const count = ref(0)
const overlay = useOverlay()
const toast = useToast()

const modal = overlay.create(LazyDialogExample, {
  props: {
    count: count.value
  }
})

function openModal() {
  count.value++

  modal.open({ count: count.value })
}

function showToast() {
  toast.add({
    title: 'Toast displayed!',
    description: 'This toast was triggered from the modal.',
    color: 'success',
    icon: 'i-lucide-check-circle'
  })
}
</script>

<template>
  <Navbar />

  <div class="flex flex-col gap-2 min-h-0">
    <UDialog title="First modal">
      <UButton color="neutral" variant="outline" label="Open with nested" />

      <template #footer>
        <UDialog title="Second modal">
          <UButton label="Open second" />
        </UDialog>
      </template>
    </UDialog>

    <UDialog v-model:open="open" title="Dialog with v-model" description="This can be useful to control the state of the modal yourself." />

    <UButton label="Open with v-model" color="neutral" variant="subtle" @click="open = true" />

    <UDialog title="Dialog without overlay" description="This modal has `overlay: false` prop." :overlay="false">
      <UButton label="Open without overlay" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog without modal & overlay" description="This modal has `modal: false` and `overlay: false` to interact with outside content." :overlay="false" :modal="false">
      <UButton label="Open without modal" color="neutral" variant="subtle" />
    </UDialog>

    <UDialog title="Dialog without transition" description="This modal has `transition: false` prop." :transition="false">
      <UButton label="Open without transition" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog without portal" description="This modal has `portal: false` prop." :portal="false">
      <UButton label="Open without portal" color="neutral" variant="subtle" />
    </UDialog>

    <UDialog title="Dialog fullscreen" description="This modal has `fullscreen: true` prop." fullscreen>
      <UButton label="Open fullscreen" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog scrollable" description="This modal has `scrollable: true` prop. Content scrolls within the overlay, preventing accidental closes on scrollbar clicks." scrollable>
      <UButton color="neutral" variant="subtle" label="Open scrollable" />

      <template #body>
        <Placeholder class="h-[300vh] w-full" />
      </template>

      <template #footer>
        <UButton label="Submit" color="primary" />
        <UButton label="Cancel" color="neutral" variant="ghost" />
      </template>
    </UDialog>

    <UDialog title="Dialog prevent close" description="This modal has `dismissible: false` prop so it won't close when clicking outside." :dismissible="false" :modal="false" :overlay="false">
      <UButton label="Open unclosable" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog without close button" description="This modal has `close: false` prop." :close="false">
      <UButton label="Open without close button" color="neutral" variant="subtle" />
    </UDialog>

    <UDialog title="Dialog with custom close button" description="The `close` prop inherits from the Button props." :close="{ color: 'primary', variant: 'solid', size: 'xs' }" :ui="{ close: 'rounded-full' }">
      <UButton label="Open with custom close button" color="neutral" variant="outline" />
    </UDialog>

    <UButton label="Open programmatically" color="neutral" variant="subtle" @click="openModal" />

    <UDialog title="First modal">
      <UButton color="neutral" variant="outline" label="Close with scoped slot close" />

      <template #footer="{ close }">
        <UButton label="Close with scoped slot close" @click="close" />
      </template>
    </UDialog>

    <UDialog title="Dialog with toast" description="Touch bug repro: tap 'Show Toast' multiple times, modal closes unexpectedly on touch devices.">
      <UButton label="Open with toast" color="neutral" variant="subtle" />

      <template #body>
        <UButton
          label="Show Toast"
          color="neutral"
          variant="outline"
          icon="i-lucide-bell"
          @click="showToast"
        />
      </template>
    </UDialog>
  </div>
</template>
