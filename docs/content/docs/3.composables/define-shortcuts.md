---
title: defineShortcuts
description: 'A composable to define keyboard shortcuts in your app.'
links:
  - label: Shortcuts
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/utilities/shortcuts
---

## Usage

Use the auto-imported `defineShortcuts` composable to define keyboard shortcuts.

```vue
<script setup lang="ts">
const open = ref(false)

defineShortcuts({
  'mod+k': () => {
    open.value = true
  }
})
</script>
```

- Shortcuts are registered in the same registry as the shortcuts of the components, like a `Menu` item's `shortcut`, and removed when the component unmounts.
- `mod` is `⌘ Command` on Apple platforms and `Ctrl` elsewhere.
- Page shortcuts pause while a modal `Dialog` or `Drawer` is open, and the topmost open layer wins when two share the same keys.
- Plain keys wait while focus is in a text field, shortcuts with `mod`, `ctrl`, `meta` or `alt` run there too.

::tip{to="/docs/components/kbd"}
Learn how to display shortcuts in components in the **Kbd** component documentation.
::

## API

`defineShortcuts(config: MaybeRefOrGetter<ShortcutsConfig>): () => void`{lang="ts-type"}

Define keyboard shortcuts for your application. Returns a function that removes them, in case you need to stop the shortcuts before the component unmounts.

### Parameters

::field-group

  ::field{name="config" type="MaybeRefOrGetter<ShortcutsConfig>" required}
  An object where keys are shortcut definitions and values are either handler functions or shortcut configuration objects. Pass a `ref` or a getter to update the shortcuts reactively. A value of `false`, `null` or `undefined` skips that shortcut, which is how you enable one conditionally.
  ::
::

### Shortcut definition

Shortcuts are defined using the following format:

- Single key, like `'a'`, `'1'`, `'?'` or `'escape'`.
- Key combinations: Use `+` to join keys, like `'mod+k'` or `'ctrl+shift+f'`.
- Several keys for one action: Use a space between them, like `'mod+shift+z mod+y'`.

Key sequences, like `'g then d'`, are not supported yet.

### Modifiers

- `mod`: Represents `⌘ Command` on Apple platforms and `Ctrl` on other platforms
- `meta` / `cmd`: Represents `⌘ Command` on Apple platforms and the Windows key elsewhere
- `ctrl`: Represents `Ctrl` on all platforms
- `shift`: Used for alphabetic keys when Shift is required. A symbol like `?` matches whichever way the keyboard types it
- `alt` / `option`: Represents `⌥ Option` on Apple platforms and `Alt` on other platforms. Letters, digits and punctuation held with it match by physical key, since Option rewrites the character on macOS

Letters and digits also match by physical key when the keyboard layout types another alphabet, like Arabic or Hebrew.

### Special keys

Use these names to match special keys.

- `escape`: Triggers on Esc key
- `enter`: Triggers on Enter key
- `up`, `down`, `left`, `right`: Trigger on respective arrow keys
- `tab`: Triggers on Tab key
- `backspace`: Triggers on Backspace key
- `delete`: Triggers on Delete key
- `space`: Triggers on the space bar
- `home`, `end`, `pageup`, `pagedown`: Trigger on respective navigation keys

### Shortcut configuration

Each shortcut can be defined as a function or an object with the following properties:

`interface ShortcutConfig { handler: (event: KeyboardEvent) => void; allowInInput?: boolean | 'modifier'; when?: () => boolean; scope?: string; layer?: MaybeRefOrGetter<Element | null | undefined>; repeat?: boolean; description?: string }`{lang="ts-type"}

#### Parameters

