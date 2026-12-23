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

const controller = createTriggerMenuController()
</script>

<template>
  <div class="flex flex-col gap-3 w-80">
    <div class="flex flex-wrap items-center gap-2">
      <UButton label="Mention someone" color="neutral" variant="outline" @click="controller.focus(); controller.open({ trigger: '@' })" />
      <UButton label="Close" color="neutral" variant="outline" @click="controller.setOpen(false)" />
    </div>

    <UTriggerMenu :controller="controller" :triggers="triggers" placeholder="Write a message…" aria-label="Message" />
  </div>
</template>
