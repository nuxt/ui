<script setup lang="ts">
import type { CheckboxGroupEmits } from '@nuxt/ui'

const value = ref(['email'])
const toast = useToast()

type ValueChange = CheckboxGroupEmits['valueChange']

function onValueChange(next: ValueChange[0], details: ValueChange[1]) {
  if (!next.length) {
    details.cancel()

    toast.add({ title: 'Keep at least one channel', description: `The change came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <UCheckboxGroup v-model="value" legend="Notify me by" :items="[{ label: 'Email', value: 'email' }, { label: 'SMS', value: 'sms' }, { label: 'Push', value: 'push' }]" @value-change="onValueChange" />
</template>
