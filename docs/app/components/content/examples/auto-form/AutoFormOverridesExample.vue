<script setup lang="ts">
import * as z from 'zod'
import type { AutoFormField, FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  email: z.email('Invalid email'),
  password: z.string('Password is required').min(8, 'Must be at least 8 characters'),
  plan: z.enum(['Free', 'Pro', 'Team']).default('Free')
})

type Schema = z.output<typeof schema>

const fields: AutoFormField[] = [
  { name: 'email', placeholder: 'you@example.com' },
  { name: 'password', type: 'password', placeholder: 'At least 8 characters' },
  { name: 'plan', type: 'radio', orientation: 'horizontal' }
]

const toast = useToast()

function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ title: 'Signed up', description: event.data.email })
}
</script>

<template>
  <UAutoForm :schema="schema" :fields="fields" class="w-full max-w-sm" @submit="onSubmit" />
</template>
