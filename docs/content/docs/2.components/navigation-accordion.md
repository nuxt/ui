---
title: NavigationAccordion
description: A tree of links whose sections open below them, like a docs sidebar.
category: navigation
keywords:
  - sidebar navigation
  - docs navigation
  - tree
  - content navigation
links:
  - label: Accordion
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/accordion
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/NavigationAccordion.vue
---

## Usage

Use the NavigationAccordion component to display a tree of links in a sidebar. An item with `children` is a section that opens below it. It is built on UI SDK's [Accordion](https://ui-sdk.dev/docs/vue/components/accordion), one per level.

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
  - NavigationAccordionItem[]
props:
  items:
    - label: Getting Started
      icon: i-lucide-book-open
      value: getting-started
      children:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
        - label: Theme
          children:
            - label: Design System
              to: /docs/getting-started/theme/design-system
            - label: CSS Variables
              to: /docs/getting-started/theme/css-variables
    - label: Components
      icon: i-lucide-box
      value: components
      to: /docs/components
      badge: 120+
      children:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
        - label: NavigationMenu
          to: /docs/components/navigation-menu
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-60'
---
::

::tip{to="/docs/components/navigation-menu"}
To open the children of an item in a panel beside it, on hover, use the [NavigationMenu](/docs/components/navigation-menu) component. It takes the same items.
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `label?: string`{lang="ts-type"}
- `value?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `avatar?: AvatarProps`{lang="ts-type"}
- `badge?: string | number | BadgeProps`{lang="ts-type"}
- `chip?: boolean | ChipProps`{lang="ts-type"}
- `tooltip?: boolean | TooltipProps`{lang="ts-type"}
- `trailingIcon?: string`{lang="ts-type"}
- `disabled?: boolean`{lang="ts-type"}
- `active?: boolean`{lang="ts-type"}
- [`slot?: string`{lang="ts-type"}](#with-custom-slot)
- `onSelect?: (e: Event) => void`{lang="ts-type"}
- `onClick?: (event: MouseEvent) => void`{lang="ts-type"}
- `children?: NavigationAccordionLinkItem[]`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, header?: ClassNameValue, link?: ClassNameValue, trigger?: ClassNameValue, linkIcon?: ClassNameValue, linkLeadingAvatar?: ClassNameValue, linkLeadingChip?: ClassNameValue, linkLabel?: ClassNameValue, linkLabelExternalIcon?: ClassNameValue, linkTrailing?: ClassNameValue, linkTrailingBadge?: ClassNameValue, linkTrailingIcon?: ClassNameValue, panel?: ClassNameValue, childItem?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

You can pass any property from the [Link](/docs/components/link#props) component, like `to` or `target`. An item can also be a group, `{ type: 'group', label?: string, items: NavigationAccordionLinkItem[] }`, or a separator, `{ type: 'separator' }`.

::note
A section with a link renders the link, and a chevron button beside it that opens the section. A section without a link is a single button with its label and a chevron.
::

::note
The sections that hold the current page start open: an item with `active`, or with a `to` that matches the route. Pass `default-value` or `v-model` to choose them yourself.
::

### Groups

Use `{ type: 'group' }` items to put links under a label that always stays open, like the categories of a docs sidebar, and `{ type: 'separator' }` items to separate them. The links of a group sit one level down, like the children of a section, so the [`highlight`](#highlight) prop marks the current one.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationAccordionItem[]
props:
  items:
    - type: group
      label: Getting Started
      items:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
    - type: group
      label: Components
      items:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
  class: 'w-60'
---
::

### Multiple

Set the `multiple` prop to keep several sections open at once. Each level of the tree has its own open sections.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationAccordionItem[]
props:
  multiple: true
  items:
    - label: Getting Started
      icon: i-lucide-book-open
      value: getting-started
      children:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
        - label: Theme
          children:
            - label: Design System
              to: /docs/getting-started/theme/design-system
            - label: CSS Variables
              to: /docs/getting-started/theme/css-variables
    - label: Components
      icon: i-lucide-box
      value: components
      to: /docs/components
      badge: 120+
      children:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
        - label: NavigationMenu
          to: /docs/components/navigation-menu
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-60'
---
::

### Collapsible

Set the `collapsible` prop to `false` to keep the open section open when its trigger is pressed again.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationAccordionItem[]
props:
  collapsible: false
  items:
    - label: Getting Started
      icon: i-lucide-book-open
      value: getting-started
      children:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
        - label: Theme
          children:
            - label: Design System
              to: /docs/getting-started/theme/design-system
            - label: CSS Variables
              to: /docs/getting-started/theme/css-variables
    - label: Components
      icon: i-lucide-box
      value: components
      to: /docs/components
      badge: 120+
      children:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
        - label: NavigationMenu
          to: /docs/components/navigation-menu
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-60'
---
::

### Keep Mounted

Closed sections leave the page by default. Set the `keep-mounted` prop to keep their links in it, hidden, so the server's HTML and crawlers have every link. With `hidden-until-found`, the browser's find in page also reaches them and opens the section it matches.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationAccordionItem[]
props:
  hiddenUntilFound: true
  items:
    - label: Getting Started
      icon: i-lucide-book-open
      value: getting-started
      children:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
        - label: Theme
          children:
            - label: Design System
              to: /docs/getting-started/theme/design-system
            - label: CSS Variables
              to: /docs/getting-started/theme/css-variables
    - label: Components
      icon: i-lucide-box
      value: components
      to: /docs/components
      badge: 120+
      children:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
        - label: NavigationMenu
          to: /docs/components/navigation-menu
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-60'
---
::

### Disabled

Use the `disabled` prop to disable every section, or the `disabled` property of an item to disable one.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationAccordionItem[]
props:
  disabled: true
  items:
    - label: Getting Started
      icon: i-lucide-book-open
      value: getting-started
      children:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
        - label: Theme
          children:
            - label: Design System
              to: /docs/getting-started/theme/design-system
            - label: CSS Variables
              to: /docs/getting-started/theme/css-variables
    - label: Components
      icon: i-lucide-box
      value: components
      to: /docs/components
      badge: 120+
      children:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
        - label: NavigationMenu
          to: /docs/components/navigation-menu
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-60'
---
::

### Highlight

Use the `highlight` prop to display a line next to the active link of a section. Use the `highlight-color` prop to change its color. It defaults to the `color` prop.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationAccordionItem[]
props:
  highlight: true
  highlightColor: primary
  items:
    - label: Getting Started
      icon: i-lucide-book-open
      value: getting-started
      children:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
        - label: Theme
          children:
            - label: Design System
              to: /docs/getting-started/theme/design-system
            - label: CSS Variables
              to: /docs/getting-started/theme/css-variables
    - label: Components
      icon: i-lucide-box
      value: components
      to: /docs/components
      badge: 120+
      children:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
        - label: NavigationMenu
          to: /docs/components/navigation-menu
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-60'
---
::

### Color

Use the `color` prop to change the color of the active link.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationAccordionItem[]
props:
  color: neutral
  items:
    - label: Getting Started
      icon: i-lucide-book-open
      value: getting-started
      children:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
        - label: Theme
          children:
            - label: Design System
              to: /docs/getting-started/theme/design-system
            - label: CSS Variables
              to: /docs/getting-started/theme/css-variables
    - label: Components
      icon: i-lucide-box
      value: components
      to: /docs/components
      badge: 120+
      children:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
        - label: NavigationMenu
          to: /docs/components/navigation-menu
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-60'
---
::

### Variant

Use the `variant` prop to change the variant of the NavigationAccordion.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationAccordionItem[]
props:
  color: neutral
  variant: link
  items:
    - label: Getting Started
      icon: i-lucide-book-open
      value: getting-started
      children:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
        - label: Theme
          children:
            - label: Design System
              to: /docs/getting-started/theme/design-system
            - label: CSS Variables
              to: /docs/getting-started/theme/css-variables
    - label: Components
      icon: i-lucide-box
      value: components
      to: /docs/components
      badge: 120+
      children:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
        - label: NavigationMenu
          to: /docs/components/navigation-menu
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-60'
---
::

### Trailing Icon

Use the `trailing-icon` prop to customize the [Icon](/docs/components/icon) of each section. Defaults to `i-lucide-chevron-down`.

::component-code
---
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - NavigationAccordionItem[]
props:
  trailingIcon: i-lucide-arrow-down
  items:
    - label: Getting Started
      icon: i-lucide-book-open
      value: getting-started
      children:
        - label: Introduction
          to: /docs/getting-started
        - label: Installation
          to: /docs/getting-started/installation
        - label: Theme
          children:
            - label: Design System
              to: /docs/getting-started/theme/design-system
            - label: CSS Variables
              to: /docs/getting-started/theme/css-variables
    - label: Components
      icon: i-lucide-box
      value: components
      to: /docs/components
      badge: 120+
      children:
        - label: Link
          to: /docs/components/link
        - label: NavigationAccordion
          to: /docs/components/navigation-accordion
          active: true
        - label: NavigationMenu
          to: /docs/components/navigation-menu
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: https://github.com/nuxt/ui
      target: _blank
  class: 'w-60'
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

## Examples

### With Nuxt Content

Use the [`mapContentNavigation`](/docs/getting-started/integrations/content#mapcontentnavigation) util to display the navigation of Nuxt Content. A directory without a page of its own becomes a section without a link.

```vue [layouts/docs.vue]
<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/ui'
import { mapContentNavigation } from '@nuxt/ui/utils/content'

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
</script>

