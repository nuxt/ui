---
description: A popup that reveals information when hovering over an element.
category: overlay
keywords:
  - hint
links:
  - label: Tooltip
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/tooltip
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Tooltip.vue
---

## Usage

Use a [Button](/docs/components/button) or any other component in the default slot of the Tooltip.

The Tooltip renders no element of its own. The `class` prop and every other attribute land on the trigger, or on the content when there is no trigger.

::component-code
---
prettier: true
ignore:
  - text
props:
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Text

Use the `text` prop to set the content of the Tooltip.

::component-code
---
prettier: true
props:
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Kbds

Use the `kbds` prop to render [Kbd](/docs/components/kbd) components in the Tooltip.

::component-code
---
prettier: true
ignore:
  - text
  - kbds
props:
  text: 'Open on GitHub'
  kbds:
    - meta
    - G
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

::tip
You can use special keys like `meta` that displays as `⌘` on macOS and `Ctrl` on other platforms.
::

### Delay

Use the `delay` prop to change the delay before the Tooltip appears. For example, you can make it appear instantly by setting it to `0`. While another tooltip is open, or was a moment ago, the next one opens at once.

::component-code
---
prettier: true
ignore:
  - text
props:
  delay: 0
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

::tip
This can be configured globally through the `tooltip.delay` default in your `app.config.ts` or `<UTheme :props>`.
::

### Content

Use the `content` prop to control how the Tooltip content is rendered, like its `align` or `side` for example. It opens on the `top` side by default.

::tip
This can be configured globally through the `tooltip.content` default in your `app.config.ts` or `<UTheme :props>`.
::

::component-code
---
prettier: true
ignore:
  - text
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
    side: top
    sideOffset: 8
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Arrow

Use the `arrow` prop to display an arrow on the Tooltip.

::component-code
---
prettier: true
ignore:
  - text
  - arrow
props:
  arrow: true
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Disabled

Use the `disabled` prop to disable the Tooltip.

::component-code
---
prettier: true
ignore:
  - text
props:
  disabled: true
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Shortcut

Use the `shortcut` prop to show a keyboard shortcut as a hint, like `mod+s`, written for the platform: `⌘S` on Apple platforms, `Ctrl+S` elsewhere. The trigger gets `aria-keyshortcuts`. The `kbds` prop gives the same hint from a list of keys.

::component-code
---
prettier: true
ignore:
  - text
props:
  shortcut: 'mod+s'
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

::note
It's only a hint: bind the keys with [`defineShortcuts`](/docs/composables/define-shortcuts).
::

### Type

The Tooltip names a trigger that has no name of its own, like an icon button, and describes any other. Use the `type` prop to choose: `label` or `description`.

### Touch

A tap on a touch screen only presses the trigger. Use the `toggleable` prop for an info button whose only job is the tooltip: pressing it opens and closes the Tooltip, so touch screens show it too.

::component-code
---
prettier: true
ignore:
  - text
props:
  toggleable: true
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Keep open on press

Pressing the trigger closes the Tooltip. Set the `close-on-press` prop to `false` to keep it open, like for a copy button whose tooltip turns into "Copied".

::component-code
---
prettier: true
ignore:
  - text
props:
  closeOnPress: false
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Close delay

Use the `close-delay` prop to wait before the Tooltip closes once the pointer leaves the trigger and the Tooltip.

::component-code
---
prettier: true
ignore:
  - text
props:
  closeDelay: 300
  text: 'Open on GitHub'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Disabled buttons

A natively disabled button never shows its Tooltip. Set `focusable-when-disabled` on the Button instead, which keeps it focusable and hoverable while it stays disabled.

## Examples

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'tooltip-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the Tooltip by pressing :kbd{value="O"}.
::

### Truncated text

To show a Tooltip only when text is cut off, cancel the open in `@open-change` when the text fits. `type="label"` keeps screen readers from hearing the name twice.

::component-example
---
name: 'tooltip-truncated-example'
---
::

### Shared tooltip

A toolbar, a chart or a long list can share one Tooltip instead of rendering one per item. Connect the triggers and the Tooltip to one `createTooltipController()`. Each trigger passes a `payload`, which the `content` slot reads from `state.payload`.

::component-example
---
name: 'tooltip-shared-example'
---
::

::tip
`controller.open({ payload, anchor })` opens the Tooltip from code. The Tooltip also exposes its own controller through a template ref.
::

### With following cursor

You can make the Tooltip follow the cursor when hovering over an element using the `anchor` of the `content` prop. It takes an element, a CSS selector, a point like `{ x, y }`, or anything with `getBoundingClientRect()`, and it's read on every position check:

::component-example
---
name: 'tooltip-cursor-example'
---
::

### In a container

Tooltips render in place and show in the browser's top layer, so no ancestor clips or covers them. Use the `container` prop to render the Tooltip somewhere else, like a shadow root or an iframe. The `content` prop takes a `container` too.

## Parts

The Tooltip renders its text and its shortcut for you. To arrange the DOM yourself, import its parts from `@nuxt/ui/tooltip`. Each one comes with the classes of the Tooltip theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/tooltip) of the same name.

```vue
<script setup lang="ts">
import { Tooltip, TooltipTrigger, TooltipContent, TooltipText, TooltipKbds, TooltipShortcut } from '@nuxt/ui/tooltip'
</script>

<template>
  <Tooltip shortcut="mod+s">
    <TooltipTrigger>
      <template #render="{ props }">
        <UButton v-bind="props" label="Save" color="neutral" variant="subtle" />
      </template>
    </TooltipTrigger>

    <TooltipContent>
      <UIcon name="i-lucide-save" class="size-3.5" />

      <TooltipText>Save the draft</TooltipText>

      <TooltipKbds>
        <UKbd size="sm">
          <TooltipShortcut />
        </UKbd>
      </TooltipKbds>
    </TooltipContent>
  </Tooltip>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Tooltip`{lang="ts-type"} | No element. Takes `ui` and the options of UI SDK's root. |
| `TooltipTrigger`{lang="ts-type"} | What the tooltip describes, bound through its `#render` slot. With a `controller`, it works outside a `Tooltip`. |
| `TooltipContent`{lang="ts-type"}, `TooltipArrow`{lang="ts-type"} | The popup. |
| `TooltipShortcut`{lang="ts-type"} | The `shortcut` of the root as plain text, announced with the trigger. Put it in a [Kbd](/docs/components/kbd) inside `TooltipKbds`, as the Tooltip does. |
| `TooltipText`{lang="ts-type"}, `TooltipKbds`{lang="ts-type"} | A `span` of the theme, for the text and the keys. |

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

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `TooltipController`{lang="ts-type"}, with `open({ payload, anchor })`, `close()`, `setOpen()`, `toggle()`, `isOpen()`, `getPayload()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
