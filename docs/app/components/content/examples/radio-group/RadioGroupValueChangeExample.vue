<script setup lang="ts">
import type { RadioGroupEmits } from '@nuxt/ui'

const plan = ref<string | null>('hobby')
const toast = useToast()

type ValueChange = RadioGroupEmits['valueChange']

function onValueChange(next: ValueChange[0], details: ValueChange[1]) {
  if (next === 'enterprise') {
    details.cancel()

    toast.add({ title: 'Contact sales to switch to Enterprise', description: `The change came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <URadioGroup v-model="plan" legend="Plan" :items="[{ label: 'Hobby', value: 'hobby' }, { label: 'Pro', value: 'pro' }, { label: 'Enterprise', value: 'enterprise' }]" @value-change="onValueChange" />
</template>
