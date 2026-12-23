---
title: NavigationMenu
description: A list of links that can be displayed horizontally or vertically, with panels of links that open on hover.
category: navigation
keywords:
  - navbar
  - menubar
  - mega menu
  - sidebar navigation
links:
  - label: NavigationMenu
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/navigation-menu
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/NavigationMenu.vue
---

## Usage

Use the NavigationMenu component to display a list of links. An item with `children` opens a panel of links, on hover or on press.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
        - label: 'Icons'
          icon: 'i-lucide-smile'
          description: 'You have nothing to do, @nuxt/icon will handle it automatically.'
        - label: 'Colors'
          icon: 'i-lucide-swatch-book'
          description: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
    - label: Composables
      icon: i-lucide-database
      to: /docs/composables
      children:
        - label: defineShortcuts
          icon: i-lucide-file-text
          description: Define shortcuts for your application.
          to: /docs/composables/define-shortcuts
        - label: useOverlay
          icon: i-lucide-file-text
          description: Display a modal/slideover within your application.
          to: /docs/composables/use-overlay
        - label: useToast
          icon: i-lucide-file-text
          description: Display a toast within your application.
          to: /docs/composables/use-toast
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
        - label: NavigationMenu
          icon: i-lucide-file-text
          description: Display a list of links.
          to: /docs/components/navigation-menu
        - label: Pagination
          icon: i-lucide-file-text
          description: Display a list of pages.
          to: /docs/components/pagination
    - label: GitHub
      icon: i-simple-icons-github
      badge: 6k
      to: https://github.com/nuxt/ui
      target: _blank
    - label: Help
      icon: i-lucide-circle-help
      disabled: true
  class: 'w-full justify-center'
---
::

