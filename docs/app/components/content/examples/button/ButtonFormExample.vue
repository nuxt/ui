<script setup lang="ts">
const email = ref('ada@example.com')
const toast = useToast()

function onSubmit() {
  toast.add({ title: 'Subscribed', description: email.value })
}

function onReset() {
  email.value = 'ada@example.com'
}
</script>

<template>
  <form class="flex items-center gap-2" @submit.prevent="onSubmit" @reset.prevent="onReset">
    <UInput v-model="email" name="email" type="email" aria-label="Email" />

    <UButton type="submit">
      Subscribe
    </UButton>
    <UButton type="reset" color="neutral" variant="outline">
      Reset
    </UButton>
  </form>
</template>
