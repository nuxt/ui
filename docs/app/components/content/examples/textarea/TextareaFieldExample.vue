<script setup lang="ts">
const bio = ref('')
</script>

<template>
  <UField label="Bio" description="A few words about you." help="Markdown is supported.">
    <UTextarea v-model="bio" placeholder="I build things with Nuxt." required class="w-full" />
  </UField>
</template>
