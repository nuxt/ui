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

// Splits a text around what matches the search, to wrap the matches in a `<mark>`
function split(text: string) {
  const search = query.value.trim()
  if (!search) {
    return [{ text, match: false }]
  }

  const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  return text.split(new RegExp(`(${escaped})`, 'gi')).filter(Boolean).map(part => ({ text: part, match: part.toLowerCase() === search.toLowerCase() }))
}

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

    <UAccordion v-model="value" multiple :items="results">
      <template #default="{ item }">
        <template v-for="(part, index) in split(item.label)" :key="index">
          <mark v-if="part.match" class="bg-transparent text-strong font-semibold">{{ part.text }}</mark>
          <template v-else>
            {{ part.text }}
          </template>
        </template>
      </template>

      <template #body="{ item }">
        <template v-for="(part, index) in split(item.content)" :key="index">
          <mark v-if="part.match" class="bg-transparent text-strong font-semibold">{{ part.text }}</mark>
          <template v-else>
            {{ part.text }}
          </template>
        </template>
      </template>
    </UAccordion>

    <p role="status" class="text-sm text-muted" :class="results.length ? 'sr-only' : 'py-3.5'">
      <template v-if="!results.length">
        No questions match "{{ query }}".
      </template>
    </p>
  </div>
</template>
