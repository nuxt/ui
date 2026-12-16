<script setup lang="ts">
const value = ref('')
const domains = ['.com', '.dev', '.org']
const domain = ref(domains[0])
</script>

<template>
  <UButtonGroup>
    <UInput v-model="value" placeholder="nuxt" aria-label="Domain name">
      <template #leading>
        <p class="text-sm text-muted">
          https://
        </p>
      </template>
    </UInput>

    <USelect v-model="domain" :items="domains" aria-label="Extension" />
  </UButtonGroup>
</template>
