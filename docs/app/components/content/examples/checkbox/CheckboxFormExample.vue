<script setup lang="ts">
const submitted = ref<string>()

function onSubmit(event: Event) {
  const entries = [...new FormData(event.currentTarget as HTMLFormElement)].map(([name, value]) => `${name}=${value}`)
  submitted.value = entries.length ? entries.join('&') : 'nothing'
}
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="onSubmit">
    <UCheckbox name="terms" label="I accept the terms" required />
    <UCheckbox name="newsletter" value="weekly" label="Send me the newsletter" default-checked />

    <div class="flex gap-2">
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </div>

    <p v-if="submitted" class="text-sm text-muted">
      Submitted {{ submitted }}
    </p>
  </form>
</template>
