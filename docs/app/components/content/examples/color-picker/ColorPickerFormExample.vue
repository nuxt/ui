<script setup lang="ts">
const submitted = ref<string>()

function onSubmit(event: Event) {
  submitted.value = String(new FormData(event.target as HTMLFormElement).get('brand'))
}
</script>

<template>
  <form class="flex flex-col items-center gap-4" @submit.prevent="onSubmit" @reset="submitted = undefined">
    <UField label="Brand">
      <UColorPicker name="brand" default-value="#f97316" />
    </UField>

    <div class="flex gap-2">
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </div>

    <p v-if="submitted" class="text-sm text-muted">
      Submitted {{ submitted }}
    </p>
  </form>
</template>
