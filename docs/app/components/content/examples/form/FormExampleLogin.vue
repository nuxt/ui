<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  email: z.email('Invalid email'),
  password: z.string('Password is required').min(8, 'Must be at least 8 characters'),
  remember: z.boolean().optional()
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  email: undefined,
  password: undefined,
  remember: false
})

const showPassword = ref(false)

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
  <div class="w-full max-w-sm space-y-6">
    <div class="text-center">
      <h2 class="text-xl font-semibold text-strong">
        Login
      </h2>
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
        <UInput
          v-model="state.password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Enter your password"
          class="w-full"
        >
          <template #trailing>
            <UButton
              :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
              :aria-pressed="showPassword"
              color="neutral"
              variant="ghost"
              @click="showPassword = !showPassword"
            />
          </template>
        </UInput>
      </UFormField>

      <UFormField name="remember">
        <UCheckbox v-model="state.remember" label="Remember me" />
      </UFormField>

      <UButton type="submit" label="Continue" block />
    </UForm>
  </div>
</template>
