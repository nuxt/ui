<script setup lang="ts">
const items = ref(['react hooks', 'tailwind grid', 'web components', 'vue v-model', 'nuxt layers', 'vite plugins'])
const query = ref('')
const searched = ref('')

function onSubmit(value: string, details: { event?: Event }) {
  // The search runs here, so the surrounding form doesn't submit
  details.event?.preventDefault()
  searched.value = value
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <UAutocomplete
      v-model="query"
      :items="items"
      submit-on-select
      clear
      type="search"
      icon="i-lucide-search"
      placeholder="Search and press Enter"
      aria-label="Search"
      class="w-64"
      @submit="onSubmit"
    />

    <p v-if="searched" class="text-sm text-muted">
      Searched “{{ searched }}”
    </p>
  </div>
</template>
