---
description: A stacked set of collapsible panels.
category: data
keywords:
  - disclosure
  - collapse
  - faq
  - expansion panel
links:
  - label: Accordion
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/accordion
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Accordion.vue
---

## Usage

Use the Accordion component to display a list of collapsible items. Each item is a heading with a button that opens its panel.

::component-code
---
collapse: true
ignore:
  - items
  - ui.panel
  - defaultValue
external:
  - items
externalTypes:
  - AccordionItem[]
hide:
  - class
  - ui
  - defaultValue
props:
  defaultValue:
    - '0'
  class: 'px-4 max-w-lg'
  ui:
    panel: 'text-muted'
  items:
    - label: 'Is Nuxt UI free to use?'
      content: 'Yes! Nuxt UI is completely free and open source under the MIT license. All 125+ components are available to everyone.'
    - label: 'Can I use Nuxt UI with Vue without Nuxt?'
      content: 'Yes! While optimized for Nuxt, Nuxt UI works perfectly with standalone Vue projects via our Vite plugin. You can follow the [installation guide](/docs/getting-started/installation/vue) to get started.'
    - label: 'Is Nuxt UI production-ready?'
      content: 'Yes! Nuxt UI is used in production by thousands of applications with extensive tests, regular updates, and active maintenance.'
---
::

