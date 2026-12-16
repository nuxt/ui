---
title: TriggerMenu
description: A textarea that suggests what to insert when typing a trigger such as @, / or #.
category: form
keywords:
  - mention
  - slash command
  - suggestion
links:
  - label: TriggerMenu
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/trigger-menu
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/TriggerMenu.vue
---

## Usage

Use the `triggers` prop to list the texts that open the menu and what each one suggests. The menu opens at the caret, narrows as you type and inserts the choice into the text.

::component-code
---
prettier: true
ignore:
  - triggers
  - placeholder
  - aria-label
external:
  - triggers
props:
  triggers:
    - char: '@'
      items:
        - value: 'benjamincanac'
          label: 'Benjamin Canac'
        - value: 'atinux'
          label: 'Sébastien Chopin'
        - value: 'romhml'
          label: 'Romain Hamel'
  placeholder: 'Type @ to mention someone…'
  aria-label: 'Message'
class: 'w-80'
---
::

Use the `v-model` directive to control the text, or the `default-value` prop to set it once.

::tip
Use this over a [`Textarea`](/docs/components/textarea) to take advantage of UI SDK's [`TriggerMenu`](https://ui-sdk.dev/docs/vue/components/trigger-menu) component, which matches the trigger at the caret, filters, loads items and asks for a command's arguments.
::

::note
To suggest into the [Editor](/docs/components/editor), use the [EditorMentionMenu](/docs/components/editor-mention-menu), [EditorSuggestionMenu](/docs/components/editor-suggestion-menu) and [EditorEmojiMenu](/docs/components/editor-emoji-menu) components, which render a TriggerMenu on the editor.
::

::caution
Name the textarea: wrap the TriggerMenu in a [Field](/docs/components/field) with a `label`, or pass an `aria-label`.
::

### Triggers

Each trigger takes the following properties:

- `char: string`{lang="ts-type"}: the text that opens the menu, like `'@'`, `'/'` or `'[['`.
- `items?: TriggerMenuItem[] | (query, { signal }) => TriggerMenuItem[] | Promise<TriggerMenuItem[]>`{lang="ts-type"}: the suggestions, or a function that loads them.
- `filter?: 'contains' | 'startsWith' | false | ((item, query) => boolean)`{lang="ts-type"}: how typing narrows the items. Defaults to `'contains'`{lang="ts-type"}. Loaded items aren't filtered.
- `maxVisible?: number`{lang="ts-type"}: how many items show at most, after filtering.
- `boundary?: 'start' | 'line' | 'word' | 'anywhere'`{lang="ts-type"}: where the trigger may start. Defaults to `'word'`{lang="ts-type"}.
- `spaces?: boolean | number`{lang="ts-type"}: whether the query may contain spaces, or up to how many words.
- `pattern?: RegExp`{lang="ts-type"}: the characters the query may contain.
- `maxLength?: number`{lang="ts-type"}: the longest query before the match ends.
- `insert?: (item, details) => string | TokenInsert`{lang="ts-type"}: what replaces the trigger and the query. Defaults to the trigger, the label and a space.
- `type?: string`{lang="ts-type"}: the kind of token an editor inserts. Defaults to `'mention'`{lang="ts-type"}.

::tip
The TriggerMenu renders every item that matches. For a long list, set `maxVisible`. To render only the rows in view instead, build the list with the parts: give each `TriggerMenuItem` its `index` among the list's `items`, and scroll your virtualizer to the row the `highlight` event names.
::

### Items

Use `items` as an array of strings, or of objects with the following properties:

- `value: string`{lang="ts-type"}
- `label: string`{lang="ts-type"}
- `description?: string`{lang="ts-type"}
- [`icon?: string`{lang="ts-type"}](/docs/components/icon)
- `mirror?: boolean`{lang="ts-type"}: flips the icon in right-to-left text, for icons that point a way, like arrows.
- [`avatar?: AvatarProps`{lang="ts-type"}](/docs/components/avatar)
- [`chip?: ChipProps`{lang="ts-type"}](/docs/components/chip)
- `keywords?: string[]`{lang="ts-type"}
- `arguments?: TriggerArgument[]`{lang="ts-type"}
- `after?: 'compose' | 'continue' | 'submit'`{lang="ts-type"}: `'compose'` closes the menu, `'continue'` keeps it open for the same trigger, `'submit'` asks the editor to send. Defaults to `'compose'`{lang="ts-type"}.
- `disabled?: boolean`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, itemIcon?: ClassNameValue, itemLeadingAvatar?: ClassNameValue, itemLeadingChip?: ClassNameValue, itemWrapper?: ClassNameValue, itemLabel?: ClassNameValue, itemDescription?: ClassNameValue, itemTrailing?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

