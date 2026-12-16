<script setup lang="ts">
const items = ref(['Standard', 'Express', 'Overnight'])
const topics = ref(['Product', 'Engineering', 'Design'])
const submitted = ref<string>()

function onSubmit(event: Event) {
  const data = new FormData(event.currentTarget as HTMLFormElement)
  submitted.value = [...data.entries()].map(([name, value]) => `${name}=${value}`).join('&')
}
</script>

<template>
  <form class="flex flex-col gap-4 w-64" @submit.prevent="onSubmit">
    <UField label="Shipping method" description="Express arrives in two business days.">
      <USelect :items="items" name="shipping" required placeholder="Select a method" class="w-full" />
    </UField>

    <UField label="Topics">
      <USelect :items="topics" name="topics" multiple :default-value="['Product']" class="w-full" />
    </UField>

    <div class="flex gap-2">
      <UButton type="submit" label="Continue" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </div>

    <p v-if="submitted" class="text-sm text-muted">
      {{ submitted }}
    </p>
  </form>
</template>
