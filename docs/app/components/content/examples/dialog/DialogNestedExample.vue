<script setup lang="ts">
const first = ref(false)
const second = ref(false)
</script>

<template>
  <UDialog v-model:open="first" title="First dialog" :ui="{ footer: 'justify-end' }">
    <UButton color="neutral" variant="subtle" label="Open" />

    <template #footer>
      <UButton label="Close" color="neutral" variant="outline" @click="first = false" />

      <UDialog v-model:open="second" title="Second dialog" :ui="{ footer: 'justify-end' }">
        <UButton label="Open second" color="neutral" />

        <template #footer>
          <UButton label="Close" color="neutral" variant="outline" @click="second = false" />
        </template>
      </UDialog>
    </template>
  </UDialog>
</template>
