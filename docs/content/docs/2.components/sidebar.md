---
description: 'A collapsible sidebar with multiple visual variants to build a dashboard layout.'
category: layout
links:
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Sidebar.vue
---

## Usage

The Sidebar component is a standalone, fixed sidebar that pushes the page content. On desktop, it renders inline and can be collapsed; on mobile, it opens a [Dialog](/docs/components/dialog) or [Drawer](/docs/components/drawer) component.

Use the `header`, `default` and `footer` slots to customize the sidebar content. The `v-model:open` directive is viewport-aware: on desktop it controls the expanded/collapsed state, on mobile it controls the menu.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

::tip{to="/docs/components/sidebar-inset"}
Use the `SidebarInset` component to render the page beside the sidebar, with a `Navbar` component on top to toggle it.
::

### Variant

Use the `variant` prop to change the visual style of the sidebar. Defaults to `sidebar`. With `inset`, the [SidebarInset](/docs/components/sidebar-inset) boxes the page beside it.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-props-example'
overflowHidden: true
options:
  - name: 'variant'
    label: 'variant'
    items:
      - sidebar
      - floating
      - inset
    default: 'inset'
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

### Collapsible

Use the `collapsible` prop to change the collapse behavior of the sidebar. Defaults to `offcanvas`.

- `offcanvas`: The sidebar slides out of view completely.
- `icon`: The sidebar shrinks to icon-only width.
- `none`: The sidebar is not collapsible.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-props-example'
overflowHidden: true
options:
  - name: 'collapsible'
    label: 'collapsible'
    items:
      - offcanvas
      - icon
      - none
    default: 'icon'
  - name: 'variant'
    label: 'variant'
    items:
      - sidebar
      - floating
      - inset
    default: 'sidebar'
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

::tip{to="#slots"}
You can access the `state` in the slot props to customize the content of the sidebar when it is collapsed.
::