::tip{to="/docs/components/navigation-accordion"}
To show the children of an item below it, like a docs sidebar, use the [NavigationAccordion](/docs/components/navigation-accordion) component. It takes the same items.
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `label?: string`{lang="ts-type"}
- `value?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `mirror?: boolean`{lang="ts-type"}
- `avatar?: AvatarProps`{lang="ts-type"}
- `badge?: string | number | BadgeProps`{lang="ts-type"}
- [`chip?: boolean | ChipProps`{lang="ts-type"}](#with-chip-in-items)
- [`tooltip?: boolean | TooltipProps`{lang="ts-type"}](#with-tooltip-in-items)
- `trailingIcon?: string`{lang="ts-type"}
- `description?: string`{lang="ts-type"}
- `disabled?: boolean`{lang="ts-type"}
- `active?: boolean`{lang="ts-type"}
- [`closeOnSelect?: boolean`{lang="ts-type"}](#close-on-select)
- [`slot?: string`{lang="ts-type"}](#with-custom-slot)
- `onSelect?: (e: Event) => void`{lang="ts-type"}
- `onClick?: (event: MouseEvent) => void`{lang="ts-type"}
- `children?: NavigationMenuLinkItem[]`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, link?: ClassNameValue, trigger?: ClassNameValue, linkIcon?: ClassNameValue, linkLeadingAvatar?: ClassNameValue, linkLeadingChip?: ClassNameValue, linkLabel?: ClassNameValue, linkLabelExternalIcon?: ClassNameValue, linkTrailing?: ClassNameValue, linkTrailingBadge?: ClassNameValue, linkTrailingIcon?: ClassNameValue, content?: ClassNameValue, childList?: ClassNameValue, childLabel?: ClassNameValue, childItem?: ClassNameValue, childLink?: ClassNameValue, childLinkIcon?: ClassNameValue, childLinkWrapper?: ClassNameValue, childLinkLabel?: ClassNameValue, childLinkLabelExternalIcon?: ClassNameValue, childLinkDescription?: ClassNameValue, childContent?: ClassNameValue, childTrailingIcon?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

You can pass any property from the [Link](/docs/components/link#props) component, like `to` or `target`. The `description` of a child shows under its label in a horizontal menu.

An item can also be a group, `{ type: 'group', label?: string, items: NavigationMenuLinkItem[] }`, or a separator, `{ type: 'separator' }`, like in a [Menu](/docs/components/menu).

::note
An item with a link and `children` renders the link, and a chevron button beside it that opens its panel. Hovering the link does not open the panel: only the chevron does, on hover or on press. An item with `children` and no link is a single button with its label and a chevron.
::

::tip
A child can have its own `children`: its panel then becomes a menu, and the child opens its links in a panel beside it.
::

### Orientation

Use the `orientation` prop to change the orientation of the NavigationMenu. In a vertical menu, the panel of an item opens beside it, on hover or on press, like in a horizontal one.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  orientation: 'vertical'
  items:
    - label: Home
      icon: i-lucide-house
      to: /
    - label: Inbox
      icon: i-lucide-inbox
      badge: 4
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          to: /docs/components/dialog
        - label: NavigationMenu
          icon: i-lucide-file-text
          to: /docs/components/navigation-menu
    - type: separator
    - label: Settings
      icon: i-lucide-settings
      children:
        - label: General
          icon: i-lucide-user
        - label: Members
          icon: i-lucide-users
        - label: Notifications
          icon: i-lucide-bell
  class: 'w-48'
---
::

### Collapsed

Use the `collapsed` prop to only show the icons of a vertical menu. Inside a Sidebar, the menu [follows its state](#within-a-sidebar) without it. The label of an item moves into its panel, and the [`tooltip`](#with-tooltip-in-items) prop shows it in a tooltip.

::note
The `collapsed` prop only works when `orientation` is `vertical`.
::

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  orientation: 'vertical'
  collapsed: true
  tooltip: true
  items:
    - label: Home
      icon: i-lucide-house
      to: /
    - label: Inbox
      icon: i-lucide-inbox
      badge: 4
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          to: /docs/components/dialog
        - label: NavigationMenu
          icon: i-lucide-file-text
          to: /docs/components/navigation-menu
    - type: separator
    - label: Settings
      icon: i-lucide-settings
      children:
        - label: General
          icon: i-lucide-user
        - label: Members
          icon: i-lucide-users
        - label: Notifications
          icon: i-lucide-bell
---
::

### Within a Sidebar

Inside a [Sidebar](/docs/components/sidebar) with `collapsible="icon"`, a vertical NavigationMenu follows its collapsed state with no prop. Its theme reacts to the `data-collapsible` attribute of the Sidebar: it shows the icons alone, the label of an item heads its panel, and the chevron beside a link hides. Each item gets a [Tooltip](/docs/components/tooltip) of its label while the Sidebar is collapsed.

```vue
<template>
  <USidebar collapsible="icon">
    <UNavigationMenu :items="items" orientation="vertical" />
  </USidebar>
</template>
```

### Groups

Use `{ type: 'group' }` items to group links under a label, and `{ type: 'separator' }` items to separate them. In a horizontal menu, the label of a group is only read by screen readers.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  orientation: 'vertical'
  items:
    - type: group
      label: Workspace
      items:
        - label: Home
          icon: i-lucide-house
          active: true
        - label: Inbox
          icon: i-lucide-inbox
    - type: separator
    - type: group
      label: Help
      items:
        - label: Documentation
          icon: i-lucide-book-open
          to: https://ui.nuxt.com
          target: _blank
  class: 'w-48'
---
::

### Highlight

Use the `highlight` prop to display a highlighted border for the active item.

Use the `highlight-color` prop to change the color of the border. It defaults to the `color` prop.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  highlight: true
  highlightColor: primary
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center border-b border-default'
---
::

::note
In this example, the `border-b` class is applied to display a border in `horizontal` orientation, this is not done by default to let you have a clean slate to work with.
::

### Color

Use the `color` prop to change the color of the NavigationMenu.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  color: neutral
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

### Variant

Use the `variant` prop to change the variant of the NavigationMenu.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  color: neutral
  variant: link
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

### Trailing Icon

Use the `trailing-icon` prop to customize the trailing [Icon](/docs/components/icon) of each item with `children`. Defaults to `i-lucide-chevron-down`. This icon is displayed when an item has children.

::tip
You can also set an icon for a specific item by using the `trailingIcon` property in the item object.
::

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  trailingIcon: i-lucide-arrow-down
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

#nuxt
:::framework-only
::::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.chevronDown` key.
::::
:::

