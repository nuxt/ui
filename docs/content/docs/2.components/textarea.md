---
description: A textarea element to input multi-line text.
category: form
keywords:
  - multiline
links:
  - label: Textarea
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/textarea
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Textarea.vue
---

## Usage

Use the `v-model` directive to control the value of the Textarea.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: ''
---
::

Use the `default-value` prop to set the initial value when you do not need to control its state. A form reset restores it.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: 'Nuxt UI'
---
::

### Rows

Use the `rows` prop to set the number of rows. Defaults to `3`.

::component-code
---
props:
  rows: 12
---
::

### Placeholder

Use the `placeholder` prop to set a placeholder text.

::component-code
---
props:
  placeholder: 'Type something...'
---
::

### Auto Resize

Use the `auto-resize` prop to grow and shrink the Textarea with its text. It never gets shorter than `rows`.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 'This is a long text that will resize the height of the Textarea.'
  autoResize: true
---
::

Use the `maxrows` prop to set the maximum number of rows. Past it, the Textarea scrolls.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 'This is a long text that will resize the height of the Textarea with a maximum of 4 rows.'
  maxrows: 4
  autoResize: true
---
::

### Submit Shortcut

Use the `submit-shortcut` prop to submit with the keyboard: `enter`, with :kbd{value="shift"} :kbd{value="enter"} for a new line, or `mod+enter`. The `@submit` listener receives the text. Without a listener, the shortcut submits the form the Textarea is in.

::component-example
---
name: 'textarea-submit-shortcut-example'
---
::

### Color

Use the `color` prop to change the ring color when the Textarea is focused.

::component-code
---
ignore:
  - placeholder
props:
  color: neutral
  highlight: true
  placeholder: 'Type something...'
---
::

::note
The `highlight` prop is used here to show the focus state. It's used internally when a validation error occurs.
::

### Variant

Use the `variant` prop to change the variant of the Textarea.

::component-code
---
ignore:
  - placeholder
props:
  color: neutral
  variant: subtle
  highlight: false
  placeholder: 'Type something...'
---
::

### Size

Use the `size` prop to change the size of the Textarea.

::component-code
---
ignore:
  - placeholder
props:
  size: xl
  placeholder: 'Type something...'
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the Textarea.

::component-code
---
prettier: true
ignore:
  - placeholder
props:
  icon: 'i-lucide-search'
  size: md
  variant: outline
  placeholder: 'Search...'
  rows: 1
---
::

Use the `leading` and `trailing` props to set the icon position or the `leading-icon` and `trailing-icon` props to set a different icon for each position.

::component-code
---
prettier: true
ignore:
  - placeholder
props:
  trailingIcon: i-lucide-at-sign
  placeholder: 'Enter your email'
  size: md
  rows: 1
---
::

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the Textarea.

::component-code
---
prettier: true
ignore:
  - placeholder
  - avatar.loading
props:
  avatar:
    src: 'https://github.com/nuxt.png'
    loading: lazy
  size: md
  variant: outline
  placeholder: 'Search...'
  rows: 1
---
::

### Loading

Use the `loading` prop to show a loading icon on the Textarea.

::component-code
---
ignore:
  - placeholder
props:
  loading: true
  trailing: false
  placeholder: 'Search...'
  rows: 1
---
::

### Loading Icon

Use the `loading-icon` prop to customize the loading icon. Defaults to `i-lucide-loader-circle`.

::component-code
---
ignore:
  - placeholder
props:
  loading: true
  loadingIcon: 'i-lucide-loader'
  placeholder: 'Search...'
  rows: 1
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.loading` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.loading` key.
:::
::

### Disabled

Use the `disabled` prop to disable the Textarea.

::component-code
---
ignore:
  - placeholder
props:
  disabled: true
  placeholder: 'Type something...'
---
::

### Read-only

Use the `read-only` prop to make the Textarea read-only. It can still be focused, selected and submitted.

::component-code
---
ignore:
  - defaultValue
props:
  readOnly: true
  defaultValue: 'This text can be selected but not changed.'
---
::

## Examples

### Within a Field

You can use the Textarea within a [Field](/docs/components/field) component to display a label, help text, required indicator, etc. The Field labels and describes the Textarea. Set `required` on the Textarea: the Field reads it from there.

::component-example
---
name: 'textarea-field-example'
---
::

### Control the value

Use the `v-model` directive or the `model-value` prop to control the value. The `value-change` event receives the new text and its `details`, with the `reason` of the change. Call `details.cancel()` to keep the current text. Here `maxlength` caps the text and a count shows what's left.

::component-example
---
name: 'textarea-value-change-example'
---
::

### With a controller

Every Textarea has a controller, exposed through a template ref, to change or focus it from other controls. `setValue()` sets the text as if the user typed it and `clear()` empties it. You can also pass your own `createInputController()` to the `controller` prop, here to empty the Textarea once the form is sent.

::component-example
---
collapse: true
name: 'textarea-controller-example'
---
::

Inside a [Form](/docs/components/form), a value set through the controller, by your code or by an agent, is validated right away.

## Parts

To arrange the DOM yourself, import the parts of the Textarea from `@nuxt/ui/textarea`. Each one comes with the classes of the Textarea theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/textarea) of the same name.

::component-example
---
name: 'textarea-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `TextareaGroup`{lang="ts-type"} | The box, UI SDK's `InputGroup`. A press on its text or icons focuses the textarea. Takes the variants of the theme, `ui` and `class`. |
| `Textarea`{lang="ts-type"} | The native `textarea`. Give it the accessible name. |
| `TextareaLeading`{lang="ts-type"}, `TextareaTrailing`{lang="ts-type"} | A `span` before or after the textarea in the box. |

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea#attributes" target="_blank"}
This component also supports all native `<textarea>` HTML attributes.
::

### Slots

:component-slots

### Emits

:component-emits

The `value-change` event receives the text and its `details`: the `reason` (`input-change`, `reset` or `imperative`), the DOM `event` and a `cancel()` function.

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `textareaRef`{lang="ts-type"} | `Ref<HTMLTextAreaElement \| undefined>`{lang="ts-type"} |
| `controller`{lang="ts-type"} | `InputController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `clear()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
