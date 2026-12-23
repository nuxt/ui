<script setup lang="ts">
const countries = ref(['France', 'Japan', 'Sweden'])
const submitted = ref('')

function onSubmit(event: Event) {
  submitted.value = JSON.stringify([...new FormData(event.target as HTMLFormElement).entries()])
}
</script>

<template>
  <form class="flex flex-col gap-4 w-64" @submit.prevent="onSubmit" @reset="submitted = ''">
    <UField label="Country" description="Where we ship your order.">
      <UCombobox name="country" required :items="countries" placeholder="Select a country" class="w-full" />
    </UField>

    <UField label="Languages">
      <UCombobox name="languages" multiple :items="['English', 'French', 'Japanese']" :default-value="['French']" class="w-full" />
    </UField>

    <div class="flex gap-2">
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </div>

    <code v-if="submitted" class="text-xs text-muted">{{ submitted }}</code>
  </form>
</template>