#vue
:::framework-only
::::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.chevronDown` key.
::::
:::

### Arrow

Use the `arrow` prop to display an arrow under the open item, pointing at its panel. It is UI SDK's indicator, which follows the open item.

::note
The `arrow` prop only works when `orientation` is `horizontal`.
::

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  arrow: true
  contentOrientation: 'vertical'
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

### Content Orientation

Use the `content-orientation` prop to change the layout of the panels. With `horizontal`, a panel spans the whole menu and slides in from the side of the item it comes from. With `vertical`, it opens under its item.

::note
The `content-orientation` prop only works when `orientation` is `horizontal`.
::

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  contentOrientation: 'vertical'
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

### Viewport

The panels open in one viewport, a popup in the top layer that follows the open item and resizes to its panel. Use the `viewport` prop to place it: `side`, `align`, `sideOffset`, `alignOffset`, `collisionPadding` and `anchor`.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  contentOrientation: 'vertical'
  viewport.align: 'center'
  viewport.sideOffset: 8
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

Set the `viewport` prop to `false` to make each panel its own popup, placed against its item. The `content` prop places it then.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  viewport: false
  contentOrientation: 'vertical'
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

### Click Only

Set the `open-on-hover` prop to `false` to open the panels on press only. Keyboard and touch work the same either way.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  openOnHover: false
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

### Delay

Use the `delay` prop to change how long the pointer rests on an item before its panel opens, and `close-delay` how long the panel stays once the pointer leaves: `50` milliseconds each by default. Once a panel is open, moving to another item switches at once.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  delay: 300
  closeDelay: 500
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

### Keep Mounted

Closed panels leave the page by default. Use `:content="{ keepMounted: true }"` to keep them in it, hidden, so the server's HTML and crawlers have every link. `hiddenUntilFound` also lets the browser's find in page reach them, and opens the item it matches.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  content.keepMounted: true
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

### Close on Select

Pressing a link closes the menu by default. Set the `close-on-select` prop to `false` to keep it open. The `closeOnSelect` property of a link wins over the prop.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  closeOnSelect: false
  items:
    - label: Guide
      icon: i-lucide-book-open
      children:
        - label: Introduction
          description: Fully styled and customizable components for Nuxt.
          icon: i-lucide-house
        - label: Installation
          description: Learn how to install and configure Nuxt UI in your application.
          icon: i-lucide-cloud-download
    - label: Components
      icon: i-lucide-box
      to: /docs/components
      active: true
      children:
        - label: Link
          icon: i-lucide-file-text
          description: Use NuxtLink with superpowers.
          to: /docs/components/link
        - label: Dialog
          icon: i-lucide-file-text
          description: Display a modal within your application.
          to: /docs/components/dialog
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-full justify-center'
---
::

### Container

The panels render in place and show in the browser's top layer, so no ancestor clips or covers them. Set the `container` prop to render the viewport, or each content without one, into another element, like a shadow root or an iframe.

```vue
<template>
  <UNavigationMenu :items="items" :container="shadowRoot" />
</template>
```

## Examples

### Control the open item

You can control the open item by using the `default-value` prop or the `v-model` directive with the `value` of an item. It is `null` while every panel is closed. If an item has no `value`, it defaults to its index **as a string**.

::component-example
---
collapse: true
name: 'navigation-menu-model-value-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can switch the open item by pressing :kbd{value="1"}, :kbd{value="2"}, or :kbd{value="3"}. `v-model:value` binds it too.
::

### With a controller

Every NavigationMenu has a controller, exposed through a template ref, to open, close and focus the menu from anywhere: `setValue(value)`, `close()`, `focus()`, `getValue()` and `isOpen()`. You can also pass your own controller to the `controller` prop, created with `createNavigationMenuController()`.

```vue
<script setup lang="ts">
const menu = useTemplateRef('menu')
</script>

<template>
  <UButton label="Browse components" @click="menu?.controller.setValue('components')" />

  <UNavigationMenu ref="menu" :items="items" />