::field-group
  ::field{name="handler" type="(event: KeyboardEvent) => void" required}
  Function to be executed when the shortcut is triggered. It receives the originating `KeyboardEvent`, already marked as handled.
  ::

  ::field{name="allowInInput" type="boolean | 'modifier'"}
  Controls whether the shortcut runs while focus is in a text field:
  - `'modifier'` (default): Only when its keys hold `mod`, `ctrl`, `meta` or `alt`
  - `true`: Always
  - `false`: Never, like an undo that leaves the field's own undo alone
  ::

  ::field{name="when" type="() => boolean"}
  Checked each time the keys are pressed. The shortcut runs while it returns `true`, and the keys pass through to the browser the rest of the time.
  ::

  ::field{name="scope" type="string"}
  A named scope. The shortcut runs only while that scope is on, see [Limit a shortcut to an area](#limit-a-shortcut-to-an-area).
  ::

  ::field{name="layer" type="MaybeRefOrGetter<Element | null | undefined>"}
  An element inside a popup. The shortcut then belongs to that popup: it runs only while the popup is open, above a modal too.
  ::

  ::field{name="repeat" type="boolean"}
  Whether it runs again while the keys are held down. Defaults to `false`.
  ::

  ::field{name="description" type="string"}
  What the shortcut does, for a help screen that lists the shortcuts, see [List the shortcuts](#list-the-shortcuts).
  ::
::

## Examples

### Basic usage

```vue
<script setup lang="ts">
defineShortcuts({
  '?': () => openHelpModal(),
  'mod+k': () => openCommandPalette()
})
</script>
```

### With input focus handling

Use `allowInInput` to run a plain key in a text field, and `when` to limit it to one field.

```vue
<template>
  <UInput v-model="query" name="queryInput" />
</template>

<script setup lang="ts">
const query = ref('')

defineShortcuts({
  enter: {
    allowInInput: true,
    when: () => (document.activeElement as HTMLInputElement | null)?.name === 'queryInput',
    handler: () => performSearch()
  },
  escape: {
    allowInInput: true,
    handler: () => clearSearch()
  }
})
</script>
```

### Limit a shortcut to an area

Give shortcuts a `scope` and turn it on with `shortcuts.setScope` while their area has focus. Scope names are shared, so the shortcuts of one name turn on together.

```vue
<script setup lang="ts">
import { shortcuts } from '@nuxt/ui/composables'

const text = ref('')

defineShortcuts({
  escape: {
    scope: 'note',
    allowInInput: true,
    handler: () => {
      text.value = ''
    }
  }
})

onScopeDispose(() => shortcuts.setScope('note', false))
</script>

<template>
  <UTextarea
    v-model="text"
    aria-label="Note"
    @focus="shortcuts.setScope('note', true)"
    @blur="shortcuts.setScope('note', false)"
  />
</template>
```

### List the shortcuts

Call `shortcuts.list()` when a help screen opens. It returns the shortcuts that can run now, with their `keys`, the `hint` formatted for the platform and their `description`.

```vue
<script setup lang="ts">
import { shortcuts } from '@nuxt/ui/composables'

const open = ref(false)
const list = ref<ReturnType<typeof shortcuts.list>>([])

defineShortcuts({
  '?': {
    description: 'Show the shortcuts',
    handler: () => {
      list.value = shortcuts.list()
      open.value = true
    }
  }
})
</script>
```

### Show the keys

Use the auto-imported `useShortcutHint` to show the keys of a shortcut on a custom button. It returns the `text` formatted for the platform, like `⌘S` or `Ctrl+S`, and the matching `ariaKeyshortcuts`, as computed refs.

```vue
<script setup lang="ts">
defineShortcuts({
  'mod+s': () => save()
})

const { text, ariaKeyshortcuts } = useShortcutHint('mod+s')
</script>

<template>
  <button type="button" :aria-keyshortcuts="ariaKeyshortcuts" @click="save">
    Save <kbd aria-hidden="true">{{ text }}</kbd>
  </button>
</template>
```

Outside of a component, import `formatShortcut` for the text or `ariaKeyshortcuts` for the attribute from `@nuxt/ui/composables`.