::note
Tab moves between the triggers, Enter or Space opens and closes their panel. Arrow keys, Home and End do nothing: a screen reader already reaches each trigger through its heading.
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `label?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `trailingIcon?: string`{lang="ts-type"}
- `content?: string`{lang="ts-type"}
- `value?: string`{lang="ts-type"}
- [`disabled?: boolean`{lang="ts-type"}](#disabled)
- [`trigger?: { disabled?: boolean }`{lang="ts-type"}](#disabled)
- [`panel?: { keepMounted?: boolean, hiddenUntilFound?: boolean }`{lang="ts-type"}](#with-a-kept-panel)
- [`onOpenChange?: (open: boolean, details: ChangeDetails) => void`{lang="ts-type"}](#cancel-a-change)
- [`onOpenChangeComplete?: (open: boolean) => void`{lang="ts-type"}](#with-a-controller)
- [`slot?: string`{lang="ts-type"}](#with-custom-slot)
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, header?: ClassNameValue, trigger?: ClassNameValue, leadingIcon?: ClassNameValue, label?: ClassNameValue, trailingIcon?: ClassNameValue, panel?: ClassNameValue, body?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - AccordionItem[]
hide:
  - class
props:
  class: 'px-4'
  items:
    - label: 'Icons'
      icon: 'i-lucide-smile'
      content: 'You have nothing to do, @nuxt/icon will handle it automatically.'
    - label: 'Colors'
      icon: 'i-lucide-swatch-book'
      content: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
    - label: 'Components'
      icon: 'i-lucide-box'
      content: 'You can customize components by using the `class` / `ui` props or in your app.config.ts.'
---
::

::tip
Type the fields you add to an item with `AccordionItem<{ author: string }>`{lang="ts-type"}. They reach the slots typed.
::

### Multiple

Use the `multiple` prop to let several items stay open. Opening one then leaves the others as they are.

::component-code
---
ignore:
  - multiple
  - items
external:
  - items
externalTypes:
  - AccordionItem[]
hide:
  - class
props:
  class: 'px-4'
  multiple: true
  items:
    - label: 'Icons'
      icon: 'i-lucide-smile'
      content: 'You have nothing to do, @nuxt/icon will handle it automatically.'
    - label: 'Colors'
      icon: 'i-lucide-swatch-book'
      content: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
    - label: 'Components'
      icon: 'i-lucide-box'
      content: 'You can customize components by using the `class` / `ui` props or in your app.config.ts.'
---
::

### Collapsible

When only one item can be open, set the `collapsible` prop to `false` to keep the open item open until another one replaces it. Pair it with `default-value` so a panel starts open.

::component-code
---
ignore:
  - collapsible
  - defaultValue
  - items
external:
  - items
externalTypes:
  - AccordionItem[]
hide:
  - class
props:
  class: 'px-4'
  collapsible: false
  defaultValue:
    - '0'
  items:
    - label: 'Icons'
      icon: 'i-lucide-smile'
      content: 'You have nothing to do, @nuxt/icon will handle it automatically.'
    - label: 'Colors'
      icon: 'i-lucide-swatch-book'
      content: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
    - label: 'Components'
      icon: 'i-lucide-box'
      content: 'You can customize components by using the `class` / `ui` props or in your app.config.ts.'
---
::

::note
The open trigger then has `aria-disabled="true"`, since pressing it leaves its panel open.
::

### Keep Mounted

A closed panel is unmounted. Use the `keep-mounted` prop to keep the closed panels in the page, hidden, so they keep their state.

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - AccordionItem[]
hide:
  - class
props:
  class: 'px-4'
  keepMounted: true
  items:
    - label: 'Icons'
      icon: 'i-lucide-smile'
      content: 'You have nothing to do, @nuxt/icon will handle it automatically.'
    - label: 'Colors'
      icon: 'i-lucide-swatch-book'
      content: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
    - label: 'Components'
      icon: 'i-lucide-box'
      content: 'You can customize components by using the `class` / `ui` props or in your app.config.ts.'
---
::

::note
You can inspect the DOM to see each item's content being rendered.
::

::tip{to="#with-a-kept-panel"}
Use the `panel.keepMounted` property of an item to keep one panel only.
::

### Find in Page

Use the `hidden-until-found` prop to keep the closed panels in the page with `hidden="until-found"`. The browser's find in page matches their text and opens the item at once, without an animation. A link to an element inside a closed panel [opens it too](#with-deep-links).

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - AccordionItem[]
hide:
  - class
props:
  class: 'px-4'
  hiddenUntilFound: true
  items:
    - label: 'Icons'
      icon: 'i-lucide-smile'
      content: 'You have nothing to do, @nuxt/icon will handle it automatically.'
    - label: 'Colors'
      icon: 'i-lucide-swatch-book'
      content: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
    - label: 'Components'
      icon: 'i-lucide-box'
      content: 'You can customize components by using the `class` / `ui` props or in your app.config.ts.'
---
::

::note
Search this page for "swatch" to open the Colors panel. The server renders `hidden="until-found"`, so the panels are findable from the start.
::

### Disabled

Use the `disabled` prop to stop every item from opening or closing. A disabled `<fieldset>` around the Accordion disables it too.

You can also disable a specific item with the `disabled` property of the item, or only its trigger with `trigger.disabled`: the item then still opens from the [controller](#with-a-controller).

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - AccordionItem[]
hide:
  - class
props:
  class: 'px-4'
  disabled: true
  items:
    - label: 'Icons'
      icon: 'i-lucide-smile'
      content: 'You have nothing to do, @nuxt/icon will handle it automatically.'
    - label: 'Colors'
      icon: 'i-lucide-swatch-book'
      content: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
      disabled: true
    - label: 'Components'
      icon: 'i-lucide-box'
      content: 'You can customize components by using the `class` / `ui` props or in your app.config.ts.'
---
::

::note
Disabled triggers have `aria-disabled="true"` and stay in the tab order, so people can still discover them.
::

### Trailing Icon

Use the `trailing-icon` prop to customize the trailing [Icon](/docs/components/icon) of each item. Defaults to `i-lucide-chevron-down`.

::tip
You can also set an icon for a specific item by using the `trailingIcon` property in the item object.
::

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - AccordionItem[]
hide:
  - class
props:
  class: 'px-4'
  trailingIcon: 'i-lucide-arrow-down'
  items:
    - label: 'Icons'
      icon: 'i-lucide-smile'
      content: 'You have nothing to do, @nuxt/icon will handle it automatically.'
      trailingIcon: 'i-lucide-plus'
    - label: 'Colors'
      icon: 'i-lucide-swatch-book'
      content: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
    - label: 'Components'
      icon: 'i-lucide-box'
      content: 'You can customize components by using the `class` / `ui` props or in your app.config.ts.'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.chevronDown` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.chevronDown` key.
:::
::

### Heading

Each trigger sits in a heading, an `h3` by default. Use the `as` prop to pick the level that fits the surrounding page, like `{ header: 'h4' }`{lang="ts-type"}. A single value changes the root element.

The `as` prop also takes the `root`, `item` and `panel` elements, so the Accordion can be a list with `{ root: 'ul', item: 'li' }`{lang="ts-type"}.

::component-code
---
ignore:
  - as
  - items
external:
  - items
externalTypes:
  - AccordionItem[]
hide:
  - class
props:
  class: 'px-4'
  as:
    header: 'h4'
  items:
    - label: 'Icons'
      icon: 'i-lucide-smile'
      content: 'You have nothing to do, @nuxt/icon will handle it automatically.'
    - label: 'Colors'
      icon: 'i-lucide-swatch-book'
      content: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
    - label: 'Components'
      icon: 'i-lucide-box'
      content: 'You can customize components by using the `class` / `ui` props or in your app.config.ts.'
---
::

## Examples

### Control open items

You can control the open items by using the `default-value` prop or the `v-model` directive with the `value` of the items. If an item has no `value`, it defaults to its index **as a string**.

::component-example
---
name: 'accordion-model-value-example'
props:
  class: 'px-4'
---
::

::note
The value is always an array, even when only one item can be open. `v-model:value` binds it too.
::

### With a controller

Every Accordion has a controller, exposed through a template ref, to open and close items from anywhere. With `multiple`, `openAll()` opens every enabled item and `closeAll()` closes every item that may close.

This example also scrolls an item into view when it is opened by a press. It does so in `@open-change-complete`, when the panel has its full height: `@open-change` runs before the panel opens.

::component-example
---
collapse: true
name: 'accordion-controller-example'
props:
  class: 'px-4'
---
::

::tip
You can also pass your own controller to the `controller` prop, created with `createAccordionController()`.
::

### Cancel a change

An item can refuse to open or close: call `details.cancel()` in its `onOpenChange`, or in the `@open-change` event of the Accordion, which also receives the item. Both run before `@value-change`, also for the item that closes when another one opens. Canceling any one of them cancels the whole change.

::component-example
---
collapse: true
name: 'accordion-open-change-example'
props:
  class: 'px-4'
---
::

### With a kept panel

Use the `panel.keepMounted` property of an item to keep its panel in the page while closed. This preserves local state, such as a draft in a field.

::component-example
---
collapse: true
name: 'accordion-keep-mounted-example'
props:
  class: 'px-4'
---
::

### With deep links

With `hidden-until-found`, a link to an element inside a closed panel opens it. Give the target an `id` and link to it with a hash.

::component-example
---
collapse: true
name: 'accordion-deep-link-example'
props:
  class: 'px-4'
---
::

### With the URL hash

A hash can also name the `value` of an item. Read it after mount and when it changes, then open and focus the item through the controller. Check the value against your items first: a controller can hold a value no item renders.

```vue
<script setup lang="ts">
const route = useRoute()