An item with `type: 'group'` holds `items` under a `label`, and an item with `type: 'separator'` divides them.

### Editor

Use the `editor` prop to suggest into an editor of your own instead of the textarea. It takes UI SDK's `TextEditorAdapter`, which reads the text and the caret of the editor and replaces a range of it. The TriggerMenu then renders no textarea, only its content: `class` lands on the content and the other attributes on the list, like an `aria-label`.

For the [Editor](/docs/components/editor), the `useEditorMenu` composable returns the adapter of its TipTap editor. Render the TriggerMenu from a component in the default slot of the Editor, which hands it the `editor`:

```vue [EditorPeople.vue]
<script setup lang="ts">
import type { Editor } from '@tiptap/vue-3'
import type { TriggerMenuTrigger } from '@nuxt/ui'
import { useEditorMenu } from '@nuxt/ui/composables/useEditorMenu'

const props = defineProps<{ editor: Editor }>()

const adapter = useEditorMenu(() => props.editor)

const triggers = [{
  char: '@',
  items: [
    { value: 'benjamincanac', label: 'Benjamin Canac' },
    { value: 'atinux', label: 'Sébastien Chopin' }
  ]
}] satisfies TriggerMenuTrigger[]
</script>

<template>
  <UTriggerMenu v-if="adapter" :editor="adapter" :triggers="triggers" aria-label="People" />
</template>
```

```vue
<template>
  <UEditor v-slot="{ editor }" v-model="content">
    <EditorPeople :editor="editor" />
  </UEditor>
</template>
```

::note
The [EditorMentionMenu](/docs/components/editor-mention-menu), [EditorSuggestionMenu](/docs/components/editor-suggestion-menu) and [EditorEmojiMenu](/docs/components/editor-emoji-menu) are built this way.
::

For an input or a textarea of your own, `textFieldAdapter(element)` from `@nuxt/ui/trigger-menu` returns the adapter, like for the [Input](/docs/components/input) below.

::component-example
---
name: 'trigger-menu-input-example'
---
::

### Content

Use the `content` prop to control how the menu is positioned relative to the caret, like its `side` or `align`. The menu flips or shifts when it does not fit, and `start` and `end` follow the reading direction. Defaults to `{ side: 'bottom', align: 'start', sideOffset: 8, collisionPadding: 8 }`{lang="ts-type"}.

The `content` prop also takes `anchor`, an element to position the menu against instead of the caret, like the whole field.

### Keyboard navigation

The first match is highlighted, so :kbd{value="Enter"} and :kbd{value="Tab"} choose it. Use the `auto-highlight` prop set to `false` to wait for an arrow key. Arrow keys wrap from the last item to the first, use the `loop` prop set to `false` to stop at the ends.

::component-code
---
prettier: true
ignore:
  - triggers
  - placeholder
  - aria-label
external:
  - triggers
props:
  triggers:
    - char: '@'
      items:
        - value: 'benjamincanac'
          label: 'Benjamin Canac'
        - value: 'atinux'
          label: 'Sébastien Chopin'
        - value: 'romhml'
          label: 'Romain Hamel'
  autoHighlight: false
  loop: false
  placeholder: 'Type @ to mention someone…'
  aria-label: 'Message'
class: 'w-80'
---
::

:kbd{value="Escape"} closes the menu, and typing on doesn't reopen it. :kbd{value="Control"} :kbd{value="Space"} reopens it with the caret in the match. Use the `shortcut` prop to change that key, like `shortcut="ctrl+j"`.

### Color