</template>
```

### With tooltip in items

When the menu is `collapsed`, set the `tooltip` prop to `true` to display a [Tooltip](/docs/components/tooltip) with the label of each item, or pass the props of the Tooltip. Use the `tooltip` property of an item to display a tooltip around it in any orientation.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  orientation: 'vertical'
  collapsed: true
  tooltip: true
  items:
    - label: Home
      icon: i-lucide-house
      active: true
    - label: Inbox
      icon: i-lucide-inbox
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
      tooltip:
        text: Open on GitHub
        kbds:
          - meta
          - G
---
::

### With chip in items

Use the `chip` property to display a [Chip](/docs/components/chip) around the icon of an item.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationMenuItem[]
props:
  orientation: 'vertical'
  collapsed: true
  items:
    - label: Home
      icon: i-lucide-house
    - label: Inbox
      icon: i-lucide-inbox
      chip: true
    - label: Contacts
      icon: i-lucide-users
      chip:
        color: error
---
::

### With bottom tab bar

Use the `ui` prop to transform the NavigationMenu into a mobile-style bottom tab bar with icons and small labels, similar to YouTube or Instagram.

::component-example
---
collapse: true
name: 'navigation-menu-bottom-tab-bar-example'
---
::

### With collapsed labels

Use the `ui` prop to display a label underneath each icon when collapsed.

::component-example
---
collapse: true
name: 'navigation-menu-collapsed-label-example'
---
::

::tip
You can also do this globally through the `app.config.ts` using [`compoundVariants`](/docs/getting-started/theme/components#compound-variants):

```ts [app/app.config.ts]
export default defineAppConfig({
  ui: {
    navigationMenu: {
      compoundVariants: [{
        orientation: 'vertical',
        collapsed: true,
        class: {
          link: 'flex-col',
          linkLabel: 'block text-[0.625rem]/3 text-center'
        }
      }]
    }
  }
})
```

::

### With custom slot

Use the `slot` property to customize a specific item.

You have access to the following slots:

- `#{{ item.slot }}`{lang="ts-type"}
- `#{{ item.slot }}-leading`{lang="ts-type"}
- `#{{ item.slot }}-label`{lang="ts-type"}
- `#{{ item.slot }}-trailing`{lang="ts-type"}
- `#{{ item.slot }}-content`{lang="ts-type"}

::component-example
---
collapse: true
name: 'navigation-menu-custom-slot-example'
---
::

::tip{to="#slots"}
You can also use the `#item`, `#item-leading`, `#item-label`, `#item-trailing` and `#item-content` slots to customize all items.
::

### With trailing slot

Use the `#item-trailing` slot or the `slot` property (`#{{ item.slot }}-trailing`) to add a [Menu](/docs/components/menu) that appears on hover, similar to Notion or Linear.

::component-example
---
collapse: true
name: 'navigation-menu-trailing-slot-example'
---
::

### With content slot

Use the `#item-content` slot or the `slot` property (`#{{ item.slot }}-content`) to customize the panel of a specific item. It receives a `close()` function.

::component-example
---
collapse: true
name: 'navigation-menu-content-slot-example'
---
::

::note
In this example, the `sm:w-auto` class on the `content` lets the viewport follow the width of the panel, set on its first child.
::

## Parts

The NavigationMenu renders its items from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/navigation-menu`. Each one comes with the classes of the NavigationMenu theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/navigation-menu) of the same name.

```vue
<script setup lang="ts">
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, NavigationMenuLinkLabel, NavigationMenuLinkTrailing, NavigationMenuLinkTrailingIcon, NavigationMenuChildList, NavigationMenuChildItem, NavigationMenuViewport } from '@nuxt/ui/navigation-menu'
</script>

