<script setup lang="ts">
type Plan = { id: string, price: number }

const items = [
  { value: { id: 'hobby', price: 0 }, label: 'Hobby', description: 'Free' },
  { value: { id: 'pro', price: 20 }, label: 'Pro', description: '$20 a month' },
  { value: { id: 'team', price: 50 }, label: 'Team', description: '$50 a month' },
  { value: { id: 'enterprise', price: 200 }, label: 'Enterprise', description: 'Contact us', disabled: true }
]

// A copy of the item's value, like one loaded from an API
const value = ref<Plan | null>({ id: 'pro', price: 20 })
</script>

<template>
  <div class="flex flex-col gap-2 w-56">
    <UListbox
      v-model="value"
      :items="items"
      :item-to-value="(plan: Plan) => plan.id"
      :is-item-equal-to-value="(item: Plan, plan: Plan) => item.id === plan.id"
      name="plan"
      aria-label="Plan"
    />

    <p class="text-sm text-muted">
      {{ value ? `${value.id}, $${value.price} a month` : 'No plan' }}
    </p>
  </div>
</template>
