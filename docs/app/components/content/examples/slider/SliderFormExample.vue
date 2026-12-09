<script setup lang="ts">
const submitted = ref<string>()

function onSubmit(event: Event) {
  submitted.value = String(new FormData(event.target as HTMLFormElement).get('brightness'))
}
</script>

<template>
  <form class="flex flex-col items-center gap-4 w-full" @submit.prevent="onSubmit" @reset="submitted = undefined">
    <UField label="Brightness" class="w-full">
      <USlider name="brightness" :default-value="60" />
    </UField>

    <div class="flex gap-2">
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </div>

    <p v-if="submitted" class="text-sm text-muted">
      Submitted a brightness of {{ submitted }}
    </p>
  </form>
</template>
