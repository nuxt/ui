<script setup lang="ts">
import type { StepperItem } from '@nuxt/ui'

const items: StepperItem[] = [
  {
    title: 'Address',
    description: 'Add your address here',
    icon: 'i-lucide-house'
  }, {
    title: 'Shipping',
    description: 'Set your preferred shipping method',
    icon: 'i-lucide-truck'
  }, {
    title: 'Checkout',
    description: 'Confirm your order'
  }
]

const stepper = useTemplateRef('stepper')

// Steps without a `value` are named by their index
const active = ref<string | null>('0')
const index = computed(() => Number(active.value ?? 0))
</script>

<template>
  <div class="w-full">
    <UStepper ref="stepper" v-model="active" :items="items">
      <template #panel="{ item }">
        <Placeholder class="aspect-video">
          {{ item.title }}
        </Placeholder>
      </template>
    </UStepper>

    <div class="flex gap-2 justify-between mt-4">
      <UButton
        leading-icon="i-lucide-arrow-left"
        :disabled="index === 0"
        @click="stepper?.controller.previous()"
      >
        Back
      </UButton>

      <UButton
        trailing-icon="i-lucide-arrow-right"
        :disabled="index === items.length - 1"
        @click="stepper?.controller.next()"
      >
        Next
      </UButton>
    </div>
  </div>
</template>
