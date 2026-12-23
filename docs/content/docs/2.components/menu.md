---
description: A menu to choose actions and settings from a button or a right click.
category: overlay
keywords:
  - dropdown
  - dropdown menu
  - context menu
  - actions
links:
  - label: Menu
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/menu
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Menu.vue
---

## Usage

Use a [Button](/docs/components/button) or any other component in the default slot of the Menu. It becomes the trigger: the Menu handles focus, arrow keys, typeahead and dismissal.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  items:
    - type: group
      label: My account
      items:
        - label: Profile
          icon: i-lucide-user
        - label: Billing
          icon: i-lucide-credit-card
        - label: Settings
          icon: i-lucide-cog
          shortcut: 'mod+alt+s'
    - type: separator
    - type: submenu
      label: Team
      icon: i-lucide-users
      items:
        - label: benjamincanac
          avatar:
            src: 'https://github.com/benjamincanac.png'
            loading: lazy
        - label: romhml
          avatar:
            src: 'https://github.com/romhml.png'
            loading: lazy
        - label: sandros94
          avatar:
            src: 'https://github.com/sandros94.png'
            loading: lazy
    - type: submenu
      label: Invite users
      icon: i-lucide-user-plus
      items:
        - label: Email
          icon: i-lucide-mail
        - label: Message
          icon: i-lucide-message-square
        - type: separator
        - type: submenu
          label: More
          icon: i-lucide-circle-plus
          items:
            - label: Import from Slack
              icon: i-simple-icons-slack
              to: 'https://slack.com'
              target: _blank
            - label: Import from Trello
              icon: i-simple-icons-trello
    - label: New team
      icon: i-lucide-plus
      shortcut: 'mod+alt+n'
    - type: separator
    - label: GitHub
      icon: i-simple-icons-github
      to: 'https://github.com/nuxt/ui'
      target: _blank
    - label: Support
      icon: i-lucide-life-buoy
      to: '/docs/components/menu'
    - label: API
      icon: i-lucide-cloud
      disabled: true
    - type: separator
    - label: Logout
      icon: i-lucide-log-out
      color: error
      shortcut: 'mod+alt+q'
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton icon="i-lucide-menu" color="neutral" variant="outline" />
---

:u-button{icon="i-lucide-menu" color="neutral" variant="outline"}
::

