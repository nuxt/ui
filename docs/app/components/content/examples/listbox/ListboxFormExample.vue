<script setup lang="ts">
const items = ref(['Basil', 'Extra cheese', 'Mushroom', 'Olive', 'Onion', 'Pepper'])
const submitted = ref<string>()

function onSubmit(event: Event) {
  submitted.value = new FormData(event.currentTarget as HTMLFormElement).getAll('toppings').join(', ')
}
</script>

<template>
  <div class="flex flex-col gap-4 w-56">
    <UField label="Toppings" description="Hold Shift to select a range.">
      <UListbox
        :items="items"
        name="toppings"
        form="pizza-order"
        multiple
        required
        :default-value="['Extra cheese']"
      />
    </UField>

    <form id="pizza-order" class="flex gap-2" @submit.prevent="onSubmit">
      <UButton type="submit" label="Order" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </form>

    <p v-if="submitted" class="text-sm text-muted">
      {{ submitted }}
    </p>
  </div>
</template>
