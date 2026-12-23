<script setup lang="ts">
const submitted = ref<string>()

function onSubmit(event: Event) {
  submitted.value = String(new FormData(event.target as HTMLFormElement).get('seats'))
}
</script>

<template>
  <form class="flex flex-col items-center gap-2" @submit.prevent="onSubmit" @reset="submitted = undefined">
    <UField label="Seats">
      <UNumberInput name="seats" :default-value="5" :min="1" :max="50" />
    </UField>

    <div class="flex gap-2">
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </div>

    <p v-if="submitted" class="text-sm text-muted">
      Submitted {{ submitted }} seats
    </p>
  </form>
</template>
