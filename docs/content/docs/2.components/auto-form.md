---
title: AutoForm
description: 'A Form that renders its fields from a list or from its schema.'
category: form
keywords:
  - auth form
  - login form
  - schema form
links:
  - label: Form
    to: /docs/components/form
    icon: i-simple-icons-nuxtdotjs
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/AutoForm.vue
---

## Usage

Built on top of the [Form](/docs/components/form) component, the `AutoForm` component renders a [FormField](/docs/components/form-field) and its input for each field, then a submit button. The state is handled internally.

::component-example
---
name: 'auto-form-example'
collapse: true
---
::

### Fields

Use the `fields` prop as an array of objects with a `name` and a `type`. The `type` picks the input and the props it takes:

| `type` | Component |
| --- | --- |
| `textarea` | [Textarea](/docs/components/textarea#props) |
| `number` | [InputNumber](/docs/components/input-number#props) |
| `checkbox` | [Checkbox](/docs/components/checkbox#props) |
| `switch` | [Switch](/docs/components/switch#props) |
| `select` | [SelectMenu](/docs/components/select-menu#props) |
| `radio` | [RadioGroup](/docs/components/radio-group#props) |
| `otp` | [PinInput](/docs/components/pin-input#props) |
| Any other, `text` by default | [Input](/docs/components/input#props), `password` adds a visibility toggle |

Each field also takes the [FormField](/docs/components/form-field#props) props except `as`, `orientation`, `class` and `ui`, such as `label`, `description`, `hint`, `help` or `required`, and a `defaultValue` for the state.

::component-code
---
prettier: true
ignore:
  - fields
  - class
external:
  - fields
externalTypes:
  - AutoFormField[]
props:
  fields:
    - name: 'email'
      type: 'email'
      label: 'Email'
      placeholder: 'Enter your email'
      required: true
    - name: 'password'
      type: 'password'
      label: 'Password'
      placeholder: 'Enter your password'
      required: true
    - name: 'country'
      type: 'select'
      label: 'Country'
      placeholder: 'Select country'
      items:
        - label: 'United States'
          value: 'us'
        - label: 'France'
          value: 'fr'
        - label: 'United Kingdom'
          value: 'uk'
    - name: 'otp'
      type: 'otp'
      label: 'OTP'
      length: 6
      placeholder: '○'
    - name: 'remember'
      type: 'checkbox'
      label: 'Remember me'
      description: 'You will be logged in for 30 days.'
  class: 'max-w-sm'
---
::

### Schema

When the `schema` can describe itself as JSON Schema through [Standard JSON Schema](https://standardschema.dev/json-schema), the fields come from it and `fields` is optional:

- `title` is the label, the property name otherwise, and `description` the description.
- A property without a default and not optional is `required`, a `default` fills the state.
- An `enum` or a union of literals is a `select`, a `boolean` a `checkbox` that starts unchecked, a `number` or an `integer` a `number` with its `minimum` and `maximum`. Only an `integer` snaps to the `step`.
- A string `format` picks the input type: `email`, `uri`, `date` or `time`. A cleared optional input sets `undefined`, a nullable one `null`, numbers included.
- An object, an array or a type JSON Schema can't describe, like a date, renders nothing. Add an entry of the same `name` to `fields` and render it in its `#<name>-field` slot.

[Zod](https://zod.dev) 4.2+ and [ArkType](https://arktype.io) 2.1.28+ support it, so does [Valibot](https://valibot.dev) through `toStandardJsonSchema()` from `@valibot/to-json-schema`. With Zod, set the `title` and `description` with `.meta()`. Other schemas still validate the form, with `fields` to render it.

Pass `fields` with a schema to change what JSON Schema can't say. Each entry is merged onto the field of the same `name`, so only the fields you change need one. The schema order stays, and a `name` the schema doesn't have is added at the end:

::component-example
---
name: 'auto-form-overrides-example'
collapse: true
---
::

### Submit

Use the `submit` prop to change the submit button of the form. You can pass any property from the [Button](/docs/components/button) component such as `label`, `color`, `variant`, etc. Set it to `false` to hide it.

::component-code
---
prettier: true
ignore:
  - fields
  - class
external:
  - fields
externalTypes:
  - AutoFormField[]
props:
  fields:
    - name: 'email'
      type: 'email'
      label: 'Email'
  submit:
    label: 'Subscribe'
    color: 'neutral'
    variant: 'subtle'
  class: 'max-w-sm'
---
::

### Slots

Use the `#<name>-field` slot to replace the input of a field, and the `#<name>-label`, `#<name>-description`, `#<name>-hint`, `#<name>-help` and `#<name>-error` slots to fill its FormField. The default slot is rendered after the fields.

## Examples

### Login page

Put the title, the provider buttons and a [Separator](/docs/components/separator) above the form, and wrap them in a [PageCard](/docs/components/page-card) to display it within a `login.vue` page for example.

::component-example
---
name: 'auto-form-login-example'
collapse: true
---
::

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#attributes" target="_blank"}
This component also supports all native `<form>` HTML attributes.
::

### Slots

:component-slots

### Emits

:component-emits

### Expose

You can access the typed component instance using [`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref).

```vue
<script setup lang="ts">
const autoForm = useTemplateRef('autoForm')
</script>

<template>
  <UAutoForm ref="autoForm" />
</template>
```

This gives you access to the following (exposed) properties:

| Name | Type |
| ---- | ---- |
| `formRef`{lang="ts-type"} | `Ref<Form \| null>`{lang="ts-type"} |
| `state`{lang="ts-type"} | `Reactive<FormStateType>`{lang="ts-type"} |

## Theme

:component-theme

## Changelog

:component-changelog
