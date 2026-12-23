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

const message = ref('')
</script>

<template>
  <UTriggerMenu
    v-model="message"
    :triggers="triggers"
    :avatar="{ src: 'https://github.com/benjamincanac.png', alt: '' }"
    placeholder="Type @ to mention someone…"
    aria-label="Message"
    class="w-80"
  >
    <template #trailing="{ modelValue }">
      <UButton
        icon="i-lucide-send"
        size="sm"
        color="neutral"
        variant="ghost"
        aria-label="Send"
        :disabled="!modelValue"
        @click="message = ''"
      />
    </template>
  </UTriggerMenu>
</template>
