# Forms

## Basic pattern

Nuxt UI forms use `UForm` + `UField` + Standard Schema validation (Zod, Valibot, Yup, or Joi).

```vue
<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  email: z.email('Invalid email'),
  password: z.string().min(8, 'Min 8 characters')
})

type Schema = z.output<typeof schema>
const state = reactive<Partial<Schema>>({ email: '', password: '' })

function onSubmit(event: FormSubmitEvent<Schema>) {
  // UForm validates before emitting @submit — access validated data via event.data
}
</script>

<template>
  <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
    <UField name="email" label="Email">
      <UInput v-model="state.email" type="email" placeholder="you@example.com" required />
    </UField>

    <UField name="password" label="Password">
      <UPasswordInput v-model="state.password" placeholder="Min 8 characters" required />
    </UField>

    <UButton type="submit" label="Sign in" />
  </UForm>
</template>
```

## Key rules

- Always use `UField` around inputs — it connects the label, description and validation errors via the `name` prop
- The `name` prop on `UField` must match the schema field name exactly
- Put `required` on the control, not the field. Inside a `UForm`, a `required` control blocks the submit with the browser's message before the schema runs
- An empty value is `null`, not `undefined`: use `.nullable()` in the schema for optional selects
- Use `reactive<Partial<Schema>>({})` for state — `Partial` allows empty initial values
- `@submit` only fires when validation passes
- A `<UButton type="reset">` puts each control back to its `default-value` and clears the errors, without validating. To reset from code, set the state back and call `form.clear()`
- With `v-model`, a state value set back to `undefined` empties the control
- For nested objects, use dot notation: `name="address.city"`

## UField props

| Prop | Purpose |
|---|---|
| `name` | Links to schema field for validation errors |
| `label` | Visible label text |
| `description` | Help text below the label |
| `help` | Help text below the input |
| `hint` | Hint text at the end of the label (e.g., "Optional") |
| `orientation` | `horizontal` puts the label and the input side by side |
| `size` | Inherits to child input |

## Field layout patterns

### Vertical stack (default)

```vue
<UForm :schema="schema" :state="state" class="space-y-4">
  <UField name="name" label="Name">
    <UInput v-model="state.name" />
  </UField>
  <UField name="email" label="Email">
    <UInput v-model="state.email" />
  </UField>
</UForm>
```

### Inline fields with UButtonGroup

```vue
<UButtonGroup>
  <UField name="firstName" label="First name">
    <UInput v-model="state.firstName" />
  </UField>
  <UField name="lastName" label="Last name">
    <UInput v-model="state.lastName" />
  </UField>
</UButtonGroup>
```

### Grid layout

```vue
<UForm :schema="schema" :state="state" class="grid grid-cols-2 gap-4">
  <UField name="firstName" label="First name">
    <UInput v-model="state.firstName" />
  </UField>
  <UField name="lastName" label="Last name">
    <UInput v-model="state.lastName" />
  </UField>
  <UField name="email" label="Email" class="col-span-2">
    <UInput v-model="state.email" type="email" />
  </UField>
</UForm>
```

## Common field patterns

### Select

```vue
<UField name="role" label="Role">
  <USelect v-model="state.role" :items="['Admin', 'Editor', 'Viewer']" placeholder="Choose role" />
</UField>
```

### Checkbox

```vue
<UField name="terms">
  <UCheckbox v-model="state.terms" label="I agree to the terms and conditions" />
</UField>
```

### Radio group

```vue
<UField name="plan" label="Plan">
  <URadioGroup
    v-model="state.plan"
    :items="[
      { label: 'Free', value: 'free', description: 'For personal projects' },
      { label: 'Pro', value: 'pro', description: 'For teams' }
    ]"
  />
</UField>
```

### Switch

```vue
<UField name="notifications" label="Email notifications">
  <USwitch v-model="state.notifications" />
</UField>
```

### Textarea

```vue
<UField name="bio" label="Bio" description="Brief description for your profile.">
  <UTextarea v-model="state.bio" :rows="3" auto-resize :maxrows="6" />
</UField>
```

### File upload

The value is always a `File[]`, so validate it with `z.array(z.instanceof(File))`.

```vue
<UField name="avatar" label="Avatar">
  <UFileInput v-model="state.avatar" accept="image/*" />
</UField>

<!-- Or as a drop area -->
<UField name="documents" label="Documents">
  <UFileInput v-model="state.documents" multiple variant="area" />
</UField>
```

### Date

Dates are ISO strings like `'2026-12-14'`, and a range is a `[start, end]` tuple.

```vue
<UField name="date" label="Date">
  <UDatePicker v-model="state.date" />
</UField>

<!-- Date range -->
<UField name="dateRange" label="Date range">
  <UDatePicker v-model="state.dateRange" mode="range" />
</UField>
```

## Programmatic validation

```vue
<script setup lang="ts">
const form = useTemplateRef('form')

async function validateAndSubmit() {
  const result = await form.value?.validate({ silent: true })
  if (result) {
    // valid — submit
  }
}

async function validateEmail() {
  await form.value?.validate({ name: 'email', silent: true })
}

function setServerError() {
  form.value?.setErrors([
    { name: 'email', message: 'Email already taken' }
  ])
}

function resetErrors() {
  form.value?.clear()
}
</script>

<template>
  <UForm ref="form" :schema="schema" :state="state" @submit="onSubmit">
    <!-- fields -->
  </UForm>
</template>
```

By default, `validate()` throws a `FormValidationException` when validation fails. Pass `{ silent: true }` when you want it to return `false` instead. Use `clear()` to remove validation errors.

## Form in a dialog

Use `#footer="{ close }"` scoped slot for cancel/submit actions. Wrap the dialog body in `UForm` with a `type="submit"` button in the footer so validation runs on submit.

```vue
<UDialog v-model:open="isOpen" title="Edit profile" description="Update your information." :ui="{ footer: 'justify-end' }">
  <template #body>
    <UForm id="profile-form" :schema="schema" :state="state" class="space-y-4" @submit="onSave">
      <UField name="name" label="Name">
        <UInput v-model="state.name" />
      </UField>
      <UField name="email" label="Email">
        <UInput v-model="state.email" type="email" />
      </UField>
    </UForm>
  </template>
  <template #footer="{ close }">
    <UButton label="Cancel" color="neutral" variant="outline" @click="close" />
    <UButton type="submit" form="profile-form" label="Save" />
  </template>
</UDialog>
```
