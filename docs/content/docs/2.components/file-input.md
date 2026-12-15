---
title: FileInput
description: 'An input element to upload files.'
category: form
keywords:
  - dropzone
  - drag and drop
  - file input
links:
  - label: FileInput
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/file-input
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/FileInput.vue
---

## Usage

Use the `v-model` directive to control the value of the FileInput. The value is an array of native [`File`](https://developer.mozilla.org/en-US/docs/Web/API/File) objects, with one file at most without `multiple`.

::component-code
---
ignore:
  - modelValue
  - class
external:
  - modelValue
props:
  modelValue: []
  class: 'w-96 min-h-48'
---
::

A click anywhere in the box opens the file picker. Files can also be dropped on it, or pasted while focus is inside it.

### Multiple

Use the `multiple` prop to allow multiple files to be selected. Without it, a new file replaces the current one.

::component-code
---
ignore:
  - class
props:
  multiple: true
  class: 'w-96 min-h-48'
---
::

### Dropzone

Use the `dropzone` prop to enable/disable dropping and pasting files on the box. Defaults to `true`. Pass an object to take more: `target: 'document'` takes the files dropped anywhere on the page, and `pasteTarget` the files pasted in another element, like `'#prompt'`.

::component-code
---
ignore:
  - class
props:
  dropzone: false
  class: 'w-96 min-h-48'
---
::

### Interactive

Use the `interactive` prop to enable/disable the clickable area. Defaults to `true`.

::tip{to="#with-files-bottom-slot"}
This can be useful when adding a `Button` component in the `#actions` slot that calls `open()`.
::

::component-code
---
ignore:
  - class
props:
  interactive: false
  class: 'w-96 min-h-48'
---
::

### Accept

Use the `accept` prop to specify the allowed file types. Provide [MIME types](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types), wildcards and file extensions, in a comma-separated string or an array (e.g. `['image/*', '.pdf']`). It checks the files from the picker, drops and pastes. By default, any file is accepted.

::component-code
---
ignore:
  - accept
  - class
props:
  accept: 'image/*'
  class: 'w-96 min-h-48'
---
::

### Limits

Use the `max-files` prop to limit the number of files, and the `min-size` and `max-size` props to limit the size of each one, in bytes. Files over a limit are rejected and never join the value. Use the `validate` prop for a check of your own: return a reason like `'duplicate'` to reject a file, or nothing to accept it.

::component-code
---
ignore:
  - class
props:
  multiple: true
  maxFiles: 3
  maxSize: 2000000
  class: 'w-96 min-h-48'
---
::

### Directory

Use the `directory` prop to pick a whole folder. It turns on `multiple`, and every file inside joins the value, read recursively when a folder is dropped. The `accept` and size limits still apply to each file.

::component-code
---
ignore:
  - class
props:
  directory: true
  class: 'w-96 min-h-48'
---
::

### Capture

Use the `capture` prop to open the camera on a phone, `user` for the front one and `environment` for the back one. Desktop browsers open the file picker.

::component-code
---
ignore:
  - class
props:
  accept: 'image/*'
  capture: 'environment'
  class: 'w-96 min-h-48'
---
::

### Label

Use the `label` prop to set the label of the FileInput.

::component-code
---
prettier: true
ignore:
  - class
props:
  label: 'Drop your image here'
  class: 'w-96 min-h-48'
---
::

### Description

Use the `description` prop to set the description of the FileInput.

::component-code
---
prettier: true
ignore:
  - label
  - class
props:
  label: 'Drop your image here'
  description: 'SVG, PNG, JPG or GIF (max. 2MB)'
  class: 'w-96 min-h-48'
---
::

### Icon

Use the `icon` prop to set the icon of the FileInput. Defaults to `i-lucide-upload`.

::component-code
---
prettier: true
ignore:
  - label
  - description
  - class
props:
  icon: 'i-lucide-image'
  label: 'Drop your image here'
  description: 'SVG, PNG, JPG or GIF (max. 2MB)'
  class: 'w-96 min-h-48'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.upload` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.upload` key.
:::
::

### Color

Use the `color` prop to change the color of the FileInput.

::component-code
---
prettier: true
ignore:
  - label
  - description
  - class
props:
  color: neutral
  highlight: true
  label: 'Drop your image here'
  description: 'SVG, PNG, JPG or GIF (max. 2MB)'
  class: 'w-96 min-h-48'
---
::

::note
The `highlight` prop is used here to show the focus state. It's used internally when a validation error occurs.
::

### Variant

Use the `variant` prop to change the variant of the FileInput.

::component-code
---
ignore:
  - class
props:
  variant: button
---
::

### Size

Use the `size` prop to change the size of the FileInput.

::component-code
---
prettier: true
ignore:
  - label
  - description
  - class
props:
  size: xl
  variant: area
  label: 'Drop your image here'
  description: 'SVG, PNG, JPG or GIF (max. 2MB)'
---
::

### Layout

Use the `layout` prop to change how the files are displayed in the FileInput. Defaults to `grid`.

::warning
This prop only works when `variant` is `area`.
::

::component-code
---
prettier: true
ignore:
  - label
  - description
  - multiple
  - class
  - ui.dropzone
props:
  layout: list
  multiple: true
  label: 'Drop your images here'
  description: 'SVG, PNG, JPG or GIF (max. 2MB)'
  class: 'w-96'
  ui:
    dropzone: 'min-h-48'
---
::

::tip
The grid layout hides file names and sizes by default. Set `ui.fileWrapper` to `flex` to show both. Use the `#file-name` and `#file-size` slots to customize their content.

```vue
<UFileInput layout="grid" multiple :ui="{ fileWrapper: 'flex' }" />
```
::

### Position

Use the `position` prop to change the position of the files in the FileInput. Defaults to `outside`.

::warning
This prop only works when `variant` is `area` and when `layout` is `list`.
::

::component-code
---
prettier: true
ignore:
  - label
  - description
  - multiple
  - layout
  - class
  - ui.dropzone
props:
  position: inside
  layout: list
  multiple: true
  label: 'Drop your images here'
  description: 'SVG, PNG, JPG or GIF (max. 2MB)'
  class: 'w-96'
  ui:
    dropzone: 'min-h-48'
---
::

## Examples

### With upload status

Use the file slots to display upload progress or other asynchronous states. This example keeps the progress of each file in a map keyed by the file, and simulates the upload.

::component-example
---
prettier: true
collapse: true
name: 'file-input-status-example'
---
::

### With Form validation

You can use the FileInput within a [Form](/docs/components/form) and [Field](/docs/components/field) components to handle validation and error handling.

::component-example
---
prettier: true
collapse: true
name: 'file-input-form-validation-example'
---
::

### With rejected files

Files that fail the `accept`, `max-files`, `min-size` or `max-size` checks are left out. Listen to the `reject` event to say why: each rejection has its `file` and its `reasons`, such as `file-type` or `file-too-large`. Use the `validate` prop for checks of your own, it returns the reason to reject a file.

::component-example
---
prettier: true
collapse: true
name: 'file-input-reject-example'
---
::

::note
Screen readers hear the files that were added, removed or rejected, in English. Use the `announcement` prop to write the message in the language of your app, from the `added`, `removed` and `rejected` files it receives, or return `null` to say nothing.

```vue
<template>
  <UFileInput :announcement="({ added }) => added.length ? `${added.length} fichier(s) ajouté(s).` : null" />
</template>
```
::

### With default slot

You can use the default slot to make your own FileInput component.

::component-example
---
prettier: true
collapse: true
name: 'file-input-default-slot-example'
---
::

### With files-bottom slot

You can use the `files-bottom` slot to add a [Button](/docs/components/button) under the files list to remove all files for example.

::component-example
---
prettier: true
collapse: true
name: 'file-input-files-bottom-slot-example'
---
::

::note{to="#interactive"}
The `interactive` prop is set to `false` in this example to prevent the default clickable area.
::

### With files-top slot

You can use the `files-top` slot to add a [Button](/docs/components/button) above the files list to add new files for example.

::component-example
---
prettier: true
collapse: true
name: 'file-input-files-top-slot-example'
---
::

### With a controller

Every FileInput has a controller, exposed through a template ref, to open the picker, add or remove files from other controls. Open the picker from a user action, like a click, so the browser allows it.

::component-example
---
collapse: true
name: 'file-input-controller-example'
---
::

::tip
You can also pass your own `createFileInputController()` to the `controller` prop, to share it.
::

## Parts

The FileInput renders its box and its files from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/file-input`. Each one comes with the classes of the FileInput theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/file-input) of the same name.

::component-example
---
collapse: true
name: 'file-input-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `FileInput`{lang="ts-type"} | A `div`, with the hidden file input a form submits. Takes the variants of the theme, `ui` and `class`. |
| `FileInputDropzone`{lang="ts-type"} | The box, a `div` that takes dropped and pasted files. Its border turns red while a dragged file is refused. |
| `FileInputTrigger`{lang="ts-type"} | A [Button](/docs/components/button) that opens the picker. |
| `FileInputList`{lang="ts-type"} | The files, a `div` with the `list` role. Its slot renders once for each file. |
| `FileInputItem`{lang="ts-type"} | One file. Its slot `state` has the `file` and its `index`. |
| `FileInputItemRemove`{lang="ts-type"} | A [Button](/docs/components/button) that removes its item's file. |

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` event receives the files and its `details`: the `reason`, the `added`, `removed` and `rejected` files, and a `cancel()` function to keep the current files. The `reject` event runs when files fail the checks, even when none were accepted.

| Reason | When |
| ---- | ---- |
| `picker`{lang="ts-type"} | Files were chosen in the file picker. |
| `drop`{lang="ts-type"} | Files were dropped on the box. |
| `paste`{lang="ts-type"} | Files were pasted while focus was inside the box. |
| `remove-press`{lang="ts-type"} | A remove button was pressed, or Backspace or Delete on a file. |
| `reset`{lang="ts-type"} | A form reset. |
| `imperative`{lang="ts-type"} | The controller, or `removeFile()` in the slots. |

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `inputRef`{lang="ts-type"} | `Ref<HTMLInputElement \| undefined>`{lang="ts-type"} |
| `controller`{lang="ts-type"} | `FileInputController`{lang="ts-type"}, with `getValue()`, `setValue(files)`, `addFiles(files)`, `removeFile(file)`, `clear()`, `open()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
