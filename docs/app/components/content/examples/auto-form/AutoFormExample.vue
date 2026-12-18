<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  name: z.string().min(2).meta({ title: 'Full name' }),
  website: z.url().optional(),
  role: z.enum(['Developer', 'Designer', 'Manager']).meta({ description: 'Shown on your profile.' }),
  yearsOfExperience: z.number().int().min(0).max(50).default(3),
  newsletter: z.boolean().default(true).meta({ title: 'Subscribe to the newsletter' })
})

type Schema = z.output<typeof schema>

const toast = useToast()

function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ title: 'Saved', description: event.data.name })
}
</script>

<template>
  <UAutoForm :schema="schema" :submit="{ label: 'Save' }" class="w-full max-w-sm" @submit="onSubmit" />
</template>
