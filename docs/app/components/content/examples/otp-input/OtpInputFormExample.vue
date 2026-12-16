<script setup lang="ts">
const submitted = ref<string>()

function onSubmit(event: Event) {
  submitted.value = [...new FormData(event.currentTarget as HTMLFormElement)].map(([name, value]) => `${name}=${value}`).join('&')
}
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="onSubmit" @reset="submitted = undefined">
    <UField label="Verification code">
      <UOtpInput name="code" required />
    </UField>

    <div class="flex gap-2">
      <UButton type="submit" label="Verify" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </div>

    <p v-if="submitted" class="text-sm text-muted">
      Submitted {{ submitted }}
    </p>
  </form>
</template>
