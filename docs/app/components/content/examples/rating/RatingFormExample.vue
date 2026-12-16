<script setup lang="ts">
const submitted = ref<string>()

function onSubmit(event: Event) {
  submitted.value = String(new FormData(event.target as HTMLFormElement).get('score'))
}
</script>

<template>
  <form class="flex flex-col items-center gap-4" @submit.prevent="onSubmit" @reset="submitted = undefined">
    <UField label="Score">
      <URating name="score" :step="0.5" :default-value="3.5" required />
    </UField>

    <div class="flex gap-2">
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </div>

    <p v-if="submitted" class="text-sm text-muted">
      Submitted a score of {{ submitted }}
    </p>
  </form>
</template>
