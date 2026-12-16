<script setup lang="ts">
const toast = useToast()

function onSubmit(event: Event) {
  const email = new FormData(event.currentTarget as HTMLFormElement).get('email')
  toast.add({ title: 'Subscribed', description: String(email) })
}
</script>

<template>
  <form class="flex flex-col gap-4 w-full max-w-sm" @submit.prevent="onSubmit">
    <UField label="Email" name="email" description="We'll send you a confirmation link.">
      <UInput type="email" required placeholder="hollis@example.com" class="w-full" />
    </UField>

    <UButton type="submit" label="Subscribe" class="self-start" />
  </form>
</template>
