<script setup lang="ts">
import { Field, FieldLabel, FieldDescription, FieldError } from '@nuxt/ui/field'
</script>

<template>
  <form class="flex flex-col items-start gap-4 w-full max-w-sm" @submit.prevent>
    <Field name="username" class="flex flex-col gap-1 w-full">
      <FieldLabel>Username</FieldLabel>
      <UInput required pattern="[a-z0-9]+" placeholder="hollis" class="w-full" />
      <FieldDescription>Lowercase letters and numbers.</FieldDescription>
      <FieldError match="valueMissing">
        Choose a username.
      </FieldError>
      <FieldError match="patternMismatch">
        Use lowercase letters and numbers only.
      </FieldError>
    </Field>

    <UButton type="submit" label="Submit" />
  </form>
</template>
