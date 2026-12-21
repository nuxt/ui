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

::tip{to="/docs/components/sidebar#within-a-dashboard-layout"}
Check out the Sidebar dashboard layout example to build a full page with a SidebarInset and a Navbar.
::

::tip
The page around an `inset` sidebar shows through it. Give the wrapper a background, like `bg-soft`, so the boxed page stands out.
::

### Breakpoint

Use the `breakpoint` prop to match the `breakpoint` of the Sidebar. Below it, the sidebar opens as a menu and the page fills the screen. Defaults to `lg`.

```vue
<template>
  <div class="flex h-svh">
    <USidebar variant="inset" breakpoint="md" />

    <USidebarInset breakpoint="md" />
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
