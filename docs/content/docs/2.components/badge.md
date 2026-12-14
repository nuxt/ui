---
description: A short text to represent a status or a category.
category: element
keywords:
  - tag
  - pill
  - label
links:
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Badge.vue
---

## Usage

Use the default slot to set the label of the Badge.

::component-code
---
slots:
  default: Badge
---
::

### Label

Use the `label` prop to set the label of the Badge.

::component-code
---
props:
  label: Badge
---
::

### Color

Use the `color` prop to change the color of the Badge.

::component-code
---
props:
  color: neutral
slots:
  default: Badge
---
::

### Variant

Use the `variant` props to change the variant of the Badge.

::component-code
---
props:
  color: neutral
  variant: outline
slots:
  default: Badge
---
::

### Size

Use the `size` prop to change the size of the Badge.

::component-code
---
props:
  size: xl
slots:
  default: Badge
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the Badge.

::component-code
---
props:
  icon: i-lucide-rocket
  size: md
  color: primary
  variant: solid
slots:
  default: Badge
---
::

Use the `leading` and `trailing` props to set the icon position or the `leading-icon` and `trailing-icon` props to set a different icon for each position.

::component-code
---
props:
  trailingIcon: i-lucide-arrow-right
  size: md
slots:
  default: Badge
---
::

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the Badge.

::component-code
---
prettier: true
ignore:
  - avatar.loading
props:
  avatar:
    src: 'https://github.com/nuxt.png'
    loading: lazy
  size: md
  color: neutral
  variant: outline
slots:
  default: |

    Badge
---
::

## Examples

### `class` prop

Use the `class` prop to override the base styles of the Badge.

::component-code
---
props:
  class: 'font-bold rounded-full'
slots:
  default: Badge
---
::

## Parts

The Badge renders its icons, avatar and label from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/badge`. Each one comes with the classes of the Badge theme.

::component-example
---
collapse: true
name: 'badge-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Badge`{lang="ts-type"} | A `span`. Takes `color`, `variant`, `size`, `square`, `ui`, `class` and `as`. Like the Badge, it takes its size from a [ButtonGroup](/docs/components/button-group) around it. |
| `BadgeLabel`{lang="ts-type"} | A `span`. |
| `BadgeLeadingIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `BadgeLeadingAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |
| `BadgeTrailingIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |

## API

### Props

:component-props

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