<template>
  <UPage>
    <template #start>
      <UPageAside>
        <UNavigationAccordion :items="mapContentNavigation(navigation ?? [])" highlight />
      </UPageAside>
    </template>

    <slot />
  </UPage>
</template>
```

### Within a Sidebar

Inside a [Sidebar](/docs/components/sidebar) with `collapsible="icon"`, the NavigationAccordion follows its collapsed state with no prop. Its theme reacts to the `data-collapsible` attribute of the Sidebar: it shows the icons alone and hides the labels, the chevrons and the open sections. Each item gets a [Tooltip](/docs/components/tooltip) of its label while the Sidebar is collapsed, and pressing a section without a link expands the Sidebar and opens that section.

::component-example
---
collapse: true
prettier: true
name: 'sidebar-example'
overflowHidden: true
class: '!p-0 !justify-start h-[500px] contain-[paint] transform-gpu'
---
::

### Control the open sections

You can control the open sections of the first level by using the `default-value` prop or the `v-model` directive with the `value` of the items. If a section has no `value`, it defaults to its index **as a string**. `v-model:value` binds it too.

```vue
<script setup lang="ts">
const open = ref(['components'])
</script>

<template>
  <UNavigationAccordion v-model="open" :items="items" multiple />
</template>
```

### With a controller

Every NavigationAccordion has a controller for its first level, exposed through a template ref: `open(value)`, `close(value)`, `toggle(value)`, `openAll()`, `closeAll()`, `setValue(value)`, `getValue()`, `isOpen(value)` and `focus(value?)`. You can also pass your own to the `controller` prop, created with `createAccordionController()`.

### With custom slot

Use the `slot` property to customize a specific item. You have access to the `#{{ item.slot }}`{lang="ts-type"}, `#{{ item.slot }}-leading`{lang="ts-type"}, `#{{ item.slot }}-label`{lang="ts-type"} and `#{{ item.slot }}-trailing`{lang="ts-type"} slots.

