<script setup lang="ts">
const terms = ref(false)
const updates = ref(true)
</script>

<template>
  <div class="flex flex-col gap-6">
    <UField label="Product updates" description="A short email when we ship something new.">
      <UCheckbox v-model="updates" />
    </UField>

    <UField description="You can read them in the footer." :error="terms ? undefined : 'Accept the terms to continue.'">
      <UCheckbox v-model="terms" label="I accept the terms" />
    </UField>
  </div>
</template>
