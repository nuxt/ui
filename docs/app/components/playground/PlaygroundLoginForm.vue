<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const toast = useToast()

const schema = z.object({
  email: z.email('Invalid email'),
  password: z.string('Password is required').min(8, 'Must be at least 8 characters')
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({ email: undefined, password: undefined })

const providers = [{
  label: 'Google',
  icon: 'i-simple-icons-google',
  onClick: () => toast.add({ title: 'Google', description: 'Login with Google' })
}, {
  label: 'GitHub',
  icon: 'i-simple-icons-github',
  onClick: () => toast.add({ title: 'GitHub', description: 'Login with GitHub' })
}]

function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ title: 'Submitted', description: event.data.email })
}
</script>

<template>
  <div class="p-6 space-y-6">
    <div class="text-center">
      <p class="text-xl font-semibold text-strong">
        Login
      </p>
      <p class="mt-1 text-muted">
        Enter your credentials to access your account.
      </p>
    </div>

    <div class="space-y-3">
      <UButton
        v-for="provider in providers"
        :key="provider.label"
        v-bind="provider"
        color="neutral"
        variant="subtle"
        block
      />
    </div>

    <USeparator label="or" />

    <UForm :schema="schema" :state="state" class="space-y-5" @submit="onSubmit">
      <UFormField label="Email" name="email" required>
        <UInput v-model="state.email" type="email" placeholder="Enter your email" class="w-full" />
      </UFormField>

      <UFormField label="Password" name="password" required>
        <UInput v-model="state.password" type="password" placeholder="Enter your password" class="w-full" />
      </UFormField>

      <UButton type="submit" label="Continue" block />
    </UForm>
  </div>
</template>
