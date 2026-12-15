<script setup lang="ts">
import type { ChangeDetails, RadioGroupValueChangeReason } from '@nuxt/ui'

const plan = ref<string | null>('hobby')
const toast = useToast()

function onValueChange(next: string | null, details: ChangeDetails<RadioGroupValueChangeReason>) {
  if (next === 'enterprise') {
    details.cancel()

    toast.add({ title: 'Contact sales to switch to Enterprise', description: `The change came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <URadioGroup v-model="plan" legend="Plan" :items="[{ label: 'Hobby', value: 'hobby' }, { label: 'Pro', value: 'pro' }, { label: 'Enterprise', value: 'enterprise' }]" @value-change="onValueChange" />
</template>
