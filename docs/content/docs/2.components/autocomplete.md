---
title: Autocomplete
description: A text input that suggests values while typing, without limiting what can be entered.
category: form
keywords:
  - autocomplete
  - typeahead
  - autosuggest
  - search
links:
  - label: Autocomplete
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/autocomplete
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Autocomplete.vue
---

## Usage

Use the `v-model` directive to control the value of the Autocomplete or the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
external:
  - items
  - modelValue
props:
  modelValue: 'Mango'
  items:
    - Apple
    - Banana
    - Mango
    - Orange
    - Peach
---
::

The value is the text of the input. Choosing a suggestion writes its label in the input, and any text is a valid value. An empty input is `''`.

::tip
Use this over an [`Input`](/docs/components/input) to take advantage of UI SDK's [`Autocomplete`](https://ui-sdk.dev/docs/vue/components/autocomplete) component, which filters the suggestions, moves the highlight with the keyboard and submits the text with a form.
::

::note
Use a [`Combobox`](/docs/components/combobox) when the value should be one of the options, not any text.
::

::caution
Name the input: wrap the Autocomplete in a [Field](/docs/components/field) with a `label`, or pass an `aria-label`.
::

### Items

Use the `items` prop as an array of strings:

::component-code
---
prettier: true
ignore:
  - items
external:
  - items
props:
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

You can also pass an array of objects with the following properties:

