<script setup lang="ts">
import type { Toast, ToastPosition } from '@nuxt/ui/composables'
import Example from '../components/Example.vue'
import { toaster } from '../toaster'

const positions: ToastPosition[] = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right']
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const

const toast = useToast()
const { toasts, add, update, remove, clear, promise } = toast

const count = ref(0)
const last = computed(() => toasts.value[toasts.value.length - 1])

function addToast(toast: Partial<Toast> = {}) {
  const id = ++count.value

  add({ title: `Toast ${id}`, description: 'Something happened.', ...toast })
}

function updateLast() {
  if (last.value) {
    update(last.value.id, { title: 'Updated', description: `Updated at ${new Date().toLocaleTimeString()}`, color: 'success' })
  }
}

function removeLast() {
  if (last.value) {
    remove(last.value.id)
  }
}

function addPromise(fail = false) {
  promise(new Promise<string>((resolve, reject) => setTimeout(() => fail ? reject(new Error('Network error')) : resolve('report.pdf'), 2000)), {
    loading: 'Uploading...',
    success: file => ({ title: 'Uploaded', description: file, color: 'success', icon: 'i-lucide-circle-check' }),
    error: error => ({ title: 'Upload failed', description: (error as Error).message, color: 'error', icon: 'i-lucide-circle-x' })
  }).catch(() => {})
}
</script>

<template>
  <Example title="Toaster" description="The props of the one <UToaster> in app.vue. max toasts show at once, the others wait in the queue.">
    <USelect v-model="toaster.position" :items="positions" aria-label="Position" class="w-40" />
    <USelect v-model="toaster.max" :items="[{ label: 'max 1', value: 1 }, { label: 'max 3', value: 3 }, { label: 'max 5', value: 5 }]" aria-label="Max" class="w-28" />
    <UButton
      label="Expand"
      color="neutral"
      :variant="toaster.expand ? 'solid' : 'outline'"
      :aria-pressed="toaster.expand"
      @click="toaster.expand = !toaster.expand"
    />
  </Example>

  <Example title="Queue" description="Add more than max to see the queue. Hover or focus the stack to expand it, F6 moves focus to it.">
    <UButton label="Add" @click="addToast()" />
    <UButton label="Add 5" color="neutral" variant="outline" @click="Array.from({ length: 5 }).forEach(() => addToast())" />
    <UButton label="Update last" color="neutral" variant="outline" @click="updateLast" />
    <UButton label="Remove last" color="neutral" variant="outline" @click="removeLast" />
    <UButton label="Clear" color="neutral" variant="outline" @click="clear" />
    <span class="text-sm text-muted">{{ toasts.length }} in the queues</span>
  </Example>

  <Example title="Positions" description="A toast can set its own position. Left and right follow the writing direction, try RTL in the header.">
    <UButton
      v-for="position in positions"
      :key="position"
      :label="position"
      color="neutral"
      variant="outline"
      @click="addToast({ title: position, description: undefined, position })"
    />
  </Example>

  <Example title="Content">
    <UButton label="Title only" color="neutral" variant="outline" @click="addToast({ description: undefined })" />
    <UButton label="Icon" color="neutral" variant="outline" @click="addToast({ icon: 'i-lucide-rocket' })" />
    <UButton label="Avatar" color="neutral" variant="outline" @click="addToast({ avatar: { src: 'https://github.com/benjamincanac.png' } })" />
    <UButton label="No close" color="neutral" variant="outline" @click="addToast({ close: false })" />
    <UButton
      label="Actions"
      color="neutral"
      variant="outline"
      @click="addToast({
        title: 'File deleted',
        actions: [
          { label: 'Undo', color: 'neutral', variant: 'outline', onClick: () => addToast({ title: 'Restored', description: undefined }) },
          { label: 'Keep open', color: 'neutral', variant: 'ghost', closeOnClick: false }
        ]
      })"
    />
    <UButton
      label="Horizontal"
      color="neutral"
      variant="outline"
      @click="addToast({ description: undefined, orientation: 'horizontal', actions: [{ label: 'Retry', color: 'neutral', variant: 'outline' }] })"
    />
    <UButton label="Clickable" color="neutral" variant="outline" @click="addToast({ title: 'Click me', onClick: toast => update(toast.id, { title: 'Clicked' }) })" />
  </Example>

  <Example title="Colors">
    <UButton
      v-for="color in colors"
      :key="color"
      :label="color"
      :color="color"
      variant="subtle"
      class="capitalize"
      @click="addToast({ color, icon: 'i-lucide-info' })"
    />
  </Example>

  <Example title="Duration and priority" description="duration: 0 stays until closed. priority: 'assertive' interrupts screen readers.">
    <UButton label="1 second" color="neutral" variant="outline" @click="addToast({ duration: 1000 })" />
    <UButton label="Sticky" color="neutral" variant="outline" @click="addToast({ duration: 0 })" />
    <UButton label="Assertive" color="neutral" variant="outline" @click="addToast({ priority: 'assertive', title: 'Connection lost' })" />
  </Example>

  <Example title="Types" description="The type sets data-type, and the color and icon the toast doesn't set. A loading toast stays.">
    <UButton
      v-for="type in (['success', 'info', 'warning', 'error', 'loading'] as const)"
      :key="type"
      :label="type"
      color="neutral"
      variant="outline"
      @click="toast[type](type)"
    />
  </Example>

  <Example title="Async action" description="An action that returns a promise keeps the toast open and the button loading.">
    <UButton label="Undo" color="neutral" variant="outline" @click="add({ title: 'Archived', actions: [{ label: 'Undo', onClick: () => new Promise(resolve => setTimeout(resolve, 1500)) }] })" />
  </Example>

  <Example title="Promise" description="One toast that follows a Promise for 2 seconds.">
    <UButton label="Resolves" color="neutral" variant="outline" @click="addPromise()" />
    <UButton label="Rejects" color="neutral" variant="outline" @click="addPromise(true)" />
  </Example>

  <Example title="Same id" description="A toast added with an id already in the queue updates it instead of adding one.">
    <UButton label="Add id &quot;sync&quot;" color="neutral" variant="outline" @click="add({ id: 'sync', title: 'Syncing', description: new Date().toLocaleTimeString() })" />
  </Example>
</template>
