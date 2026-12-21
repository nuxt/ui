---
description: 'A bar with a title and actions at the top of a page or a panel.'
category: layout
links:
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Navbar.vue
---

## Usage

The Navbar component is a bar the height of the header, with a border at the bottom. It shows a title and toggles a [Sidebar](/docs/components/sidebar) component. Use it at the top of a page in a [SidebarInset](/docs/components/sidebar-inset), or at the top of each panel when a page has several.

Use the `start`, `default` and `end` slots to customize the navbar.

::component-example
---
prettier: true
name: 'navbar-example'
class: '!px-0 !pt-0'
props:
  class: 'w-full'
---
::

::note
In this example, we use the [Tabs](/docs/components/tabs) component in the `end` slot to display some tabs.
::

### Title

Use the `title` prop to set the title of the navbar.

::component-code
---
prettier: true
hide:
  - class
props:
  title: 'Dashboard'
  class: 'w-full'
class: '!px-0 !pt-0'
---
::

::tip
The title is rendered as an `h1` by default. Use the `as` prop with an object to change it, for example `:as="{ title: 'h2' }"`{lang="ts-type"}. You can also set the root element this way: `:as="{ root: 'header', title: 'h2' }"`{lang="ts-type"}.
::

### Icon

Use the `icon` prop to set the icon of the navbar.

::component-code
---
prettier: true
hide:
  - class
ignore:
  - title
props:
  title: 'Dashboard'
  icon: 'i-lucide-house'
  class: 'w-full'
class: '!px-0 !pt-0'
---
::

### Toggle

Bind `v-model:open` to the same ref as the Sidebar to display a button that toggles it. On desktop it collapses the sidebar, below its breakpoint it opens the menu.

::component-example
---
collapse: true
prettier: true
name: 'navbar-toggle-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

Use the `toggle` prop to customize the button. You can pass any property from the [Button](/docs/components/button) component, or `false` to hide it.

::component-code
---
prettier: true
hide:
  - class
ignore:
  - title
  - open
props:
  title: 'Dashboard'
  open: true
  toggle:
    color: 'primary'
    variant: 'subtle'
  class: 'w-full'
class: '!px-0 !pt-0'
---
::

### Toggle Side

Use the `toggle-side` prop to change the side of the toggle button. Defaults to `start`. The icon points to that side and follows the writing direction, so set it to `end` with a Sidebar on the `end` side.

::component-code
---
prettier: true
hide:
  - class
ignore:
  - title
  - open
props:
  title: 'Dashboard'
  open: true
  toggleSide: 'end'
  class: 'w-full'
class: '!px-0 !pt-0'
---
::

## Examples

### Within a layout

Use the Navbar component at the top of each page in a [SidebarInset](/docs/components/sidebar-inset), and share the open state of the [Sidebar](/docs/components/sidebar) with `useState`:

```vue [layouts/dashboard.vue]
<script setup lang="ts">
const open = useState('sidebar-open', () => true)
</script>

<template>
  <div class="flex h-svh overflow-hidden">
    <USidebar v-model:open="open" collapsible="icon" />

    <USidebarInset>
      <slot />
    </USidebarInset>
  </div>
</template>
```

```vue [pages/index.vue]
<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
})

const open = useState<boolean>('sidebar-open')
</script>

<template>
  <div class="flex flex-col flex-1 min-h-0">
    <UNavbar v-model:open="open" title="Home">
      <template #end>
        <UButton icon="i-lucide-plus" label="New" />
      </template>
    </UNavbar>

    <div class="flex-1 overflow-y-auto overscroll-none p-(--ui-gutter)">
      <HomeStats />
    </div>
  </div>
</template>
```

## API

### Props

:component-props

### Emits

:component-emits

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
