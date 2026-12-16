<script setup lang="ts">
import type { ChangeDetails, CheckboxGroupValueChangeReason } from '@nuxt/ui'

const value = ref(['email'])
const toast = useToast()

function onValueChange(next: string[], details: ChangeDetails<CheckboxGroupValueChangeReason>) {
  if (!next.length) {
    details.cancel()

    toast.add({ title: 'Keep at least one channel', description: `The change came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <UCheckboxGroup v-model="value" legend="Notify me by" :items="[{ label: 'Email', value: 'email' }, { label: 'SMS', value: 'sms' }, { label: 'Push', value: 'push' }]" @value-change="onValueChange" />
</template>
