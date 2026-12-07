<script setup lang="ts">
const fruits = ref(['Apple', 'Apricot', 'Banana', 'Cherry', 'Mango', 'Peach', 'Pear'])
const submitted = ref('')

function onSubmit(event: Event) {
  submitted.value = JSON.stringify([...new FormData(event.target as HTMLFormElement).entries()])
}
</script>

<template>
  <form class="flex flex-col gap-4 w-64" @submit.prevent="onSubmit" @reset="submitted = ''">
    <UField label="Fruit" description="Any fruit, listed or not." required>
      <UAutocomplete name="fruit" required default-value="Apple" :items="fruits" class="w-full" />
    </UField>

    <div class="flex gap-2">
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </div>

    <code v-if="submitted" class="text-xs text-muted">{{ submitted }}</code>
  </form>
</template>