const accordion = useTemplateRef('accordion')

function openFromHash() {
  const value = decodeURIComponent(route.hash.slice(1))

  if (items.some(item => item.value === value)) {
    accordion.value?.controller.open(value)
    accordion.value?.controller.focus(value)
  }
}

onMounted(openFromHash)
watch(() => route.hash, openFromHash)
</script>

<template>
  <UAccordion ref="accordion" :items="items" />
</template>
```

### With the query string

Keep the open items in the query string to make them shareable. The server reads them from the route, so the page renders with the right panels open.

```vue
<script setup lang="ts">
const route = useRoute()
const router = useRouter()

const value = computed({
  get: () => [route.query.open ?? []].flat() as string[],
  set: open => router.replace({ query: { ...route.query, open } })
})
</script>

<template>
  <UAccordion v-model="value" multiple :items="items" />
</template>
```

### With a nested accordion

Put another Accordion inside a panel when a section has its own sections. Each one tracks its own items. Give the inner headings a lower level with the `as` prop.

::component-example
---
collapse: true
name: 'accordion-nested-example'
props:
  class: 'px-4'
---
::

### With a search

Combine a search field with a controlled Accordion: filter the items and set the value to the ones that match. Give each item a `value`, since the index of an item changes as the list is filtered. The `#default` and `#body` slots wrap the matches in a `mark`, and a `status` region that stays mounted tells screen readers when nothing matches.

::component-example
---
collapse: true
name: 'accordion-search-example'
props:
  class: 'px-4'
---
::

### With drag and drop

