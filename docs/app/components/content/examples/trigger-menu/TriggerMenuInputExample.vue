<script setup lang="ts">
import type { TextEditorAdapter, TriggerMenuTrigger } from '@nuxt/ui'
import { textFieldAdapter } from '@nuxt/ui/trigger-menu'

const triggers = [{
  char: '@',
  items: [
    { value: 'benjamincanac', label: 'Benjamin Canac' },
    { value: 'atinux', label: 'Sébastien Chopin' },
    { value: 'danielroe', label: 'Daniel Roe' }
  ]
}] satisfies TriggerMenuTrigger[]

const input = useTemplateRef('input')
const adapter = shallowRef<TextEditorAdapter>()

onMounted(() => {
  if (input.value?.inputRef) {
    adapter.value = textFieldAdapter(input.value.inputRef)
  }
})
</script>

<template>
  <UInput ref="input" placeholder="Type @ to mention someone..." class="w-full" />

  <UTriggerMenu v-if="adapter" :editor="adapter" :triggers="triggers" aria-label="People" />
</template>