Use the `color` prop to change the ring color when the TriggerMenu is focused.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  color: neutral
  highlight: true
  aria-label: 'Message'
---
::

### Variant

Use the `variant` prop to change the variant of the TriggerMenu.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  variant: subtle
  aria-label: 'Message'
---
::

### Size

Use the `size` prop to change the size of the TriggerMenu and its items.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  size: xl
  aria-label: 'Message'
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the TriggerMenu.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  icon: 'i-lucide-at-sign'
  aria-label: 'Message'
---
::

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the TriggerMenu.

::component-code
---
prettier: true
ignore:
  - triggers
  - aria-label
  - avatar.loading
external:
  - triggers
props:
  triggers: []
  avatar:
    src: 'https://github.com/nuxt.png'
    loading: lazy
  aria-label: 'Message'
---
::

### Loading

Use the `loading` prop to show a loading icon on the TriggerMenu. It also marks the items as loading, for the `#empty` slot and screen readers.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  loading: true
  aria-label: 'Message'
---
::

Use the `status` prop for items that come from outside: `'loading'`, `'error'` or `'idle'`. A trigger whose `items` is a function reports its own.

Use the `loading-icon` prop to customize the loading icon. Defaults to `i-lucide-loader-circle`.

### Disabled

Use the `disabled` prop to disable the TriggerMenu.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  disabled: true
  aria-label: 'Message'
---
::

### Auto Resize

Use the `auto-resize` prop to grow and shrink the TriggerMenu with its text. It never gets shorter than `rows`.

::component-code
---
ignore:
  - triggers
  - defaultValue
  - aria-label
external:
  - triggers
props:
  triggers: []
  defaultValue: 'This is a long text that will resize the height of the TriggerMenu.'
  autoResize: true
  aria-label: 'Message'
---
::

Use the `maxrows` prop to set the maximum number of rows. Past it, the TriggerMenu scrolls.

::component-code
---
ignore:
  - triggers
  - defaultValue
  - aria-label
external:
  - triggers
props:
  triggers: []
  defaultValue: 'This is a long text that will resize the height of the TriggerMenu with a maximum of 4 rows.'
  maxrows: 4
  autoResize: true
  aria-label: 'Message'
---
::

### Container

The suggestions render in place and use the top layer. Use the `container` prop to render them into another element instead, like a container inside a shadow root or an iframe. Pass the element once it exists.

```vue
<script setup lang="ts">
const panel = useTemplateRef('panel')
</script>

<template>
  <div ref="panel" />

  <UTriggerMenu :triggers="triggers" :container="panel" aria-label="Message" />
</template>
```

## Examples

### Load items as you type

Pass a function as the `items` of a trigger to load them from the query. It gets an `AbortSignal` that aborts once the query changes. Loaded items aren't filtered again, and the `#empty` slot says what is loading or missing.

::component-example
---
name: 'trigger-menu-load-example'
---
::

### With commands and arguments

A trigger with `boundary: 'start'` matches only at the start of the text. An item with `arguments` asks for each one in order: the hint at the caret shows what is left, :kbd{value="Tab"} accepts the highlighted suggestion and moves to the next argument, and :kbd{value="Enter"} finishes once only optional arguments remain.

::component-example
---
name: 'trigger-menu-commands-example'
---
::

### Control open state

You can control the open state by using the `v-model:open` directive. The menu only shows while there is a match.

::component-example
---
collapse: true
name: 'trigger-menu-open-example'
---
::

::note
In this example, the `shortcut` prop reopens the menu when pressing :kbd{value="Control"} :kbd{value="J"} after :kbd{value="Escape"}.
::

### With open change events

Use `@open-change` to know why the menu opens or closes: `details.reason` is one of `input-change`, `caret-move`, `item-press`, `escape-key`, `outside-press`, `focus-out`, `shortcut`, `imperative` and others, and `details.trigger` is the trigger. Call `details.cancel()` to refuse the change, `v-model:open` then stays as it is.

Use `@open-change-complete` to run code once the menu has finished opening or closing, after its animation, and `@highlight` to follow the highlighted suggestion.

::component-example
---
collapse: true
name: 'trigger-menu-open-change-example'
---
::

