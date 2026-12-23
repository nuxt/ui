<script setup lang="ts">
import type { StepperItem, ChangeDetails, StepperValueChangeReason } from '@nuxt/ui'

const items: StepperItem[] = [
  {
    title: 'Address',
    description: 'Add your address here',
    icon: 'i-lucide-house',
    value: 'address'
  }, {
    title: 'Shipping',
    description: 'Set your preferred shipping method',
    icon: 'i-lucide-truck',
    value: 'shipping'
  }, {
    title: 'Checkout',
    description: 'Confirm your order',
    value: 'checkout'
  }
]

const stepper = useTemplateRef('stepper')
const active = ref<string | null>('address')
const valid = ref(false)
const toast = useToast()

// Going back always works, going on from Address waits for a valid address
function onValueChange(value: string | null, details: ChangeDetails<StepperValueChangeReason>) {
  if (active.value === 'address' && value !== 'address' && !valid.value) {
    details.cancel()

    toast.add({ title: 'Fill in your address first', description: `The change came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <UStepper ref="stepper" v-model="active" :items="items" :panel="false" @value-change="onValueChange" />

    <div class="flex items-center justify-between gap-2">
      <UCheckbox v-model="valid" label="Address is valid" />

      <UButton trailing-icon="i-lucide-arrow-right" @click="stepper?.controller.next()">
        Next
      </UButton>
    </div>
  </div>
</template>
