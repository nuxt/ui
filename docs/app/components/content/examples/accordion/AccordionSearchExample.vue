<script setup lang="ts">
const items = [
  {
    value: 'returns',
    label: 'What is your return policy?',
    content: 'Return any unused item within 30 days. Once it reaches us, your refund is on its way.'
  },
  {
    value: 'refunds',
    label: 'How long do refunds take?',
    content: 'Refunds reach your card within 5 to 7 business days after we receive the item.'
  },
  {
    value: 'shipping',
    label: 'Do you ship internationally?',
    content: 'We ship to 40 countries. Duties are included in the price at checkout.'
  },
  {
    value: 'tracking',
    label: 'How do I track my order?',
    content: 'Every shipping email has a tracking link. You\'ll also find it under Orders.'
  },
  {
    value: 'exchange',
    label: 'Can I exchange an item for another size?',
    content: 'Yes. Start a return, choose Exchange and pick the new size. Shipping is free.'
  }
]

const query = ref('')
const value = ref<string[]>([])

const results = computed(() => {
  const search = query.value.trim().toLowerCase()

  return items.filter(item => !search || `${item.label} ${item.content}`.toLowerCase().includes(search))
})

watch(query, () => {
  value.value = query.value.trim() ? results.value.map(item => item.value) : []
})
</script>

<template>
  <div class="w-full">
    <UInput
      v-model="query"
      type="search"
      icon="i-lucide-search"
      placeholder="Search questions..."
      aria-label="Search questions"
      class="w-full"
    />

    <UAccordion v-model="value" multiple :items="results" />

    <p v-if="!results.length" role="status" class="py-3.5 text-sm text-muted">
      No questions match "{{ query }}".
    </p>
  </div>
</template>
