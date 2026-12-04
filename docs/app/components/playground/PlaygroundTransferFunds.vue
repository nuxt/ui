<script setup lang="ts">
const toast = useToast()

const accounts = [
  { label: 'Main Checking •8402', value: 'checking' },
  { label: 'High Yield Savings •1192', value: 'savings' }
]

const amount = ref(1200)
const from = ref('checking')
const to = ref('savings')
</script>

<template>
  <div>
    <div class="p-4 space-y-4">
      <div>
        <p class="font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold)) text-strong">
          Transfer funds
        </p>
        <p class="text-sm text-muted">
          Move money between your accounts.
        </p>
      </div>

      <UFormField label="Amount">
        <UInputNumber
          v-model="amount"
          :min="0"
          :max="5000"
          :format-options="{ style: 'currency', currency: 'USD' }"
          class="w-full"
        />
        <USlider
          v-model="amount"
          :min="0"
          :max="5000"
          :step="50"
          aria-label="Amount"
          class="mt-3"
        />
      </UFormField>

      <UFormField label="From">
        <USelect v-model="from" :items="accounts" class="w-full" />
      </UFormField>

      <UFormField label="To">
        <USelect v-model="to" :items="accounts" class="w-full" />
      </UFormField>

      <div class="space-y-1.5 text-sm">
        <div class="flex justify-between">
          <span class="text-muted">Estimated arrival</span>
          <span class="font-medium text-strong">Today</span>
        </div>
        <div class="flex justify-between">
          <span class="text-muted">Transaction fee</span>
          <span class="font-medium text-strong">$0.00</span>
        </div>
      </div>
    </div>

    <div class="flex justify-end border-t border-default px-4 py-3">
      <UButton label="Confirm transfer" @click="toast.add({ title: 'Transfer confirmed' })" />
    </div>
  </div>
</template>
