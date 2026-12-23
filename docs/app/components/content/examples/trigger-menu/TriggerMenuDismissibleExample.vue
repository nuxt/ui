<script setup lang="ts">
import type { TriggerMenuTrigger } from '@nuxt/ui'

const triggers = [{
  char: '@',
  items: [
    { value: 'benjamincanac', label: 'Benjamin Canac' },
    { value: 'atinux', label: 'Sébastien Chopin' },
    { value: 'romhml', label: 'Romain Hamel' }
  ]
}] satisfies TriggerMenuTrigger[]

const toast = useToast()

function onDismissAttempt({ reason }: { reason: string }) {
  toast.add({ title: `Refused: ${reason}`, description: 'Choose someone to close the menu.' })
}
</script>

<template>
  <UTriggerMenu
    :triggers="triggers"
    :dismissible="false"
    placeholder="Type @ to mention someone…"
    aria-label="Message"
    class="w-80"
    @dismiss-attempt="onDismissAttempt"
  />
</template>