### With change events

Use `@select` to know what was inserted, and `@query-change` to follow the text after the trigger. Call `details.preventDefault()` in `@select` to insert something else, or nothing.

::component-example
---
name: 'trigger-menu-events-example'
---
::

### With pending selections

`@select` is the `onSelect` prop, a function: return a Promise from it for work that takes time, like creating a link. Where the editor takes tokens, the token is inserted at once as pending, updated with what the Promise resolves to and removed if it rejects. A textarea takes no tokens, so its text is inserted at once. The menu closes either way.

After a second, screen readers hear the `pending-announcement` prop, which comes from the [locale](/docs/getting-started/integrations/i18n/nuxt) by default.

::component-example
---
collapse: true
name: 'trigger-menu-pending-example'
---
::

### Prevent dismissal

Use the `dismissible` prop set to `false` to stop :kbd{value="Escape"}, an outside press and focus leaving from closing the menu. Choosing an item and the controller still close it. Use `@dismiss-attempt` to hear a refused dismissal made on purpose, like :kbd{value="Escape"}.

::component-example
---
collapse: true
name: 'trigger-menu-dismissible-example'
---
::

### With leading and trailing slots

Use the `#leading` and `#trailing` slots to put content inside the box, like a send button. They receive the text as `modelValue`, `open` and `ui`. The default slot renders inside the box too, after the textarea.

::component-example
---
collapse: true
name: 'trigger-menu-slots-example'
---
::

### With content top and bottom

Use the `#content-top` and `#content-bottom` slots to add content above and below the suggestions, like a heading or a hint. They get the `trigger` of the match, the `query` after it, the `argument` being typed and the `status` of the items.

::component-example
---
collapse: true
name: 'trigger-menu-content-slots-example'
---
::

### With a controller

Use `createTriggerMenuController()` to open or close the menu from outside.

::component-example
---
name: 'trigger-menu-controller-example'
---
::

## Parts

The TriggerMenu renders its textarea and its suggestions from `triggers`. To arrange the DOM yourself, import its parts from `@nuxt/ui/trigger-menu`. Each one comes with the classes of the TriggerMenu theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/trigger-menu) of the same name.

```vue
<script setup lang="ts">
import { TriggerMenu, TriggerMenuInput, TriggerMenuStatus, TriggerMenuContent, TriggerMenuEmpty, TriggerMenuList, TriggerMenuItem, TriggerMenuItemLeadingAvatar, TriggerMenuItemWrapper, TriggerMenuItemLabel, TriggerMenuItemDescription } from '@nuxt/ui/trigger-menu'

const people = [
  { value: 'benjamincanac', label: 'Benjamin Canac', avatar: 'https://github.com/benjamincanac.png' },
  { value: 'atinux', label: 'Sébastien Chopin', avatar: 'https://github.com/atinux.png' },
  { value: 'romhml', label: 'Romain Hamel', avatar: 'https://github.com/romhml.png' }
]
</script>

<template>
  <TriggerMenu :triggers="[{ char: '@', items: people }]" size="sm" class="w-80">
    <TriggerMenuInput placeholder="Type @ to mention someone…" aria-label="Message" :rows="3" />
    <TriggerMenuStatus />

    <TriggerMenuContent>
      <TriggerMenuEmpty>No one found</TriggerMenuEmpty>

      <TriggerMenuList v-slot="{ state }">
        <TriggerMenuItem v-for="person in (state.items as typeof people)" :key="person.value" :value="person.value" :label="person.label">
          <TriggerMenuItemLeadingAvatar :src="person.avatar" alt="" size="2xs" />

          <TriggerMenuItemWrapper>
            <TriggerMenuItemLabel>{{ person.label }}</TriggerMenuItemLabel>
            <TriggerMenuItemDescription>@{{ person.value }}</TriggerMenuItemDescription>
          </TriggerMenuItemWrapper>
        </TriggerMenuItem>
      </TriggerMenuList>
    </TriggerMenuContent>
  </TriggerMenu>
</template>
```

