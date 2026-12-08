<script setup lang="ts">
import { Field, FieldLabel, FieldDescription, FieldError } from '@nuxt/ui/field'
</script>

<template>
  <Field name="username" class="flex flex-col gap-1 w-full max-w-sm">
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
</template>
