---
description: 'A component to display an empty state.'
category: data
keywords:
  - no data
  - placeholder
  - zero state
links:
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Empty.vue
---

## Usage

Use the Empty component to display a placeholder state when there is no content to show.

::code-preview

:::u-empty
---
icon: i-lucide-file
title: No projects found
description: It looks like you haven't added any projects. Create one to get started.
actions:
  - icon: i-lucide-plus
    label: Create new
  - icon: i-lucide-refresh-cw
    label: Refresh
    color: neutral
    variant: subtle
---
:::

::

### Title

Use the `title` prop to set the title of the empty state.

::component-code
---
props:
  title: No projects found
---
::

::tip
The title is rendered as an `h2` by default. Use the `as` prop with an object to change it, for example `:as="{ title: 'h3' }"`{lang="ts-type"}. You can also set the root element this way: `:as="{ root: 'section', title: 'h3' }"`{lang="ts-type"}.
::

### Description

Use the `description` prop to set the description of the empty state.

::component-code
---
prettier: true
ignore:
  - title
props:
  title: No projects found
  description: It looks like you haven't added any projects. Create one to get started.
---
::

### Icon

Use the `icon` prop to set the icon of the empty state.

::component-code
---
prettier: true
ignore:
  - title
  - description
props:
  icon: i-lucide-file
  title: No projects found
  description: It looks like you haven't added any projects. Create one to get started.
---
::

### Avatar

Use the `avatar` prop to set the avatar of the empty state.

::component-code
---
prettier: true
ignore:
  - icon
  - title
  - description
props:
  avatar.src: 'https://github.com/nuxt.png'
  title: No projects found
  description: It looks like you haven't added any projects. Create one to get started.
---
::

### Loading :badge{label="4.10+" class="align-text-top"}

Use the `loading` prop to show a loading icon in place of the icon. The layout stays identical, so you can toggle between loading and empty states without layout shifts.

::component-code
---
prettier: true
ignore:
  - icon
  - title
  - description
props:
  icon: i-lucide-file
  loading: true
  title: Loading projects
  description: Please wait while we fetch your projects.
---
::

### Loading Icon :badge{label="4.10+" class="align-text-top"}

Use the `loading-icon` prop to customize the loading icon. Defaults to `i-lucide-loader-circle`.

::component-code
---
prettier: true
ignore:
  - icon
  - title
  - description
  - loading
props:
  icon: i-lucide-file
  loading: true
  loadingIcon: 'i-lucide-loader'
  title: Loading projects
  description: Please wait while we fetch your projects.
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

### Actions

Use the `actions` prop to add some [Button](/docs/components/button) actions to the empty state.

::component-code
---
prettier: true
ignore:
  - icon
  - title
  - description
  - actions
props:
  icon: i-lucide-file
  title: No projects found
  description: It looks like you haven't added any projects. Create one to get started.
  actions:
    - icon: i-lucide-plus
      label: Create new
    - icon: i-lucide-refresh-cw
      label: Refresh
      color: neutral
      variant: subtle
---
::

### Variant

Use the `variant` prop to change the variant of the empty state.

::component-code
---
prettier: true
ignore:
  - icon
  - title
  - description
  - actions
props:
  variant: naked
  icon: i-lucide-bell
  title: No notifications
  description: You're all caught up. New notifications will appear here.
  actions:
    - icon: i-lucide-refresh-cw
      label: Refresh
      color: neutral
      variant: subtle
---
::

### Size

Use the `size` prop to change the size of the empty state.

::component-code
---
prettier: true
ignore:
  - icon
  - title
  - description
  - actions
props:
  size: xl
  icon: i-lucide-bell
  title: No notifications
  description: You're all caught up. New notifications will appear here.
  actions:
    - icon: i-lucide-refresh-cw
      label: Refresh
      color: neutral
      variant: subtle
---
::

## Examples

### With slots

Use the available slots to create a more complex empty state.

::component-example
---
collapse: true
name: 'empty-slots-example'
---
::

## Parts

The Empty renders its avatar, title, description and actions from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/empty`. Each one comes with the classes of the Empty theme.

::component-example
---
collapse: true
name: 'empty-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Empty`{lang="ts-type"} | A `div`. Takes `variant`, `size`, `loading`, `ui`, `class` and `as`. |
| `EmptyHeader`{lang="ts-type"} | A `div`. |
| `EmptyAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |
| `EmptyTitle`{lang="ts-type"} | An `h2`. Takes `as`. |
| `EmptyDescription`{lang="ts-type"} | A `div`. |
| `EmptyBody`{lang="ts-type"} | A `div`. |
| `EmptyActions`{lang="ts-type"} | A `div`. |
| `EmptyFooter`{lang="ts-type"} | A `div`. |

## API

### Props

:component-props

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
