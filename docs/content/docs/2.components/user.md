---
description: 'Display user information with name, description and avatar.'
category: data
keywords:
  - profile
  - person
  - account
links:
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/User.vue
---

## Usage

### Name

Use the `name` prop to display a name for the user.

::component-code
---
props:
  name: 'John Doe'
---
::

### Description

Use the `description` prop to display a description for the user.

::component-code
---
props:
  name: 'John Doe'
  description: 'Software Engineer'
---
::

### Avatar

Use the `avatar` prop to display an [Avatar](/docs/components/avatar) component.

::component-code
---
prettier: true
ignore:
  - name
  - description
props:
  name: 'John Doe'
  description: 'Software Engineer'
  avatar:
    src: 'https://i.pravatar.cc/150?u=john-doe'
    loading: lazy
    icon: i-lucide-image
---
::

::collapsible{name="all avatar properties"}

::component-props
---
name: Avatar
ignore:
  - size
  - as
---
::

::

### Chip

Use the `chip` prop to display a [Chip](/docs/components/chip) component.

::component-code
---
prettier: true
ignore:
  - name
  - description
  - avatar.src
items:
  chip.color:
    - primary
    - secondary
    - success
    - info
    - warning
    - error
    - neutral
  chip.position:
    - top-start
    - top-end
    - bottom-start
    - bottom-end
props:
  name: 'John Doe'
  description: 'Software Engineer'
  avatar.src: 'https://i.pravatar.cc/150?u=john-doe'
  chip:
    color: 'primary'
    position: top-end
---
::

::collapsible{name="all chip properties"}

::component-props
---
name: Chip
ignore:
  - as
  - size
  - inset
  - standalone
---
::

::

### Size

Use the `size` prop to change the size of the user avatar and text.

::component-code
---
prettier: true
ignore:
  - name
  - description
  - avatar.src
  - chip
props:
  name: 'John Doe'
  description: 'Software Engineer'
  avatar.src: 'https://i.pravatar.cc/150?u=john-doe'
  chip: true
  size: xl
---
::

### Orientation

Use the `orientation` prop to change the orientation. Defaults to `horizontal`.

::component-code
---
prettier: true
ignore:
  - avatar.src
props:
  orientation: 'vertical'
  name: 'John Doe'
  description: 'Software Engineer'
  avatar.src: 'https://i.pravatar.cc/150?u=john-doe'
---
::

### Link

You can pass any property from the [`<NuxtLink>`](https://nuxt.com/docs/api/components/nuxt-link) component such as `to`, `target`, `rel`, etc.

With `onClick` and no `to`, a `button` covers the User instead, so it can be reached with the keyboard.

::component-code
---
prettier: true
ignore:
  - name
  - description
  - avatar.src
  - target
props:
  to: 'https://github.com/benjamincanac'
  target: '_blank'
  name: 'Benjamin Canac'
  description: 'Software Engineer'
  avatar.src: 'https://github.com/benjamincanac.png'
---
::

::note
The `NuxtLink` component will inherit all other attributes you pass to the `User` component.
::

## Parts

The User renders its avatar, name and description from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/user`. Each one comes with the classes of the User theme.

::component-example
---
collapse: true
name: 'user-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `User`{lang="ts-type"} | A `div`. Takes `orientation`, `size`, `to`, `ui`, `class` and `as`. `to` only styles the parts for a link, render the link yourself. |
| `UserAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |
| `UserWrapper`{lang="ts-type"} | A `div` around the name and the description. |
| `UserName`{lang="ts-type"} | A `p`. |
| `UserDescription`{lang="ts-type"} | A `p`. |

## API

### Props

:component-props

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
