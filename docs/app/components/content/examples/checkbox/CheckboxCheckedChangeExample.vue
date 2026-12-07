<script setup lang="ts">
import type { CheckboxEmits } from '@nuxt/ui'

const subscribed = ref(true)
const toast = useToast()

type CheckedChange = CheckboxEmits['checkedChange']

function onCheckedChange(checked: CheckedChange[0], details: CheckedChange[1]) {
  if (!checked) {
    details.cancel()

    toast.add({ title: 'Billing alerts stay on', description: `The change came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <UCheckbox v-model="subscribed" label="Billing alerts" description="Sent when an invoice fails." @checked-change="onCheckedChange" />
</template>
