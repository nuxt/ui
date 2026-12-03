<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import theme from '#build/ui/dialog'

const LazyDialogExample = defineAsyncComponent(() => import('../../components/DialogExample.vue'))

const open = ref(false)
const sizes = Object.keys(theme.variants.size) as Array<keyof typeof theme.variants.size>
const size = ref<typeof sizes[number]>('md')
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

function showAttempt({ reason }: { reason: string }) {
  toast.add({ title: 'Dismissal refused', description: `Reason: ${reason}` })
}

function showToast() {
  toast.add({
    title: 'Toast displayed!',
    description: 'This toast was triggered from the dialog.',
    color: 'success',
    icon: 'i-lucide-check-circle'
  })
}
</script>

<template>
  <Navbar />

  <div class="flex flex-col gap-2 min-h-0">
    <UDialog title="First dialog">
      <UButton color="neutral" variant="outline" label="Open with nested" />

      <template #footer>
        <UDialog title="Second dialog">
          <UButton label="Open second" />
        </UDialog>
      </template>
    </UDialog>

    <UDialog v-model:open="open" title="Dialog with v-model" description="This can be useful to control the state of the modal yourself." />

    <UButton label="Open with v-model" color="neutral" variant="subtle" @click="open = true" />

    <UDialog title="Dialog without backdrop" description="This dialog has `backdrop: false` prop." :backdrop="false">
      <UButton label="Open without backdrop" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog without modal & backdrop" description="This dialog has `modal: false` and `backdrop: false` to interact with outside content." :backdrop="false" :modal="false">
      <UButton label="Open without modal" color="neutral" variant="subtle" />
    </UDialog>

    <UDialog title="Dialog trapping focus" description="This dialog has `modal: 'trap-focus'`: Tab stays inside, the page still scrolls and takes clicks." :backdrop="false" modal="trap-focus">
      <UButton label="Open with trap focus" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog without transition" description="This dialog has `transition: false` prop." :transition="false">
      <UButton label="Open without transition" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog as a sheet" description="This dialog has `presentation: 'sheet'` prop. With `auto`, it only does on small touch screens." presentation="sheet">
      <UButton label="Open as a sheet" color="neutral" variant="subtle" />

      <template #body>
        <Placeholder class="h-48 w-full" />
      </template>
    </UDialog>

    <UDialog :title="`Dialog size ${size}`" description="The `size` prop sets how wide the dialog grows." :size="size">
      <UButton label="Open with size" color="neutral" variant="subtle" />

      <template #body>
        <USelect v-model="size" :items="sizes" class="w-32" />
      </template>
    </UDialog>

    <UDialog title="Dialog with an h3 title" description="The `as` prop renders the title as another heading." :as="{ title: 'h3' }">
      <UButton label="Open with h3 title" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog fullscreen" description="This dialog has `fullscreen: true` prop." fullscreen>
      <UButton label="Open fullscreen" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog scrollable" description="A long body scrolls between the header and the footer.">
      <UButton color="neutral" variant="subtle" label="Open scrollable" />

      <template #body>
        <Placeholder class="h-[300vh] w-full" />
      </template>

      <template #footer>
        <UButton label="Submit" color="primary" />
        <UButton label="Cancel" color="neutral" variant="ghost" />
      </template>
    </UDialog>

    <UDialog title="Dialog prevent close" description="This dialog has `dismissible: false` prop so it won't close when clicking outside or pressing Escape." :dismissible="false" @dismiss-attempt="showAttempt">
      <UButton label="Open unclosable" color="neutral" variant="outline" />
    </UDialog>

    <UDialog title="Dialog without close button" description="This dialog has `close: false` prop." :close="false">
      <UButton label="Open without close button" color="neutral" variant="subtle" />
    </UDialog>

    <UDialog title="Dialog with custom close button" description="The `close` prop takes an icon, a label and a class." :close="{ icon: 'i-lucide-arrow-right', label: 'Dismiss', class: 'rounded-full' }">
      <UButton label="Open with custom close button" color="neutral" variant="outline" />
    </UDialog>

    <UButton label="Open programmatically" color="neutral" variant="subtle" @click="openModal" />

    <UDialog title="First dialog">
      <UButton color="neutral" variant="outline" label="Close with scoped slot close" />

      <template #footer="{ close }">
        <UButton label="Close with scoped slot close" @click="close" />
      </template>
    </UDialog>

    <UDialog title="Dialog with toast" description="Touch bug repro: tap 'Show Toast' multiple times, dialog closes unexpectedly on touch devices.">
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