::tip{to="/docs/components/navigation-accordion#within-a-sidebar"}
A [NavigationAccordion](/docs/components/navigation-accordion) or a vertical [NavigationMenu](/docs/components/navigation-menu#within-a-sidebar) inside the Sidebar follows the `icon` collapsed state on its own, from the `data-collapsible` attribute of the Sidebar: icons with a tooltip.
::

### Side

Use the `side` prop to change the side of the sidebar. Defaults to `start`.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-props-example'
overflowHidden: true
options:
  - name: 'side'
    label: 'side'
    items:
      - start
      - end
    default: 'end'
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

### Title

Use the `title` prop to set the title of the sidebar header. On mobile, it also names the menu for screen readers. Without one, the menu is named `Navigation`, from the `sidebar.title` locale key.

::component-code
---
prettier: true
hide:
  - class
  - ui
ignore:
  - ui.container
props:
  title: Navigation
  ui:
    container: h-full
slots:
  default: |

    <Placeholder class="h-full" />
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---

:placeholder{class="h-full"}
::

### Description

Use the `description` prop to set the description of the sidebar header.

::component-code
---
prettier: true
hide:
  - class
  - ui
ignore:
  - title
  - ui.container
props:
  title: Navigation
  description: Browse your workspace
  ui:
    container: h-full
slots:
  default: |

    <Placeholder class="h-full" />
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---

:placeholder{class="h-full"}
::

### Rail

Use the `rail` prop to display a thin interactive edge on the sidebar that toggles the collapsed state on click. The rail is only rendered when `collapsible` is not `none`.

::component-code
---
prettier: true
ignore:
  - title
  - ui.container
hide:
  - ui
  - class
props:
  rail: true
  collapsible: icon
  title: Navigation
  ui:
    container: h-full
slots:
  default: |

    <Placeholder class="h-full" />
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---

:placeholder{class="h-full"}
::

### Resizable

Use the `resizable` prop to let the user drag the rail to resize the sidebar. A click on the rail still toggles it, and dragging below half the minimum width collapses it. It has no effect when `collapsible` is `none`.

::component-code
---
prettier: true
ignore:
  - title
  - ui.container
hide:
  - ui
  - class
props:
  resizable: true
  collapsible: icon
  title: Navigation
  ui.container: h-full
items:
  resizable:
    - true
    - false
slots:
  default: |

    <Placeholder class="h-full" />
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---

:placeholder{class="h-full"}
::

::tip
Pass an object to set the width range in rem, the default is `{ min: 12, max: 24 }`.
::

### Peek

Use the `v-model:peek` directive to show the collapsed sidebar over the page, here while the button that toggles it is hovered. The sidebar stays while the pointer is on it, and clicking the button keeps it open. It's also `resizable` here, so dragging its edge while it peeks keeps it open at that width.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-peek-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

::note
The sidebar peeks over the page with `z-30`. Place the button above it, with `z-40` here, so it stays in place and clickable. It only peeks on desktop, and an `offcanvas` sidebar fades in place instead of sliding.
::

### Close

Use the `close` prop to display a close button in the sidebar header. The close button is only rendered when `collapsible` is not `none`.

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
prettier: true
ignore:
  - title
  - rail
  - ui.container
hide:
  - ui
  - class
props:
  close: true
  rail: true
  collapsible: icon
  title: Navigation
  ui:
    container: h-full
items:
  close:
    - true
    - false
slots:
  default: |

    <Placeholder class="h-full" />
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---

:placeholder{class="h-full"}
::

### Close Icon

Use the `close-icon` prop to customize the close button [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

::component-code
---
prettier: true
ignore:
  - title
  - rail
  - side
  - close
  - ui.container
hide:
  - ui
  - class
props:
  close: true
  closeIcon: i-lucide-panel-right-close
  rail: true
  collapsible: icon
  side: end
  title: Navigation
  ui:
    container: h-full
items:
  close:
    - true
    - false
slots:
  default: |

    <Placeholder class="h-full" />
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---

:placeholder{class="h-full"}
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.close` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.close` key.
:::
::

### Breakpoint :badge{label="4.12+" class="align-middle"}

Use the `breakpoint` prop to change the breakpoint below which the sidebar renders as a menu. Defaults to `lg`.

```vue
<template>
  <USidebar breakpoint="xl" />
</template>
```

::note
The values follow the default Tailwind CSS breakpoints. Custom `--breakpoint-*` values are not picked up.
::

### Mode

Use the `mode` prop to change the mode of the sidebar menu on mobile. Defaults to `drawer`, from the side of the sidebar.

::component-example
---
collapse: true
iframe:
  height: 500px;
iframeMobile: true
overflowHidden: true
name: 'sidebar-mode-example'
options:
  - name: 'mode'
    label: 'mode'
    default: 'drawer'
    items:
      - dialog
      - drawer
props:
  class: 'w-full'
---
::

::tip{to="#props"}
Use the `menu` prop to customize the menu of the sidebar. It adapts to the mode you choose.
::

### Auto close

The sidebar menu closes on mobile when the route changes. Set the `auto-close` prop to `false` to keep it open.

```vue
<template>
  <USidebar :auto-close="false" />
</template>
```

## Examples

### Within a dashboard layout

Use the Sidebar with a [SidebarInset](/docs/components/sidebar-inset) and a [Navbar](/docs/components/navbar) at the top of the page to build a dashboard. Use [`useCookie`](https://nuxt.com/docs/4.x/api/composables/use-cookie) instead of `ref` to keep the sidebar state across page reloads.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-dashboard-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

::note
Below its breakpoint, the Sidebar uses `open` for its menu. In this example, only the desktop state is saved in a cookie, so a visit on mobile doesn't reset it.
::

In an app, keep the Sidebar in a layout and share its open state with the Navbar of each page with `useState`. Each page renders a single root, which fills the SidebarInset:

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
    <UNavbar v-model:open="open" title="Home" />

    <div class="flex-1 overflow-y-auto overscroll-none p-(--ui-gutter)">
      <HomeStats />
    </div>
  </div>
</template>
```

### Control open state

You can control the open state by using the `open` prop or the `v-model:open` directive. On desktop it controls the expanded/collapsed state, on mobile it opens/closes the sheet menu.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-open-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the open state of the Sidebar by pressing :kbd{value="O"}.
::

### Persist width

Bind the `width` of a `resizable` sidebar with `v-model:width` to keep it across page reloads. The value is in rem and sets the `--sidebar-width` CSS variable.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-resizable-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

::note
Use [`useCookie`](https://nuxt.com/docs/4.x/api/composables/use-cookie) instead of `useLocalStorage` so the page renders with the saved width on the server.
::

### With custom width

The sidebar width is controlled by the `--sidebar-width` CSS variable (defaults to `16rem`). The collapsed icon width is controlled by `--sidebar-width-icon` (defaults to `4rem`).

Override them globally in your CSS or per-instance with the `style` attribute.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-width-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

### With header

To position the sidebar below a [Header](/docs/components/header), customize the `gap` and `container` using the `ui` prop.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-header-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

::note
The `--ui-header-height` variable defaults to `4rem` and is used by the Header. Adjust it if your navbar uses a different height.
::

### With chat

Use the sidebar on the `end` side with [ChatMessages](/docs/components/chat-messages) and [ChatPrompt](/docs/components/chat-prompt) to create an AI chat panel.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-chat-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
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
