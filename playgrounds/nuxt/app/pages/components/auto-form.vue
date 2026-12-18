<script setup lang="ts">
import * as z from 'zod'
import type { AutoFormField, FormSubmitEvent } from '@nuxt/ui'

// 1. Login: the schema drives the fields, `fields` only adds what JSON Schema can't say
const loginSchema = z.object({
  email: z.email('Invalid email'),
  password: z.string('Password is required').min(8, 'Must be at least 8 characters'),
  remember: z.boolean().default(false).meta({ title: 'Remember me' })
})

const loginFields: AutoFormField[] = [
  { name: 'email', placeholder: 'Enter your email' },
  { name: 'password', type: 'password', placeholder: 'Enter your password', autocomplete: 'current-password' }
]

// 2. Settings: everything derived from the schema
const profileSchema = z.object({
  name: z.string().min(2).meta({ title: 'Full name' }),
  website: z.url().optional(),
  role: z.enum(['Developer', 'Designer', 'Manager']).meta({ description: 'Shown on your profile.' }),
  yearsOfExperience: z.number().int().min(0).max(50).default(3),
  newsletter: z.boolean().default(true).meta({ title: 'Subscribe to the newsletter' })
})

// 3. No JSON Schema support (plain fields list, custom `validate`)
const feedbackFields: AutoFormField[] = [
  { name: 'subject', label: 'Subject', required: true },
  { name: 'message', label: 'Message', type: 'textarea', rows: 4, required: true },
  { name: 'priority', label: 'Priority', type: 'radio', items: ['Low', 'Normal', 'High'], defaultValue: 'Normal' },
  { name: 'notify', label: 'Email me updates', type: 'switch' }
]

function validateFeedback(state: any) {
  const errors = []
  if (!state.subject) errors.push({ name: 'subject', message: 'Required' })
  if (!state.message) errors.push({ name: 'message', message: 'Required' })
  return errors
}

function onSubmit(event: FormSubmitEvent<any>) {
  console.log('Submitted', event.data)
}
</script>

<template>
  <Navbar />

  <div class="grid gap-6 lg:grid-cols-3 w-full max-w-6xl items-start">
    <UCard>
      <template #header>
        <p class="font-semibold">
          Login (schema + overrides)
        </p>
      </template>

      <UAutoForm :schema="loginSchema" :fields="loginFields" @submit="onSubmit" />
    </UCard>

    <UCard>
      <template #header>
        <p class="font-semibold">
          Profile (schema only)
        </p>
      </template>

      <UAutoForm :schema="profileSchema" :submit="{ label: 'Save' }" @submit="onSubmit" />
    </UCard>

    <UCard>
      <template #header>
        <p class="font-semibold">
          Feedback (fields only)
        </p>
      </template>

      <UAutoForm :fields="feedbackFields" :validate="validateFeedback" :submit="{ label: 'Send' }" @submit="onSubmit" />
    </UCard>
  </div>
</template>
