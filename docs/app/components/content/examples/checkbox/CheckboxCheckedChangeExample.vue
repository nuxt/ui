<script setup lang="ts">
import type { ChangeDetails, CheckboxCheckedChangeReason, CheckedState } from '@nuxt/ui'

const subscribed = ref(true)
const toast = useToast()

function onCheckedChange(checked: CheckedState, details: ChangeDetails<CheckboxCheckedChangeReason>) {
  if (!checked) {
    details.cancel()

    toast.add({ title: 'Billing alerts stay on', description: `The change came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <UCheckbox v-model="subscribed" label="Billing alerts" description="Sent when an invoice fails." @checked-change="onCheckedChange" />
</template>
