---
title: Field
description: A wrapper for form elements that provides validation and error handling.
category: form
keywords:
  - field wrapper
  - form label
links:
  - label: Field
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/field
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Field.vue
---

## Usage

Wrap any form component with a Field. Used in a [Form](/docs/components/form), it provides validation and error handling.

### Label

Use the `label` prop to set the label for the form control.

::component-code
---
prettier: true
props:
  label: Email
slots:
  default: |

    <UInput placeholder="Enter your email" />
---

:u-input{placeholder="Enter your email"}
::

::note
The Field finds the control inside it and wires its `id`, the label's `for` and the control's `aria-describedby`. A control without an `id` gets one.
::

Set `required` on the control and the Field marks the label with an asterisk, which stays out of its accessible name.

::component-code
---
prettier: true
ignore:
  - label
props:
  label: Email
slots:
  default: |

    <UInput placeholder="Enter your email" required />
---

:u-input{placeholder="Enter your email" required}
::

### Description

Use the `description` prop to provide additional information below the label.

::component-code
---
prettier: true
ignore:
  - label
props:
  label: Email
  description: We'll never share your email with anyone else.
slots:
  default: |

    <UInput placeholder="Enter your email" class="w-full" />
---

:u-input{placeholder="Enter your email" class="w-full"}
::

### Hint

Use the `hint` prop to display a hint message next to the label.

::component-code
---
prettier: true
ignore:
  - label
props:
  label: Email
  hint: Optional
slots:
  default: |

    <UInput placeholder="Enter your email" />
---

:u-input{placeholder="Enter your email"}
::

### Help

Use the `help` prop to display a help message below the form control. When used together with the `error` prop, the `error` prop takes precedence.

::component-code
---
prettier: true
ignore:
  - label
props:
  label: Email
  help: Please enter a valid email address.
slots:
  default: |

    <UInput placeholder="Enter your email" class="w-full" />
---

:u-input{placeholder="Enter your email" class="w-full"}
::

### Error

Use the `error` prop to display an error message below the form control. When used together with the `help` prop, the `error` prop takes precedence.

When used inside a [Form](/docs/components/form), this is automatically set when a validation error occurs.

::component-code
---
prettier: true
ignore:
  - label
props:
  label: Email
  error: Please enter a valid email address.
slots:
  default: |

    <UInput placeholder="Enter your email" class="w-full" />
---

:u-input{placeholder="Enter your email" class="w-full"}
::

::tip{to="/docs/getting-started/theme/design-system#configure-colors"}
This sets the `color` to `error` on the form control. Change what `error` looks like in your CSS with the `@nuxt/ui/colors` plugin.
::

Set `error` to `true` to mark the field invalid without a message, or to `false` to hide every error, the browser's included.

### Error Pattern

Use the `error-pattern` prop to match form errors with a regular expression. This is especially relevant for components with array values like a [Combobox](/docs/components/combobox) with `multiple`, where errors include array indices in their name (like `tags.0`).

::tip{to="/docs/components/form#error-reporting"}
See an example of using `error-pattern` within a Form.
::

### Size

Use the `size` prop to change the size of the Field, the `size` is proxied to the form control.

::component-code
---
prettier: true
ignore:
  - label
  - description
  - hint
  - help
props:
  label: Email
  description: We'll never share your email with anyone else.
  hint: Optional
  help: Please enter a valid email address.
  size: xl
slots:
  default: |

    <UInput placeholder="Enter your email" class="w-full" />
---

:u-input{placeholder="Enter your email" class="w-full"}
::

### Orientation :badge{label="4.3+" class="align-middle"}

Use the `orientation` prop to change the layout of the Field. Defaults to `vertical`.

::component-code
---
prettier: true
ignore:
  - label
  - class
props:
  orientation: horizontal
  label: Email
  help: Please enter a valid email address.
  class: w-72
slots:
  default: |

    <UInput placeholder="Enter your email" class="w-full" />
---

:u-input{placeholder="Enter your email" class="w-full"}
::

### Disabled