| Part | Renders |
| ---- | ---- |
| `TriggerMenu`{lang="ts-type"} | The `div` around the textarea. Takes the variants (`color`, `variant`, `size`, `highlight`, `leading`, `trailing`, `loading`), `ui`, `class` and the options of UI SDK's root, `triggers` included. Takes its size, its error color and its highlight from the Field and the ButtonGroup around it. |
| `TriggerMenuInput`{lang="ts-type"} | The textarea, which UI SDK writes the insertions to. |
| `TriggerMenuHint`{lang="ts-type"}, `TriggerMenuStatus`{lang="ts-type"} | The ghost text of the arguments still to type, and the live region for screen readers. |
| `TriggerMenuContent`{lang="ts-type"}, `TriggerMenuList`{lang="ts-type"} | The popup, a direct child of `TriggerMenu`, and the `div` that scrolls its items. |
| `TriggerMenuEmpty`{lang="ts-type"} | What shows while nothing matches. With it, the menu stays open. |
| `TriggerMenuGroup`{lang="ts-type"}, `TriggerMenuGroupLabel`{lang="ts-type"}, `TriggerMenuSeparator`{lang="ts-type"} | A group of items. |
| `TriggerMenuItem`{lang="ts-type"}, `TriggerMenuItemIcon`{lang="ts-type"} | An item, and the part that wraps its [Icon](/docs/components/icon). |
| `TriggerMenuLeading`{lang="ts-type"}, `TriggerMenuTrailing`{lang="ts-type"}, `TriggerMenuItemWrapper`{lang="ts-type"}, `TriggerMenuItemLabel`{lang="ts-type"}, `TriggerMenuItemDescription`{lang="ts-type"}, `TriggerMenuItemTrailing`{lang="ts-type"} | A `span` of the theme, for layout. |
| `TriggerMenuLeadingIcon`{lang="ts-type"}, `TriggerMenuTrailingIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `TriggerMenuLeadingAvatar`{lang="ts-type"}, `TriggerMenuItemLeadingAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |
| `TriggerMenuItemLeadingChip`{lang="ts-type"} | A [Chip](/docs/components/chip). |
| `TriggerMenuItems`{lang="ts-type"} | Renders the items given to its `items` prop as the parts above. |

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

::callout{icon="i-lucide-info" color="neutral"}
This component also supports all native `<textarea>` HTML attributes. They land on the textarea, and `class` lands on the box around it.
::

### Slots

:component-slots

### Emits

:component-emits

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `textareaRef`{lang="ts-type"} | `Ref<HTMLTextAreaElement \| undefined>`{lang="ts-type"} |
| `listRef`{lang="ts-type"} | `Ref<HTMLElement \| undefined>`{lang="ts-type"} |

### Keyboard

| Key | Does |
| --- | ---- |
| :kbd{value="ArrowDown"} :kbd{value="ArrowUp"} | Moves the highlight while the menu is open, the caret stays in the textarea |
| :kbd{value="Enter"} | Chooses the highlighted item. In a command's arguments, finishes once only optional ones are left |
| :kbd{value="Tab"} | Chooses the highlighted item, or accepts an argument and moves to the next |
| :kbd{value="Escape"} | Closes the menu, so typing on doesn't reopen it |
| :kbd{value="Control"} :kbd{value="Space"} | Reopens a closed match with the caret in it, `shortcut` changes the key |
| :kbd{value="Backspace"} | Past an argument's start, goes back to the previous argument |
| :kbd{value="mod"} :kbd{value="Z"} | After choosing an item, brings the query back. The textarea keeps its undo history |

## Theme

The parts follow UI SDK's TriggerMenu: each one has a `data-slot` like `trigger-menu-input` or `trigger-menu-item`, and shows its state through data attributes such as `data-open`, `data-highlighted` and `data-disabled`. The content has `data-trigger`, the `char` of the open trigger, to style each list its own way. It gets `data-has-icons` while one of its items has an icon, and each of those items `data-has-icon`. Its `data-modality` says whether the `keyboard` or a `pointer` moved the highlight, and its list has `aria-busy` while the items load, which the theme fades. The content has `data-starting-style` and `data-ending-style` while it opens and closes, which the theme transitions from.

:component-theme

## Changelog

:component-changelog
