---
description: Separates content horizontally or vertically.
category: element
keywords:
  - divider
  - hr
  - horizontal rule
links:
  - label: Separator
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/separator
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Separator.vue
---

## Usage

Use the Separator component as-is to separate content.

::component-code
---
class: 'p-8'
---
::

### Orientation

Use the `orientation` prop to change the orientation of the Separator. Defaults to `horizontal`.

::component-code
---
ignore:
  - class
class: 'p-8'
props:
  orientation: vertical
  class: 'h-48'
---
::

### Label

Use the `label` prop to display a label in the middle of the Separator.

::component-code
---
class: 'p-8'
props:
  label: 'Hello World'
---
::

### Position :badge{label="4.8+" class="align-text-top"}

Use the `position` prop to change the position of the content of the Separator. Defaults to `center`.

::component-code
---
ignore:
  - class
class: 'p-8'
props:
  position: start
  label: 'Hello World'
---
::

### Icon

Use the `icon` prop to display an icon in the middle of the Separator.

::component-code
---
class: 'p-8'
props:
  icon: 'i-simple-icons-nuxtdotjs'
---
::

### Avatar

Use the `avatar` prop to display an avatar in the middle of the Separator.

::component-code
---
prettier: true
class: 'p-8'
ignore:
  - avatar.loading
props:
  avatar:
    src: 'https://github.com/nuxt.png'
    loading: lazy
---
::

### Color

Use the `color` prop to change the color of the Separator. Defaults to `neutral`.

::component-code
---
class: 'p-8'
props:
  color: primary
  type: solid
---
::

### Type

Use the `type` prop to change the type of the Separator. Defaults to `solid`.

::component-code
---
class: 'p-8'
props:
  type: dashed
---
::

### Size

Use the `size` prop to change the size of the Separator. Defaults to `xs`.

::component-code
---
class: 'p-8'
props:
  size: lg
---
::

### Decorative

Use the `decorative` prop when the Separator only adds visual space. It renders with the `none` role, so screen readers skip it.

::component-code
---
class: 'p-8'
props:
  decorative: true
---
::

::note
Use the `as` prop to render the Separator as another element, like a `li` in a list. The Separator renders its lines inside it, so keep an element that holds children: a void element like `hr` can't.
::

## Parts

The Separator renders a label, an icon or an avatar from its props. To put anything else between its borders, import its parts from `@nuxt/ui/separator`. Each one comes with the classes of the Separator theme, and the root takes the props of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/separator).

::component-example
---
name: 'separator-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Separator`{lang="ts-type"} | A `div` with the `separator` role. Takes the variants, `decorative`, `ui` and `class`. |
| `SeparatorBorder`{lang="ts-type"} | A `div`, the line on each side. |
| `SeparatorContainer`{lang="ts-type"} | A `div` around the content. |
| `SeparatorLabel`{lang="ts-type"} | A `span`. |
| `SeparatorIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `SeparatorAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |

::note
The module also exports `unstyled`, the same root without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
