---
title: SidebarInset
description: 'The main content beside a Sidebar that follows its variant and collapsed state.'
category: layout
links:
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/SidebarInset.vue
---

## Usage

The SidebarInset component renders a `<main>` element right after a [Sidebar](/docs/components/sidebar) component. It fills the space the sidebar leaves and, with the `inset` variant, boxes the page with a margin, a border and a shadow, whether the sidebar is expanded or collapsed.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-inset-example'
overflowHidden: true
options:
  - name: 'variant'
    label: 'variant'
    items:
      - sidebar
      - floating
      - inset
    default: 'inset'
  - name: 'collapsible'
    label: 'collapsible'
    items:
      - offcanvas
      - icon
    default: 'icon'
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

::note
The SidebarInset reads the Sidebar before it in the DOM. For a sidebar on the end side, keep the Sidebar first and reverse the row with `flex-row-reverse`.
::

::tip
The page around an `inset` sidebar shows through it. Give the wrapper a background, like `bg-soft`, so the boxed page stands out.
::

### Breakpoint

Use the `breakpoint` prop to match the `breakpoint` of the Sidebar. Below it, the sidebar opens as a menu and the page fills the screen. Defaults to `lg`.

```vue
<template>
  <div class="fixed inset-0 flex">
    <USidebar variant="inset" breakpoint="md" />

    <USidebarInset breakpoint="md" />
  </div>
</template>
```

## Examples

### Within a layout

Use the SidebarInset component with the [Navbar](/docs/components/navbar) component in a layout, and share the open state of the sidebar with `useState`:

```vue [layouts/dashboard.vue]
<script setup lang="ts">
const open = useState('sidebar-open', () => true)
</script>

<template>
  <div class="fixed inset-0 flex overflow-hidden">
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
    <UNavbar v-model:open="open" title="Home" />

    <div class="flex-1 overflow-y-auto p-(--ui-gutter)">
      <HomeStats />
    </div>
  </div>
</template>
```

## API

### Props

:component-props

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