::note
The Menu renders no element of its own. The `class` prop and every other attribute land on the trigger, on the [right click area](#context-menu) when there is no trigger, or on the content when there is neither.

The Menu renders in place, next to its trigger, and shows in the browser's top layer. There is no portal: a press inside the menu bubbles to the elements around the trigger, so keep a Menu out of clickable cards and links, or stop the event there.
::

### Items

Use the `items` prop as an array of entries. A string is an item whose label and value match. An object is one of:

- an item, with or without `type: 'item'`{lang="ts-type"}
- [`{ type: 'checkbox' }`{lang="ts-type"}](#checkboxes), an item that checks and unchecks an option
- [`{ type: 'radio-group' }`{lang="ts-type"}](#radio-group), items that share one value
- [`{ type: 'group' }`{lang="ts-type"}](#groups-and-separators), items under an optional `label`
- [`{ type: 'separator' }`{lang="ts-type"}](#groups-and-separators), a line between items or groups
- [`{ type: 'submenu' }`{lang="ts-type"}](#submenus), a row that opens its own `items`

An item takes the following properties:

- `label?: string`{lang="ts-type"}
- `value?: string`{lang="ts-type"}, passed to `@action`. Defaults to the label.
- `description?: string`{lang="ts-type"}
- [`icon?: string`{lang="ts-type"}](#icons)
- [`mirror?: boolean`{lang="ts-type"}](#icons)
- `avatar?: AvatarProps`{lang="ts-type"}
- [`shortcut?: string`{lang="ts-type"}](#shortcuts)
- [`color?: "error" | "primary" | "secondary" | "success" | "info" | "warning" | "neutral"`{lang="ts-type"}](#with-color-items)
- [`destructive?: boolean`{lang="ts-type"}](#with-color-items)
- [`disabled?: boolean`{lang="ts-type"}](#disabled)
- [`loading?: boolean`{lang="ts-type"}](#with-pending-items)
- [`closeOnSelect?: boolean`{lang="ts-type"}](#keep-the-menu-open)
- [`slot?: string`{lang="ts-type"}](#with-custom-slot)
- [`onSelect?: (event: Event, details: ActionDetails) => unknown`{lang="ts-type"}](#run-an-action)
- `onClick?: (event: MouseEvent) => void`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, itemIcon?: ClassNameValue, itemLeadingAvatar?: ClassNameValue, itemWrapper?: ClassNameValue, itemLabel?: ClassNameValue, itemLabelExternalIcon?: ClassNameValue, itemDescription?: ClassNameValue, itemTrailing?: ClassNameValue, itemTrailingIcon?: ClassNameValue, shortcut?: ClassNameValue, itemIndicator?: ClassNameValue }`{lang="ts-type"}

You can pass any property from the [Link](/docs/components/link#props) component, like `to` or `target`. The item is then rendered as a link: :kbd{value="Enter"} follows it like a click, and keeps its target and modifier keys.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  items:
    - label: Profile
      description: View your profile
      icon: i-lucide-user
    - label: Billing
      description: Manage billing
      icon: i-lucide-credit-card
    - label: Documentation
      icon: i-lucide-book-open
      to: '/docs/components/menu'
    - label: GitHub
      icon: i-simple-icons-github
      to: 'https://github.com/nuxt/ui'
      target: _blank
    - label: API
      icon: i-lucide-cloud
      disabled: true
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton icon="i-lucide-menu" color="neutral" variant="outline" />
---

:u-button{icon="i-lucide-menu" color="neutral" variant="outline"}
::

::tip
Type your items with `MenuItem[]`{lang="ts-type"}. Custom fields go in its generic, like `MenuItem<{ id: number }>[]`{lang="ts-type"}, and reach the item slots typed.
::

### Run an action

Give an item an `onSelect` function, or listen to `@action` on the Menu, which runs for every plain item with its `value`, items in submenus included.

```vue
<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const items: MenuItem[] = [{
  label: 'Rename',
  onSelect: () => console.log('Rename')
}, {
  label: 'Duplicate',
  value: 'duplicate'
}]

function onAction(value: string) {
  console.log(value)
}
</script>

<template>
  <UMenu :items="items" @action="onAction">
    <UButton label="Actions" />
  </UMenu>
</template>
```

The `onSelect` of an item runs first, with the event that selected it and its `details`. `details.source` says how the item was chosen, like `'mouse'`, `'keyboard'` or `'agent'`. Call `event.preventDefault()` there to [keep the menu open](#keep-the-menu-open) and skip `@action`. Return a Promise from either to [keep the item pending](#with-pending-items) until it settles.

::note
Side effects belong in `onSelect` and `@action`, not in the `onClick` of an item or a `click` listener: a keyboard shortcut and an agent run an item without a click.
::

### Groups and separators

Use `type: 'group'` with `items` and an optional `label` to organize related actions. The label names the group for screen readers. Use `type: 'separator'` to divide items or groups, it is never a focus stop.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  items:
    - type: group
      label: Edit
      items:
        - Undo
        - Redo
    - type: separator
    - type: group
      label: Clipboard
      items:
        - Cut
        - Copy
        - Paste
    - type: separator
    - Select all
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="Edit" color="neutral" variant="outline" />
---

:u-button{label="Edit" color="neutral" variant="outline"}
::

### Submenus

Use `type: 'submenu'` with a `label` and `items` to add another level, as deep as needed. Hover or press the arrow key toward a submenu to open it. The pointer can travel diagonally into the submenu without choosing an item it passes over, and :kbd{value="Escape"} closes only the submenu.

A submenu takes `open`, `defaultOpen`, `onOpenChange`, `onOpenChangeComplete` and `controller` to control it, `disabled`, `delay`, `loop`, `debug`, and `content` to position it against its row.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  items:
    - Undo
    - Redo
    - type: separator
    - type: submenu
      label: Find
      items:
        - Find…
        - Find next
    - type: submenu
      label: Transform
      items:
        - type: submenu
          label: Case
          items:
            - Uppercase
            - Lowercase
        - Trim whitespace
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="Edit" color="neutral" variant="outline" />
---

:u-button{label="Edit" color="neutral" variant="outline"}
::

Use the `delay` prop to change the hover wait before a submenu opens, in milliseconds. It defaults to `100` and applies to the submenus directly inside the menu. Set `delay` on a submenu to change it for the next level.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  delay: 300
  items:
    - New file
    - type: submenu
      label: Open recent
      delay: 0
      items:
        - Roadmap.pdf
        - type: submenu
          label: More
          items:
            - Budget.xlsx
            - Team photo.jpg
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="File" color="neutral" variant="outline" />
---

:u-button{label="File" color="neutral" variant="outline"}
::

### Shortcuts

Use the `shortcut` property of an item to display its keys with [Kbd](/docs/components/kbd) components and set `aria-keyshortcuts`. `mod+s` reads as :kbd{value="⌘"} :kbd{value="S" class="ms-px"} on Apple platforms and :kbd{value="Ctrl"} :kbd{value="S" class="ms-px"} elsewhere.

The Menu also registers the shortcuts of its items: pressing one runs the item while the menu is closed, with its `onSelect` and the menu's `@action`. A link item then follows its `to` like a click would, unless its `onSelect` prevents the default. Set the `item-shortcuts` prop to `false` to only display them.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  itemShortcuts: true
  items:
    - label: New tab
      shortcut: 'mod+alt+t'
    - label: New window
      shortcut: 'mod+alt+w'
    - type: separator
    - label: Save as…
      shortcut: 'mod+alt+shift+s'
    - label: Print…
      shortcut: 'mod+alt+p'
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="File" color="neutral" variant="outline" />
---

:u-button{label="File" color="neutral" variant="outline"}
::

::note
The shortcuts are registered by the trigger of the menu, so they need the default slot. Letters and digits match physical keys.
::

::warning
A shortcut runs one item. When the same menu is repeated, like one per table row, the last one rendered runs it: set `:item-shortcuts="false"` on repeated menus.
::

Use the `trigger` prop with a `shortcut` to open the menu from anywhere on the page.

```vue
<template>
  <UMenu :items="items" :trigger="{ shortcut: 'mod+j' }">
    <UButton label="Open" />
  </UMenu>
</template>
```

### Icons

Use the `icon` property of an item to display an [Icon](/docs/components/icon). Screen readers and typeahead ignore it. Use the `mirror` property to flip an icon that points a way, like an arrow, in right-to-left text.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  items:
    - label: Copy link
      icon: i-lucide-link
    - label: Email
      icon: i-lucide-mail
    - label: Reply
      icon: i-lucide-reply
      mirror: true
    - type: separator
    - label: Download
      icon: i-lucide-download
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="Share" icon="i-lucide-share" color="neutral" variant="outline" />
---

:u-button{label="Share" icon="i-lucide-share" color="neutral" variant="outline"}
::

An item without a label, like an icon alone, needs an `aria-label`. The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to its row, the element its `class` goes to.

::tip
The content gets `data-has-icons` while one of its items has an icon, and each of those items `data-has-icon`. Use them in the `ui` prop to line up the text of the items that have none.
::

Use the `checked-icon`, `loading-icon` and `external-icon` props to change the icons of the Menu itself.

### Checkboxes

Use `type: 'checkbox'` with a `value` and a `label` for an item that toggles. A checkbox item keeps the menu open. Use `checked` with `onCheckedChange` to control it, or `defaultChecked` when you do not need to.

The Menu also emits `@checked-change` for every checkbox item, with the item's value in `details.value`.

::component-example
---
collapse: true
name: 'menu-checkbox-items-example'
---
::

::note
To ensure reactivity for the `checked` state of items, wrap your `items` array inside a `computed`.
::

### Radio group

Use `type: 'radio-group'` with a `name` and `items` to choose one value among several. A radio item keeps the menu open. Use `value` with `onValueChange` to control the group, or `defaultValue` when you do not need to.

The Menu also emits `@value-change` for every radio group, with the group's `name` in `details.group`.

::component-example
---
collapse: true
name: 'menu-radio-group-example'
---
::

### Context menu

Use the `#context` slot for an area that opens the menu at the pointer on a right click or a long press. Give the area a `tabindex` so :kbd{value="Shift"} :kbd{value="F10" class="ms-px"} and the context menu key can open it from the keyboard. A right click elsewhere in the area moves the open menu.

::component-example
---
collapse: true
name: 'menu-context-example'
---
::

The default slot and the `#context` slot can be used together, for a row with an actions button that also answers a right click. The `sideOffset` of 8px only applies under the button: opened from the area, the menu sits at the pointer with UI SDK's own offsets.

::component-example
---
collapse: true
name: 'menu-context-trigger-example'
---
::

Use the `context` prop to set a `payload` on the area, or `disabled` to leave the browser's own menu there.

### Content

Use the `content` prop to control how the Menu content is rendered, like its `align` or `side` for example. The menu flips or shifts when it does not fit, and `start` and `end` follow the reading direction.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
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
  items:
    - label: Profile
      icon: i-lucide-user
    - label: Billing
      icon: i-lucide-credit-card
    - label: Settings
      icon: i-lucide-cog
  content:
    align: start
    side: bottom
    sideOffset: 8
    alignOffset: 0
    collisionPadding: 8
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="Open" icon="i-lucide-menu" color="neutral" variant="outline" />
---

:u-button{label="Open" icon="i-lucide-menu" color="neutral" variant="outline"}
::

The `content` prop also takes:

- `anchor`{lang="ts-type"}: an element, a CSS selector or a point like `{ x, y }`{lang="ts-type"} to position the menu against, instead of its trigger.
- `arrowPadding`{lang="ts-type"}: the space kept between the [arrow](#arrow) and the corners of the menu.
- [`finalFocus`{lang="ts-type"}](#with-focus-after-closing): where focus goes when the menu closes.
- `keepMounted`{lang="ts-type"}: keeps the closed menu in the page, hidden, so its content keeps its state between opens.
- `container`{lang="ts-type"}: see [Container](#container).

### Arrow

Use the `arrow` prop to display an arrow on the Menu.

::component-code
---
prettier: true
collapse: true
ignore:
  - arrow
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  arrow: true
  items:
    - label: Profile
      icon: i-lucide-user
    - label: Billing
      icon: i-lucide-credit-card
    - label: Settings
      icon: i-lucide-cog
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="Open" icon="i-lucide-menu" color="neutral" variant="outline" />
---

:u-button{label="Open" icon="i-lucide-menu" color="neutral" variant="outline"}
::

::note
A sheet has nothing to point at, so the arrow isn't rendered in one. A [context menu](#context-menu) opens with its corner at the pointer, so leave the arrow out of it.
::

### Size

Use the `size` prop to control the size of the Menu.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  size: xl
  items:
    - label: Profile
      icon: i-lucide-user
    - label: Billing
      icon: i-lucide-credit-card
    - label: Settings
      icon: i-lucide-cog
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton size="xl" label="Open" icon="i-lucide-menu" color="neutral" variant="outline" />
---

:u-button{size="xl" label="Open" icon="i-lucide-menu" color="neutral" variant="outline"}
::

::warning
The `size` prop will not be proxied to the Button, you need to set it yourself.
::

### Modal

Use the `modal` prop to control what an outside press does. It defaults to `'pointer'`: the press only closes the menu. With `true` the Menu also locks scrolling and makes the rest of the page inert. With `false` the press reaches what it hits after closing the menu.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  modal: false
  items:
    - label: Profile
      icon: i-lucide-user
    - label: Billing
      icon: i-lucide-credit-card
    - label: Settings
      icon: i-lucide-cog
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="Open" icon="i-lucide-menu" color="neutral" variant="outline" />
---

:u-button{label="Open" icon="i-lucide-menu" color="neutral" variant="outline"}
::

### Presentation

Use the `presentation` prop to show the Menu as a sheet that slides up from the bottom of the screen. With `'auto'` it does so on small touch screens and stays a popover elsewhere, with `'sheet'` always. A sheet keeps the menu roles and keys, submenus replace the current level, and it can be dragged down to dismiss. A [context menu](#context-menu) is always a popover.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
external:
  - items
externalTypes:
  - MenuItem[]
items:
  presentation:
    - popover
    - auto
    - sheet
props:
  presentation: sheet
  items:
    - label: Share
      icon: i-lucide-share
    - label: Copy link
      icon: i-lucide-link
    - type: submenu
      label: Move to
      icon: i-lucide-folder
      items:
        - Inbox
        - Archive
    - type: separator
    - label: Delete
      icon: i-lucide-trash
      destructive: true
slots:
  default: |

    <UButton label="Options" color="neutral" variant="outline" />
---

:u-button{label="Options" color="neutral" variant="outline"}
::

::tip
The content gets `data-presentation="sheet"` or `data-presentation="popover"`. The color the page dims to behind a sheet is the `--sheet-backdrop` CSS variable.
::

### Keyboard navigation

Arrow keys wrap from the last item to the first. Use the `loop` prop set to `false` to stop at the ends. Typing finds an item by its `label`.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  loop: false
  items:
    - label: Online
    - label: Away
    - label: Do not disturb
      description: Notifications are muted
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="Status" color="neutral" variant="outline" />
---

:u-button{label="Status" color="neutral" variant="outline"}
::

::note
A menu holds items, groups and separators. For a text field beside a list of choices, like a search box, use a [Popover](/docs/components/popover) or a [Combobox](/docs/components/combobox).
::

### Disabled

Use the `disabled` prop to stop the trigger and the right click area from opening the Menu. Use `disabled` on an item to stop it from running: it stays focusable, so people can discover it.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - ui.content
external:
  - items
externalTypes:
  - MenuItem[]
props:
  disabled: true
  items:
    - label: Profile
      icon: i-lucide-user
    - label: Billing
      icon: i-lucide-credit-card
    - label: Settings
      icon: i-lucide-cog
  ui:
    content: 'w-48'
slots:
  default: |

    <UButton label="Open" icon="i-lucide-menu" color="neutral" variant="outline" />
---

:u-button{label="Open" icon="i-lucide-menu" color="neutral" variant="outline"}
::

A disabled trigger can't receive focus. Use the `trigger` prop with `focusableWhenDisabled` to keep it in the tab order, so it can host a [Tooltip](/docs/components/tooltip) that says why.

```vue
<template>
  <UMenu :items="items" :trigger="{ disabled: true, focusableWhenDisabled: true }">
    <UButton label="Locked" />
  </UMenu>
</template>
```

### Container

The Menu renders in place and uses the top layer. Use the `container` prop to render it into another element instead, like a container inside a shadow root or an iframe. Pass the element once it exists. Submenus stay inside their parent.

```vue
<script setup lang="ts">
const panel = useTemplateRef('panel')
</script>

<template>
  <div ref="panel" />

  <UMenu :items="items" :container="panel">
    <UButton label="Open" />
  </UMenu>
</template>
```

## Examples

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
collapse: true
name: 'menu-open-example'
---
::

::note
In this example, the `shortcut` of the `trigger` prop toggles the Menu when pressing :kbd{value="O"}.
::

### With open change events

Use `@open-change` to know why the Menu opens or closes: `details.reason` is one of `trigger-press`, `item-press`, `outside-press`, `escape-key`, `focus-out`, `shortcut`, `swipe`, `imperative` and others. Call `details.cancel()` to refuse the change, `v-model:open` then stays as it is.

Use `@open-change-complete` to run code once the Menu has finished opening or closing, after its animation.

::component-example
---
collapse: true
name: 'menu-open-change-example'
---
::

### Prevent dismissal

Use the `dismissible` prop set to `false` to stop :kbd{value="Escape"}, an outside press, focus leaving and a swipe from closing the Menu. The trigger and its items still close it. Use `@dismiss-attempt` to hear each refused dismissal.

::component-example
---
collapse: true
name: 'menu-dismissible-example'
---
::

### Keep the menu open

A plain item closes the menu when selected, checkbox and radio items keep it open. Use the `closeOnSelect` property of an item to change either. The `onSelect` of an item can also call `event.preventDefault()` to keep the menu open for one press.

::component-example
---
collapse: true
name: 'menu-keep-open-example'
---
::

### With pending items

Return a Promise from the `onSelect` of an item or from `@action` to keep the item pending until it settles. It shows the loading icon and gets `data-pending`, `aria-busy` and `aria-disabled`, the menu stays open, and choosing it again does nothing. The menu closes once the Promise resolves, a rejection keeps it open.

After a second, screen readers hear the `pending-announcement` prop, which comes from the [locale](/docs/getting-started/integrations/i18n/nuxt) by default.

::component-example
---
collapse: true
name: 'menu-pending-example'
---
::

::tip
Use the `loading` property of an item to show the loading icon yourself.
::

### With color items

Use the `color` property to highlight an item with a color. Use the `destructive` property for a dangerous action, like Delete: it sets `data-destructive` and gives the item the `error` color.

::component-example
---
collapse: true
name: 'menu-color-items-example'
---
::

### With focus after closing

When the Menu closes with focus inside it, focus returns to the trigger. If an action moves people on to something else, set `finalFocus` in the `content` prop to a CSS selector, an element or a function returning one, or to `'none'` to leave focus where the action put it.

::component-example
---
collapse: true
name: 'menu-final-focus-example'
---
::

### With triggers outside the menu

Use the `controller` prop to open one Menu from several places, like one menu for every row of a table. Create it with `createMenuController()`{lang="ts-type"} and open it with a `payload` and an `anchor`: the Promise resolves once the menu closes, with the reason.

The payload is read with `getPayload()`{lang="ts-type"}, given to the `#content-top` and `#content-bottom` slots, and reported by `@payload-change`. The controller also has `close()`{lang="ts-type"}, `toggle()`{lang="ts-type"}, `setOpen()`{lang="ts-type"}, `isOpen()`{lang="ts-type"} and `focus()`{lang="ts-type"}.

::component-example
---
collapse: true
name: 'menu-controller-example'
---
::

::note
A button that opens the menu this way does not show `aria-expanded`. For triggers that do, and that take focus back when the menu closes, use the `MenuTrigger` part of `@nuxt/ui/menu` with the same `controller` and a `payload`. It is a [Button](/docs/components/button) and takes its props.
::

```vue
<script setup lang="ts">
import { MenuTrigger } from '@nuxt/ui/menu'

const menu = createMenuController<File>()
</script>

<template>
  <MenuTrigger
    v-for="file in files"
    :key="file.name"
    :controller="menu"
    :payload="file"
    icon="i-lucide-ellipsis"
    :aria-label="`Actions for ${file.name}`"
  />

  <UMenu :controller="menu" :items="items" />
</template>
```

### With custom slot

Use the `slot` property to customize a specific item.

You have access to the following slots:

- `#{{ item.slot }}`{lang="ts-type"}
- `#{{ item.slot }}-leading`{lang="ts-type"}
- `#{{ item.slot }}-label`{lang="ts-type"}
- `#{{ item.slot }}-description`{lang="ts-type"}
- `#{{ item.slot }}-trailing`{lang="ts-type"}

::component-example
---
collapse: true
name: 'menu-custom-slot-example'
---
::

::tip{to="#slots"}
You can also use the `#item`, `#item-leading`, `#item-label`, `#item-description` and `#item-trailing` slots to customize all items. They receive `active` for a link to the current route, `checked` for a checkbox or radio item, `pending` while the item's Promise runs and `error` with the reason once it rejects.
::

### With trigger content width

You can expand the content to the full width of its button by adding the `w-(--anchor-width)` class on the `ui.content` slot.

::component-example
---
collapse: true
name: 'menu-content-width-example'
---
::

::tip
You can also change the content width globally in your `app.config.ts`:

```ts
export default defineAppConfig({
  ui: {
    menu: {
      slots: {
        content: 'w-(--anchor-width)'
      }
    }
  }
})
```
::

## Parts

The Menu renders its items from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/menu`. Each one comes with the classes of the Menu theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/menu) of the same name.

```vue
<script setup lang="ts">
import { Menu, MenuTrigger, MenuContent, MenuList, MenuGroup, MenuGroupLabel, MenuSeparator, MenuItem, MenuItemIcon, MenuItemWrapper, MenuItemLabel } from '@nuxt/ui/menu'
</script>

<template>
  <Menu size="sm">
    <MenuTrigger label="Account" color="neutral" variant="outline" />

    <MenuContent>
      <header class="px-2 py-1.5 text-xs text-muted">
        Signed in as Ada
      </header>

      <MenuList>
        <MenuGroup>
          <MenuGroupLabel>Account</MenuGroupLabel>

          <MenuItem value="profile" shortcut="mod+p">
            <MenuItemIcon>
              <UIcon name="i-lucide-user" />
            </MenuItemIcon>

            <MenuItemWrapper>
              <MenuItemLabel>Profile</MenuItemLabel>
            </MenuItemWrapper>
          </MenuItem>
        </MenuGroup>

        <MenuSeparator />

        <MenuItem value="delete" destructive>
          <MenuItemIcon>
            <UIcon name="i-lucide-trash" />
          </MenuItemIcon>

          <MenuItemWrapper>
            <MenuItemLabel>Delete</MenuItemLabel>
          </MenuItemWrapper>
        </MenuItem>
      </MenuList>
    </MenuContent>
  </Menu>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Menu`{lang="ts-type"} | No element. Takes the variants (`size`, `arrow`), `ui`, and the options of UI SDK's root. |
| `MenuTrigger`{lang="ts-type"} | A [Button](/docs/components/button) that opens the menu, with its props. With a `#render` slot it binds to what you render. With a `controller`, it works outside a `Menu`. |
| `MenuContextTrigger`{lang="ts-type"} | The area a right click opens the menu from. |
| `MenuContent`{lang="ts-type"}, `MenuArrow`{lang="ts-type"}, `MenuList`{lang="ts-type"} | The popup, a direct child of `Menu`, and the `div` that scrolls its items, with `role="presentation"` like in `UMenu`. |
| `MenuGroup`{lang="ts-type"}, `MenuGroupLabel`{lang="ts-type"}, `MenuSeparator`{lang="ts-type"} | A group of items. |
| `MenuItem`{lang="ts-type"}, `MenuCheckboxItem`{lang="ts-type"}, `MenuRadioGroup`{lang="ts-type"}, `MenuRadioItem`{lang="ts-type"} | An item. The three kinds share the classes of the `item` slot, and each takes `color`, `active` and `loading` for itself. A `destructive` item without a `color` of its own reads as an `error` one, and a `shortcut` shows its keys at the end of the item. |
| `MenuSub`{lang="ts-type"}, `MenuSubTrigger`{lang="ts-type"}, `MenuSubContent`{lang="ts-type"} | A submenu. Its trigger has the classes of an item, its content the ones of the content. |
| `MenuItemIcon`{lang="ts-type"}, `MenuItemIndicator`{lang="ts-type"}, `MenuShortcut`{lang="ts-type"} | The parts inside an item. `MenuItemIcon` wraps an [Icon](/docs/components/icon) and takes `active` and `loading` for itself. |
| `MenuItemWrapper`{lang="ts-type"}, `MenuItemLabel`{lang="ts-type"}, `MenuItemDescription`{lang="ts-type"}, `MenuItemTrailing`{lang="ts-type"} | A `span` of the theme, for layout. |
| `MenuItemLabelExternalIcon`{lang="ts-type"}, `MenuItemTrailingIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `MenuItemLeadingAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |
| `MenuItems`{lang="ts-type"} | Renders the items given to its `items` prop as the parts above. |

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

## Theme

:component-theme

The parts of the Menu carry state attributes to style them from the `ui` prop:

| Part | Attributes |
| --- | --- |
| `content` | `data-open`, `data-closed`, `data-starting-style`, `data-ending-style`, `data-side`, `data-align`, `data-presentation`, `data-nested` on a submenu, `data-has-icons`, `data-modality` |
| `item` | `data-highlighted`, `data-disabled`, `data-pending`, `data-destructive`, `data-has-icon`, `data-checked` and `data-unchecked` on checkbox and radio items, `data-open` on the row of an open submenu |
| `itemIndicator` | `data-checked`, `data-unchecked` |
| `itemIcon` | `data-mirror` |
| the trigger and the right click area | `data-open`, `data-closed`, `data-disabled` on the area |

The content also sets CSS variables: `--anchor-width` and `--anchor-height` for the size of the trigger, `--available-width` and `--available-height` for the room beside it, `--transform-origin` to scale from the right place and `--arrow-offset` for the arrow. Opening and closing are transitions on `data-starting-style` and `data-ending-style`.

As a [sheet](#presentation), the content also gets `--drawer-progress`, `--drawer-dim`, `--drawer-expand` and `--drawer-stack`, and reads `--sheet-backdrop` for the color the page dims to. The element around it, `[data-slot="menu-viewport"]`, carries `--keyboard-inset`, `--visual-viewport-width`, `--visual-viewport-height` and `--visual-viewport-top`.

## Changelog

:component-changelog