- `value: string`{lang="ts-type"}
- `label: string`{lang="ts-type"}
- [`keywords?: string[]`{lang="ts-type"}](#with-keywords)
- `description?: string`{lang="ts-type"}
- [`icon?: string`{lang="ts-type"}](#with-icon-in-items)
- [`mirror?: boolean`{lang="ts-type"}](#with-icon-in-items)
- [`avatar?: AvatarProps`{lang="ts-type"}](#with-avatar-in-items)
- [`chip?: ChipProps`{lang="ts-type"}](#with-chip-in-items)
- [`to?: string`{lang="ts-type"}](#with-links-in-items)
- [`target?: '_blank' | '_parent' | '_self' | '_top' | (string & {})`{lang="ts-type"}](#with-links-in-items)
- `disabled?: boolean`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, itemIcon?: ClassNameValue, itemLeadingAvatar?: ClassNameValue, itemLeadingChip?: ClassNameValue, itemWrapper?: ClassNameValue, itemText?: ClassNameValue, itemDescription?: ClassNameValue, itemTrailing?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - AutocompleteItem[]
props:
  items:
    - label: 'Backlog'
      value: 'backlog'
    - label: 'Todo'
      value: 'todo'
    - label: 'In Progress'
      value: 'in_progress'
      description: 'Currently being worked on'
    - label: 'Done'
      value: 'done'
      disabled: true
---
::

::caution
Choosing a suggestion writes its `label` in the input, which becomes the value. The `value` of the item identifies it, in the `item` of [`@value-change`](#with-change-events) and in [`@highlight`](#emits).
::

Use an object with `type: 'group'` to group items under a `label`, and `type: 'separator'` to display a separator. A group whose items don't match hides with its label, and so do the separators around it.

::component-code
---
collapse: true
ignore:
  - items
external:
  - items
externalTypes:
  - AutocompleteItem[]
props:
  items:
    - type: 'group'
      label: 'Fruits'
      items:
        - Apple
        - Banana
        - Blueberry
        - Grapes
        - Pineapple
    - type: 'separator'
    - type: 'group'
      label: 'Vegetables'
      items:
        - Aubergine
        - Broccoli
        - Carrot
        - Courgette
        - Leek
---
::

::tip
Type the custom fields of your items with `AutocompleteItem<{ email: string }>[]`{lang="ts-type"}. They reach the item slots typed.
::

### Placeholder

Use the `placeholder` prop to set a placeholder text.

::component-code
---
prettier: true
ignore:
  - items
external:
  - items
props:
  placeholder: 'Search a status'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Filter

Use the `filter` prop to change how typing narrows the suggestions. It defaults to `contains`, which ignores case and accents. Use `startsWith`, `fuzzy` to match letters in order with gaps, a function of the item and the text, or `false` to keep every suggestion when a [server filters them](#with-server-search).

::component-code
---
prettier: true
ignore:
  - items
  - placeholder
external:
  - items
items:
  filter:
    - contains
    - startsWith
    - fuzzy
props:
  filter: 'fuzzy'
  placeholder: 'Type "ip"'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::note
Use `keywords` on an item for text that should match without being part of its label. See [With keywords](#with-keywords).
::

### Open On Focus

Use the `open-on-focus` prop to show the suggestions as soon as the input gets the focus, before anything is typed. It works well with [`empty-items`](#with-recent-searches).

::component-code
---
prettier: true
ignore:
  - items
  - placeholder
external:
  - items
props:
  openOnFocus: true
  placeholder: 'Focus me'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Auto Highlight

Use the `auto-highlight` prop to highlight the first match while typing, so Enter chooses it.

::component-code
---
prettier: true
ignore:
  - items
  - placeholder
external:
  - items
props:
  autoHighlight: true
  placeholder: 'Type "do" and press Enter'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Inline Complete

Use the `inline-complete` prop to complete the text with the first suggestion that starts with it, the added text selected. :kbd{value="End"} or :kbd{value="ArrowRight"} accepts it, :kbd{value="Backspace"} and :kbd{value="Escape"} take it back out, and the arrow keys fill in the suggestion they highlight.

::component-code
---
prettier: true
ignore:
  - items
  - placeholder
external:
  - items
props:
  inlineComplete: true
  placeholder: 'Type "bl"'
  items:
    - Blackberry
    - Blueberry
    - Cherry
    - Grape
    - Mango
---
::

### Submit On Select

Enter with no suggestion highlighted runs `@submit` with the text, then submits the form around it. Use the `submit-on-select` prop to do the same when a suggestion is chosen, like a search box. See [As a search box](#as-a-search-box).

### Content

Use the `content` prop to control how the Autocomplete content is rendered, like its `align` or `side` for example. The content is anchored to the box of the input.

::component-code
---
prettier: true
ignore:
  - items
external:
  - items
items:
  content.align:
    - start
    - center
    - end
  content.side:
    - right
    - left
    - top
    - bottom
props:
  content:
    align: center
    side: bottom
    sideOffset: 8
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::note
The content renders in place, next to the input, in the browser's top layer. Use the `container` prop to render it in another element, like one inside a shadow root.
::

Use `content.keepMounted` to keep the suggestions in the page while they are closed, and `content.anchor` to position them against another element.

### Arrow

Use the `arrow` prop to display an arrow on the Autocomplete.

::component-code
---
prettier: true
ignore:
  - items
  - arrow
external:
  - items
props:
  arrow: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Modal

The page stays usable while the suggestions are open. Use `modal="pointer"` to make an outside press only close them, or the `modal` prop to also lock the scroll and make the rest of the page inert.

::component-code
---
prettier: true
ignore:
  - items
external:
  - items
items:
  modal:
    - true
    - false
    - pointer
props:
  modal: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Presentation

Use the `presentation` prop to present the suggestions as a sheet that slides up from the bottom of the screen, with the input in its header. Use `auto` to do that on small touch screens only.

::component-code
---
prettier: true
ignore:
  - items
external:
  - items
items:
  presentation:
    - popover
    - sheet
    - auto
props:
  presentation: 'sheet'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::note
A sheet is modal, can be swiped down to close, and a tap that opens it leaves the keyboard closed until the input is tapped.
::

### Color

Use the `color` prop to change the ring color when the Autocomplete is focused.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  color: neutral
  highlight: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::note
The `highlight` prop is used here to show the focus state. It's used internally when a validation error occurs.
::

### Variant

Use the `variant` prop to change the variant of the Autocomplete.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  color: neutral
  variant: subtle
  highlight: false
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Size

Use the `size` prop to change the size of the Autocomplete.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  size: xl
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the Autocomplete.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  icon: 'i-lucide-search'
  size: md
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Trailing Icon

Use the `trailing-icon` prop to customize the trailing [Icon](/docs/components/icon), in the button that opens the suggestions. Defaults to `i-lucide-chevron-down`. Use `:trailing="false"` to remove that button.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  trailingIcon: 'i-lucide-arrow-down'
  size: md
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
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

### Clear

Use the `clear` prop to display a clear button in place of the trigger while there is text to clear. It empties the input and keeps the focus in it. You can pass any property from the [Button](/docs/components/button) component to customize it, and `keepMounted` to keep it in the page while the input is empty.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
items:
  clear:
    - true
    - false
props:
  modelValue: 'Backlog'
  clear: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Clear Icon

Use the `clear-icon` prop to customize the clear button [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
items:
  clear:
    - true
    - false
props:
  modelValue: 'Backlog'
  clear: true
  clearIcon: 'i-lucide-trash'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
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

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the Autocomplete.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - avatar.loading
external:
  - items
  - modelValue
props:
  modelValue: 'Nuxt'
  avatar:
    src: 'https://github.com/nuxt.png'
    loading: lazy
  items:
    - Nuxt
    - NuxtHub
    - NuxtLabs
    - Nuxt Modules
    - Nuxt Community
---
::

### Loading

Use the `loading` prop to show a loading icon on the Autocomplete. The suggestions say they are loading too.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  loading: true
  trailing: false
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Loading Icon

Use the `loading-icon` prop to customize the loading icon. Defaults to `i-lucide-loader-circle`.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  loading: true
  loadingIcon: 'i-lucide-loader'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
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

### Disabled

Use the `disabled` prop to disable the Autocomplete.

::component-code
---
prettier: true
ignore:
  - items
  - placeholder
external:
  - items
props:
  disabled: true
  placeholder: 'Search a status'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Read Only

Use the `read-only` prop to keep the Autocomplete focusable and its text submitted, while refusing changes. It doesn't open.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - readOnly
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  readOnly: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

## Examples

### With icon in items

You can use the `icon` property to display an [Icon](/docs/components/icon) inside the items. The icon stays out of the name of the item, of the search and of the match marks. Add `mirror` to an icon that points a way, like an arrow, to flip it in right-to-left text.

::component-example
---
collapse: true
name: 'autocomplete-items-icon-example'
---
::

### With avatar in items

You can use the `avatar` property to display an [Avatar](/docs/components/avatar) inside the items.

::component-example
---
collapse: true
name: 'autocomplete-items-avatar-example'
---
::

### With chip in items

You can use the `chip` property to display a [Chip](/docs/components/chip) inside the items.

::component-example
---
collapse: true
name: 'autocomplete-items-chip-example'
---
::

### With links in items

Use the `to` or `href` property of an item to render it as a [Link](/docs/components/link). A click or :kbd{value="Enter"} on it follows the link.

::component-example
---
collapse: true
name: 'autocomplete-links-example'
---
::

### With keywords

Use the `keywords` property of an item for text that should match without being part of its label, like an email or a username.

::component-example
---
collapse: true
name: 'autocomplete-keywords-example'
---
::

### With a ranking filter

When the `filter` function returns a number instead of a boolean, the suggestions are sorted by it, best first.

::component-example
---
collapse: true
name: 'autocomplete-rank-example'
---
::

### With highlighted matches

The `#item-label` slot receives the label in `segments`, each marked when the input matched it.

::component-example
---
collapse: true
name: 'autocomplete-highlight-example'
---
::

::tip
Without the slot, the matches are wrapped in a `<mark>` you can style from the `ui` prop, like `:ui="{ itemText: '[&_mark]:text-accent-default' }"`.
::

### With recent searches

Use the `empty-items` prop to show other suggestions while the input is empty, like recent searches. Groups work here too. With `open-on-focus`, they show as soon as the input gets the focus.

::component-example
---
collapse: true
name: 'autocomplete-recent-example'
---
::

### As a search box

The `@submit` event runs with the text when :kbd{value="Enter"} is pressed with no suggestion highlighted, or when a suggestion is chosen with `submit-on-select`. The form around the Autocomplete submits next, unless you call `details.event.preventDefault()`.

::component-example
---
collapse: true
name: 'autocomplete-search-example'
---
::

::tip
With `type="search"`, the clear button stands for the browser's own, which the theme hides.
::

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'autocomplete-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the Autocomplete by pressing :kbd{value="O"}.
::

### With change events

The text and the open state each have a change event that runs before the `v-model` updates: `@value-change` and `@open-change`. They receive the new state and `details`, with the `reason` of the change and `cancel()` to refuse it. When a suggestion is chosen, `details.item` is that suggestion, with its `value`.

::component-example
---
collapse: true
name: 'autocomplete-events-example'
---
::

::note
The reasons are listed in UI SDK's [Autocomplete](https://ui-sdk.dev/docs/vue/components/autocomplete#reasons) documentation: `input-change`, `item-press`, `clear-press`, `escape-key`, `outside-press`, `focus-out` and more.
::

Use the `dismissible` prop to refuse Escape, an outside press and a swipe, and `@dismiss-attempt` to hear about them. `@open-change-complete` runs once the suggestions have finished opening or closing, after their transition.

### With a controller

Use the `createAutocompleteController` composable and the `controller` prop to open, close, read and set the Autocomplete from anywhere. `open()` resolves once the suggestions close, with the reason.

::component-example
---
collapse: true
name: 'autocomplete-controller-example'
---
::

### With a form

The input itself is the form control. With a `name`, the Autocomplete submits its text with the form, `required` blocks an empty submission, a form reset restores the default value, and `form` joins a form from elsewhere in the page.

::component-example
---
collapse: true
name: 'autocomplete-form-example'
---
::

::tip
Inside a [Form](/docs/components/form) and a [Field](/docs/components/field), the Autocomplete is validated like any other input.
::

### With floating label

You can use the default slot with the `ui.input` slot to create a floating label.

::component-example
---
name: 'autocomplete-floating-label-example'
---
::

### With server search

Set `:filter="false"` when a server filters the suggestions, search with the `v-model` and pass the `status` of the request. The `#status` slot renders a live region under the list for loading, errors and result counts, and the `#empty` slot receives `loading`.

::component-example
---
collapse: true
name: 'autocomplete-filter-example'
---
::

::note
This example passes the text of `@value-change` to the auto-imported [`useAsyncOptions`](https://ui-sdk.dev/docs/vue/utilities/async-options) composable, which waits for typing to pause and cancels a request that a newer search replaces. Without the `#status` slot, the number of results is announced to screen readers once typing pauses. Use the `announcement` prop to change the words.
::

### With load more

The `@load-more` event runs when the highlight or scrolling reaches the last suggestion, once for each set of suggestions.

::component-example
---
collapse: true
name: 'autocomplete-load-more-example'
---
::

### With virtualization

Use the `virtualize` prop to render only the rows in view, for large lists, as a boolean or an object with options like `{ estimate: () => 32, overscan: 4 }`. Typing still filters every suggestion, and the keyboard moves through all of them. Rows are windowed by UI SDK's [`createVirtualizer`](https://ui-sdk.dev/docs/core/behaviors/create-virtualizer), which follows the scroll position and the size of the list.

::warning
Rows aren't measured and groups are flattened into a single list. Each row takes the height `estimate` gives from its index, the item height of the `size` by default. The index is the position of the row in the list shown, filtered and with groups flattened, not in `items`. The list is laid out again when the number of rows or the `estimate` function changes.
::

::component-example
---
prettier: true
name: 'autocomplete-virtualize-example'
---
::

### With full content width

You can expand the content to the full width of its items by adding the `min-w-fit` class on the `ui.content` slot.

::component-example
---
name: 'autocomplete-content-width-example'
collapse: true
---
::

::tip
You can also change the content width globally in your `app.config.ts`:

```
export default defineAppConfig({
  ui: {
    autocomplete: {
      slots: {
        content: 'min-w-fit'
      }
    }
  }
})
```
::

## Parts

The Autocomplete renders its input and its suggestions from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/autocomplete`. Each one comes with the classes of the Autocomplete theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/autocomplete) of the same name.

```vue
<script setup lang="ts">
import { Autocomplete, AutocompleteInput, AutocompleteTrigger, AutocompleteTrailingIcon, AutocompleteContent, AutocompleteEmpty, AutocompleteList, AutocompleteItem, AutocompleteItemWrapper, AutocompleteItemText } from '@nuxt/ui/autocomplete'

const items = ['Apple', 'Banana', 'Mango', 'Orange']
const value = ref('')
</script>

<template>
  <UField label="Fruit">
    <Autocomplete v-model:value="value" :items="items" trailing>
      <AutocompleteInput />

      <AutocompleteTrigger aria-label="Show fruits">
        <AutocompleteTrailingIcon name="i-lucide-chevron-down" />
      </AutocompleteTrigger>

      <AutocompleteContent>
        <AutocompleteEmpty>No fruit found</AutocompleteEmpty>

        <AutocompleteList>
          <AutocompleteItem v-for="item in items" :key="item" :value="item" :label="item">
            <AutocompleteItemWrapper>
              <AutocompleteItemText />
            </AutocompleteItemWrapper>
          </AutocompleteItem>
        </AutocompleteList>

        <p class="px-2 py-1.5 text-xs text-muted">
          Any fruit, listed or not
        </p>
      </AutocompleteContent>
    </Autocomplete>
  </UField>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Autocomplete`{lang="ts-type"} | The `div` around the input. Takes the variants (`size`, `color`, `variant`, `leading`, `trailing`...), `ui` and `class`, and the options of UI SDK's root. |
| `AutocompleteInput`{lang="ts-type"}, `AutocompleteTrigger`{lang="ts-type"} | The input and the button that opens the suggestions. |
| `AutocompleteClear`{lang="ts-type"} | A [Button](/docs/components/button) of the size of the autocomplete, with its props. With a `#render` slot it binds to what you render. |
| `AutocompleteContent`{lang="ts-type"}, `AutocompleteArrow`{lang="ts-type"} | The popup, a direct child of `Autocomplete`. |
| `AutocompleteEmpty`{lang="ts-type"}, `AutocompleteStatus`{lang="ts-type"} | The states of the list. |
| `AutocompleteList`{lang="ts-type"}, `AutocompleteGroup`{lang="ts-type"}, `AutocompleteGroupLabel`{lang="ts-type"}, `AutocompleteSeparator`{lang="ts-type"} | The list and its groups. |
| `AutocompleteItem`{lang="ts-type"}, `AutocompleteItemIcon`{lang="ts-type"}, `AutocompleteItemText`{lang="ts-type"} | A suggestion, with its `value` and `label`. |
| `AutocompleteLeading`{lang="ts-type"}, `AutocompleteItemWrapper`{lang="ts-type"}, `AutocompleteItemDescription`{lang="ts-type"}, `AutocompleteItemTrailing`{lang="ts-type"} | A `span` of the theme, for layout. |
| `AutocompleteLeadingIcon`{lang="ts-type"}, `AutocompleteTrailingIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `AutocompleteLeadingAvatar`{lang="ts-type"}, `AutocompleteItemLeadingAvatar`{lang="ts-type"}, `AutocompleteItemLeadingChip`{lang="ts-type"} | An [Avatar](/docs/components/avatar) or a [Chip](/docs/components/chip). |
| `AutocompleteLabel`{lang="ts-type"} | A `label` for the input, outside a [Field](/docs/components/field). It has no class and renders inside the box of `Autocomplete`: for a styled label, wrap `Autocomplete` in a Field with a `label` instead, as above. |
| `AutocompleteItems`{lang="ts-type"} | Renders the suggestions given to its `items` prop as the parts above. |

Inside a [Field](/docs/components/field) or a [ButtonGroup](/docs/components/button-group), `Autocomplete` takes its size, its error color and its place in the group from them, as `UAutocomplete` does.

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attributes" target="_blank"}
This component also supports all native `<input>` HTML attributes. They land on the input, and `class` and `style` land on the box around it.
::

### Slots

:component-slots

### Emits

:component-emits

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `inputRef`{lang="ts-type"} | `Ref<HTMLInputElement \| undefined>`{lang="ts-type"} |
| `triggerRef`{lang="ts-type"} | `Ref<HTMLButtonElement \| undefined>`{lang="ts-type"} |
| `listRef`{lang="ts-type"} | `Ref<HTMLElement \| undefined>`{lang="ts-type"} |

### Keyboard

| Key | Does |
| --- | ---- |
| Typing | Filters the suggestions and opens them |
| :kbd{value="ArrowDown"} :kbd{value="ArrowUp"} | Opens the suggestions, then moves the highlight. Wraps unless `:loop="false"` |
| :kbd{value="Enter"} | Chooses the highlighted suggestion, or follows its link. With none highlighted, submits the text |
| :kbd{value="Escape"} | Closes the suggestions, or takes back an inline completion |
| :kbd{value="End"} :kbd{value="ArrowRight"} | Accepts an inline completion |

## Theme

The parts follow UI SDK's Autocomplete: each one has a `data-slot` like `autocomplete-input` or `autocomplete-item`, and shows its state through data attributes such as `data-open`, `data-highlighted` and `data-disabled`. The content has `data-starting-style` and `data-ending-style` while it opens and closes, which the theme transitions from, and `data-modality="keyboard"` while the keyboard moves the highlight.

:component-theme

The parts of the Autocomplete carry state attributes to style them from the `ui` prop:

| Slot | Attributes |
| --- | --- |
| `input`, `trigger` | `data-open`, `data-closed`, `data-disabled`, `data-readonly`, `data-required` |
| `clear` | `data-disabled` |
| `content` | `data-open`, `data-closed`, `data-starting-style`, `data-ending-style`, `data-presentation`, `data-side`, `data-align`, `data-modality`, `data-has-icons` |
| `item` | `data-highlighted`, `data-disabled`, `data-has-icon` |
| `itemText` | `data-matched` |
| `itemIcon` | `data-mirror` |
| `empty` | `data-empty`, `data-loading` |
| `status` | `data-loading` |
| `arrow` | `data-open`, `data-closed`, `data-side`, `data-align`, `data-arrow-clamped` |

## Changelog

:component-changelog