Use the `disabled` prop to disable the control inside the Field and dim its label, description, hint, help and error. Every part of the Field gets a `data-disabled` attribute.

::component-code
---
prettier: true
ignore:
  - label
props:
  label: Email
  disabled: true
slots:
  default: |

    <UInput placeholder="Enter your email" />
---

:u-input{placeholder="Enter your email"}
::

## Examples

### Native validation

The Field shows the browser's validation of its control: `required`, `type="email"`, `pattern` and the other native constraints. The error appears after a submit attempt and updates as the value changes, and the first invalid control takes the focus. Inside a [Form](/docs/components/form), it runs before the Form's own validation.

::component-example
---
name: 'field-validation-example'
---
::

### Character count

Keep the text in a ref and show its length in the description. Set `maxlength` on the control to enforce the limit.

::component-example
---
name: 'field-character-count-example'
---
::

### With the field state

The slots receive the `state` of the Field: `invalid`, `valid`, `focused`, `required` and `disabled`. `invalid` and `valid` follow the browser's validation once a submit has shown it. Here the description changes once the username is valid. In the default slot, `disabled` includes the `disabled` of the form, so a control of your own can follow it.

::component-example
---
name: 'field-state-example'
---
::

### With a native select

Use the `FieldControl` part of `@nuxt/ui/field` for a control Nuxt UI doesn't ship, like a native `select`. Its `#render` slot binds the `id`, the ARIA attributes and the `name` to what you render, so the Field labels, describes and validates it.

::component-example
---
name: 'field-control-example'
---
::

### With a control of your own

A component of your own joins the Field around it through `useFieldControl` from `@nuxt/ui/field`. Outside a Field it returns `null`. Inside one, `props()` merges the `id`, the ARIA attributes, `disabled` and the data attributes of the Field into the props of your control. Call it while rendering, so the control follows the Field.

```vue [PhoneInput.vue]
<script setup lang="ts">
import { useFieldControl } from '@nuxt/ui/field'

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const field = useFieldControl()

const input = () => ({ type: 'tel', autocomplete: 'tel', name: field?.name(), ...attrs })
</script>

<template>
  <input v-bind="field ? field.props(input()) : input()">
</template>
```

```vue
<template>
  <UField label="Phone">
    <PhoneInput required />
  </UField>
</template>
```

### Field set

Group related fields under a legend with the `FieldSet`, `FieldLegend` and `FieldGroup` parts. The set is a native `fieldset`: its legend names the group, a description right inside it describes the group, and `disabled` disables every field in it.

::component-example
---
collapse: true
name: 'field-set-example'
---
::

::note
The `FieldGroup` part stacks the fields of a set. It is not the [ButtonGroup](/docs/components/button-group) component, which joins controls into one.
::

## Parts

The Field renders its label, descriptions and error from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/field`. Each one comes with the classes of the Field theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/field) of the same name.

::component-example
---
collapse: true
name: 'field-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Field`{lang="ts-type"} | The root, a `div` that stacks its parts with a gap, side by side when `horizontal`. Takes `size`, `orientation`, `ui` and `class`. |
| `FieldLabel`{lang="ts-type"} | The `label` of the control. |
| `FieldDescription`{lang="ts-type"} | A text the control is described by. The Field renders its `description`, `hint` and `help` with it. |
| `FieldError`{lang="ts-type"} | The error, shown while the field is invalid. `match` picks the native validity it shows for, like `valueMissing`. |
| `FieldControl`{lang="ts-type"} | A native `input`, when you have no control component. |
| `FieldSet`{lang="ts-type"}, `FieldLegend`{lang="ts-type"}, `FieldGroup`{lang="ts-type"} | A `fieldset`, its `legend` and a column of fields. |

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

## Theme

Every part of the Field gets the same state attributes: `data-invalid` and `data-valid` once validated, `data-focused`, `data-required` and `data-disabled`. A label can turn red with its control, like with `data-invalid:text-error` on the `label` slot.

:component-theme

## Changelog

:component-changelog