::tip{to="#slots"}
You can also use the `#item`, `#item-leading`, `#item-label` and `#item-trailing` slots to customize all items.
::

## Parts

The NavigationAccordion renders its items from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/navigation-accordion`. Each one comes with the classes of the NavigationAccordion theme, and the accordion parts take the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/accordion) of the same name.

```vue
<script setup lang="ts">
import { NavigationAccordion, NavigationAccordionItem, NavigationAccordionHeader, NavigationAccordionTrigger, NavigationAccordionPanel, NavigationAccordionLink, NavigationAccordionLinkLabel, NavigationAccordionChildList, NavigationAccordionChildItem } from '@nuxt/ui/navigation-accordion'
</script>

<template>
  <nav aria-label="Docs">
    <NavigationAccordion as="ul">
      <NavigationAccordionItem value="guide" as="li">
        <NavigationAccordionHeader as="div">
          <NavigationAccordionTrigger>
            <NavigationAccordionLinkLabel>Guide</NavigationAccordionLinkLabel>
          </NavigationAccordionTrigger>
        </NavigationAccordionHeader>

        <NavigationAccordionPanel>
          <NavigationAccordionChildList>
            <NavigationAccordionChildItem>
              <NavigationAccordionLink href="/docs/getting-started">
                <NavigationAccordionLinkLabel>Introduction</NavigationAccordionLinkLabel>
              </NavigationAccordionLink>
            </NavigationAccordionChildItem>
          </NavigationAccordionChildList>
        </NavigationAccordionPanel>
      </NavigationAccordionItem>
    </NavigationAccordion>
  </nav>