Use the [`useSortable`](https://vueuse.org/integrations/useSortable/) composable from [`@vueuse/integrations`](https://vueuse.org/integrations/README.html) to enable drag and drop functionality on the Accordion. This integration wraps [Sortable.js](https://sortablejs.github.io/Sortable/) to provide a seamless drag and drop experience.

::component-example
---
name: 'accordion-drag-and-drop-example'
---
::

### With a custom transition

The panel sets its measured height as `--accordion-panel-height` while it opens or closes. It has `data-starting-style` on its first frame and `data-ending-style` while it closes, and stays mounted until the transition ends. Override the transition with the `ui` prop.

::component-example
---
name: 'accordion-transition-example'
props:
  class: 'px-4'
---
::

::note
The item, its header, its trigger and its panel have `data-open` or `data-closed`, and `data-disabled` when the item can't open or close. The root has `data-disabled` when the whole Accordion is disabled. The panel also sets `--accordion-panel-width`, for an Accordion that opens sideways. A panel that starts open shows at once, with no transition.
::

### With trigger slots

Use the `#leading`, `#default` and `#trailing` slots to customize the trigger. They receive the `item` with its `index`, and whether it is `open` or `disabled`.

::component-example
---
name: 'accordion-trigger-slot-example'
props:
  class: 'px-4'
---
::

### With body slot

Use the `#body` slot to customize the body of each item.

::component-example
---
name: 'accordion-body-slot-example'
props:
  class: 'px-4'
---
::

::tip
The `#body` slot includes some pre-defined styles, use the [`#panel` slot](#with-panel-slot) if you want to start from scratch.
::

### With panel slot

Use the `#panel` slot to customize the panel of each item.

::component-example
---
name: 'accordion-panel-slot-example'
props:
  class: 'px-4'
---
::

### With custom slot

Use the `slot` property to customize a specific item.

You will have access to the following slots:

- `#{{ item.slot }}`{lang="ts-type"}
- `#{{ item.slot }}-body`{lang="ts-type"}

::component-example
---
name: 'accordion-custom-slot-example'
props:
  class: 'px-4'
---
::

### With markdown content

You can use the [Markdown](https://comark.dev/rendering/vue) component from `@comark/vue` to render markdown in the accordion items.

::component-example
---
collapse: true
name: 'accordion-markdown-example'
class: 'px-8'
---
::

## Parts

The Accordion renders its items from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/accordion`. Each one comes with the classes of the Accordion theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/accordion) of the same name.

```vue
<script setup lang="ts">
import { Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionPanel, AccordionLabel, AccordionTrailingIcon, AccordionBody } from '@nuxt/ui/accordion'
</script>

<template>
  <Accordion>
    <AccordionItem value="shipping">
      <AccordionHeader>
        <AccordionTrigger>
          <AccordionLabel>Shipping</AccordionLabel>
          <AccordionTrailingIcon name="i-lucide-chevron-down" />
        </AccordionTrigger>
      </AccordionHeader>

      <AccordionPanel>
        <AccordionBody>Orders leave our warehouse within two working days.</AccordionBody>
      </AccordionPanel>
    </AccordionItem>
  </Accordion>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Accordion`{lang="ts-type"} | A `div`. Takes `ui` and `class`. |
| `AccordionItem`{lang="ts-type"} | A `div`, with its `value`. |
| `AccordionHeader`{lang="ts-type"} | An `h3`. |
| `AccordionTrigger`{lang="ts-type"} | A `button`. |
| `AccordionPanel`{lang="ts-type"} | A `div`. |
| `AccordionLabel`{lang="ts-type"} | A `span`, the label of a trigger. |
| `AccordionBody`{lang="ts-type"} | A `div`, the padding inside a panel. |
| `AccordionLeadingIcon`{lang="ts-type"}, `AccordionTrailingIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |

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

The `value-change` event receives the open items and its `details`: the `reason`, the DOM `event` and a `cancel()` function. The `open-change` event receives the same `details` for one item, followed by the item.

| Reason | When |
| ---- | ---- |
| `trigger-press`{lang="ts-type"} | A click, a tap, Enter or Space on a trigger. |
| `find-in-page`{lang="ts-type"} | The browser's find in page, or a link, matched content in a closed panel. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `AccordionController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `isOpen(value)`, `open(value)`, `close(value)`, `toggle(value)`, `openAll()`, `closeAll()` and `focus(value?)` |

::note
Every write method runs the `open-change` and `value-change` events like a press, and returns `false` when the change is canceled or does nothing.
::

## Theme

:component-theme

## Changelog

:component-changelog
