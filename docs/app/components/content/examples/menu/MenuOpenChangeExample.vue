<script setup lang="ts">
import type { MenuEmits } from '@nuxt/ui'

const reason = ref('')

// Escape is refused, every other way to close the menu goes through
const onOpenChange: (...args: MenuEmits['openChange']) => void = (open, details) => {
  if (!open && details.reason === 'escape-key') {
    details.cancel()
  }

  reason.value = `${open ? 'open' : 'close'}: ${details.reason}${details.canceled ? ' (canceled)' : ''}`
}
</script>

<template>
  <div class="flex items-center gap-3">
    <UMenu :items="['Profile', 'Billing', 'Settings']" :ui="{ content: 'w-48' }" @open-change="onOpenChange">
      <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />
    </UMenu>

    <span class="text-sm text-muted">{{ reason }}</span>
  </div>
</template>
