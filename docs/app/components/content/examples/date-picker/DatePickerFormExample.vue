<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'

const state = reactive<{ stay: [string, string] | null }>({
  stay: null
})

const toast = useToast()

function onSubmit(event: FormSubmitEvent<typeof state>) {
  const [checkIn, checkOut] = event.data.stay ?? []
  toast.add({ title: 'Booked', description: `From ${checkIn} to ${checkOut}` })
}
</script>

<template>
  <UForm :state="state" class="flex flex-col gap-4 w-72" @submit="onSubmit">
    <UField label="Stay" name="stay" description="Pick your check-in and check-out dates.">
      <UDatePicker
        v-model="state.stay"
        mode="range"
        start-name="check-in"
        end-name="check-out"
        required
        class="w-full"
      />
    </UField>

    <UButton type="submit" label="Book" class="self-start" />
  </UForm>
</template>
