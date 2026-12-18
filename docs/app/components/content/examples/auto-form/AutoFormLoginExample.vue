<script setup lang="ts">
import * as z from 'zod'
import type { AutoFormField, FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  email: z.email('Invalid email'),
  password: z.string('Password is required').min(8, 'Must be at least 8 characters'),
  remember: z.boolean().default(false).meta({ title: 'Remember me' })
})

type Schema = z.output<typeof schema>

const fields: AutoFormField[] = [
  { name: 'email', placeholder: 'Enter your email' },
  { name: 'password', type: 'password', placeholder: 'Enter your password', autocomplete: 'current-password' }
]

const toast = useToast()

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
  <UPageCard class="w-full max-w-md">
    <div class="space-y-6">
      <div class="flex flex-col items-center text-center">
        <UIcon name="i-lucide-lock" class="size-8 mb-2" />
        <h2 class="text-xl font-semibold text-strong">
          Welcome back!
        </h2>
        <p class="mt-1 text-muted">
          Don't have an account? <ULink to="#" class="text-primary font-medium">Sign up</ULink>.
        </p>
      </div>

      <div class="space-y-3">
        <UButton
          v-for="provider in providers"
          :key="provider.label"
          color="neutral"
          variant="subtle"
          block
          v-bind="provider"
        />
      </div>

      <USeparator label="or" />

      <UAutoForm :schema="schema" :fields="fields" @submit="onSubmit">
        <template #password-hint>
          <ULink to="#" class="text-primary font-medium" tabindex="-1">
            Forgot password?
          </ULink>
        </template>
      </UAutoForm>

      <p class="text-sm text-center text-muted">
        By signing in, you agree to our <ULink to="#" class="text-primary font-medium">Terms of Service</ULink>.
      </p>
    </div>
  </UPageCard>
</template>