</template>
```

| Part | Renders |
| ---- | ---- |
| `NavigationAccordion`{lang="ts-type"} | A `div`, or the element of `as`. Takes the variants, `ui` and `class`. |
| `NavigationAccordionItem`{lang="ts-type"} | A `div`, or the element of `as`, with its `value`. |
| `NavigationAccordionHeader`{lang="ts-type"} | An `h3`, or the element of `as`. |
| `NavigationAccordionTrigger`{lang="ts-type"} | A `button`. |
| `NavigationAccordionPanel`{lang="ts-type"} | A `div`, or the element of `as`. |
| `NavigationAccordionLink`{lang="ts-type"} | An `a`. |
| `NavigationAccordionLinkLabel`{lang="ts-type"}, `NavigationAccordionLinkTrailing`{lang="ts-type"} | A `span`. |
| `NavigationAccordionLinkLeadingAvatar`{lang="ts-type"}, `NavigationAccordionLinkTrailingBadge`{lang="ts-type"} | An [Avatar](/docs/components/avatar) and a [Badge](/docs/components/badge). |
| `NavigationAccordionLinkIcon`{lang="ts-type"}, `NavigationAccordionLinkTrailingIcon`{lang="ts-type"}, `NavigationAccordionLinkLabelExternalIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `NavigationAccordionChildList`{lang="ts-type"}, `NavigationAccordionChildItem`{lang="ts-type"} | A `ul` and an `li`. |
| `NavigationAccordionGroup`{lang="ts-type"}, `NavigationAccordionGroupLabel`{lang="ts-type"}, `NavigationAccordionGroupList`{lang="ts-type"}, `NavigationAccordionSeparator`{lang="ts-type"} | An `li`, a `span`, a `ul` and an `li`. |

::note
The module also exports `unstyled`, UI SDK's accordion parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` event receives the open sections of the first level and its `details`: the `reason`, the DOM `event` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `trigger-press`{lang="ts-type"} | A click, a tap, Enter or Space on a trigger. |
| `find-in-page`{lang="ts-type"} | The browser's find in page matched a link in a closed section. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `AccordionController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `isOpen(value)`, `open(value)`, `close(value)`, `toggle(value)`, `openAll()`, `closeAll()` and `focus(value?)` |

## Theme

:component-theme

## Changelog

:component-changelog