<template>
  <NavigationMenu aria-label="Main">
    <NavigationMenuList>
      <NavigationMenuItem value="docs">
        <NavigationMenuTrigger>
          <NavigationMenuLinkLabel>Docs</NavigationMenuLinkLabel>
          <NavigationMenuLinkTrailing>
            <NavigationMenuLinkTrailingIcon name="i-lucide-chevron-down" />
          </NavigationMenuLinkTrailing>
        </NavigationMenuTrigger>

        <NavigationMenuContent>
          <NavigationMenuChildList>
            <NavigationMenuChildItem>
              <NavigationMenuLink href="/docs/getting-started">Introduction</NavigationMenuLink>
            </NavigationMenuChildItem>
          </NavigationMenuChildList>
        </NavigationMenuContent>
      </NavigationMenuItem>

      <NavigationMenuItem>
        <NavigationMenuLink href="/blog">
          <NavigationMenuLinkLabel>Blog</NavigationMenuLinkLabel>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>

    <NavigationMenuViewport />
  </NavigationMenu>
</template>
```

| Part | Renders |
| ---- | ---- |
| `NavigationMenu`{lang="ts-type"} | A `nav`. Takes the variants, `ui` and `class`. |
| `NavigationMenuList`{lang="ts-type"} | A `ul`. |
| `NavigationMenuItem`{lang="ts-type"} | An `li`, with its `value`. |
| `NavigationMenuTrigger`{lang="ts-type"} | A `button` that opens the panel of its item. `disabled` dims it. |
| `NavigationMenuContent`{lang="ts-type"} | A `div`, the panel of an item. |
| `NavigationMenuLink`{lang="ts-type"} | An `a`, styled as the current page with `current`, and as a link of a panel inside a `NavigationMenuContent`. Render a `ULink` in its `#render` slot for router links. |
| `NavigationMenuLinkIcon`{lang="ts-type"} | A `span` around an icon, mirrored with `mirror`, sized for a panel inside a `NavigationMenuContent`. |
| `NavigationMenuLinkLeadingAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |
| `NavigationMenuIndicator`{lang="ts-type"} | A `div` under the open item. |
| `NavigationMenuArrow`{lang="ts-type"} | A `div` in the indicator, the arrow of the `arrow` prop. |
| `NavigationMenuViewport`{lang="ts-type"} | A `div` in the top layer that holds the open panel. |
| `NavigationMenuLinkLabel`{lang="ts-type"}, `NavigationMenuLinkTrailing`{lang="ts-type"} | A `span`. |
| `NavigationMenuLinkTrailingBadge`{lang="ts-type"} | A [Badge](/docs/components/badge). |
| `NavigationMenuLinkTrailingIcon`{lang="ts-type"}, `NavigationMenuLinkLabelExternalIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `NavigationMenuGroup`{lang="ts-type"}, `NavigationMenuGroupLabel`{lang="ts-type"}, `NavigationMenuGroupList`{lang="ts-type"}, `NavigationMenuSeparator`{lang="ts-type"} | An `li`, a `span`, a `ul` and an `li`. |
| `NavigationMenuChildList`{lang="ts-type"}, `NavigationMenuChildItem`{lang="ts-type"}, `NavigationMenuChildLabel`{lang="ts-type"} | A `ul`, an `li` and an `li` in a panel. |
| `NavigationMenuChildLinkWrapper`{lang="ts-type"}, `NavigationMenuChildLinkLabel`{lang="ts-type"}, `NavigationMenuChildLinkDescription`{lang="ts-type"} | A `div` and two `p` in a link of a panel. |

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

The `value-change` event receives the open item's value, or `null`, and its `details`: the `reason`, the DOM `event` and a `cancel()` function. The `open-change-complete` event runs once the menu has finished opening or closing, after any animation.

| Reason | When |
| ---- | ---- |
| `trigger-hover`{lang="ts-type"} | The pointer rests on a trigger, or leaves it and its panel. |
| `trigger-press`{lang="ts-type"} | A click, a tap, Enter or Space on a trigger. |
| `link-press`{lang="ts-type"} | A link was pressed and closes the menu. |
| `outside-press`{lang="ts-type"} | A press outside the menu. |
| `escape-key`{lang="ts-type"} | The Escape key. |
| `close-press`{lang="ts-type"} | A close part was pressed. |
| `parent-close`{lang="ts-type"} | The panel a nested menu sits in closed. |
| `focus-out`{lang="ts-type"} | The focus left the menu. |
| `find-in-page`{lang="ts-type"} | The browser's find in page matched a link in a closed panel. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `NavigationMenuController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `isOpen()`, `close()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
