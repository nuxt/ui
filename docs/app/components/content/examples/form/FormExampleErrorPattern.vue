<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  email: z.email('Invalid email'),
  tags: z.array(z.string().regex(/^[a-z-]+$/, 'Lowercase letters and dashes only')).min(1, 'Please add at least one tag')
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  email: undefined,
  tags: []
})

const toast = useToast()
async function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ title: 'Success', description: 'The form has been submitted.', color: 'success' })
  console.log(event.data)
}
</script>

<template>
  <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
    <UField label="Email" name="email">
      <UInput v-model="state.email" />
    </UField>

    <UField label="Tags" name="tags" :error-pattern="/^tags\..+/">
      <UCombobox v-model="state.tags" multiple allow-custom-value placeholder="Add a tag..." />
    </UField>

    <UButton type="submit">
      Submit
    </UButton>
  </UForm>
</template>
