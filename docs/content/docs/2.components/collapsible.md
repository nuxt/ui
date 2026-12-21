---
description: A collapsible element to toggle visibility of its content.
category: element
keywords:
  - disclosure
  - expand
links:
  - label: Collapsible
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/collapsible
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Collapsible.vue
---

## Usage

Use a [Button](/docs/components/button) or any other component in the default slot of the Collapsible.

Then, use the `#panel` slot to add the content displayed when the Collapsible is open.

::component-code
---
prettier: true
ignore:
  - class
props:
  class: 'flex flex-col gap-2 w-48'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-down" block />

  panel: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-down" block}

#panel
:placeholder{class="h-48"}
::

### Keep Mounted

A closed panel is unmounted. Use the `keep-mounted` prop to keep it in the page, hidden, so it keeps its state.

::component-code
---
prettier: true
ignore:
  - class
props:
  keepMounted: true
  class: 'flex flex-col gap-2 w-48'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-down" block />

  panel: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-down" block}

#panel
:placeholder{class="h-48"}
::

::note
You can inspect the DOM to see the panel being rendered.
::

### Find in Page

Use the `hidden-until-found` prop to keep the closed panel in the page with `hidden="until-found"`. The browser's find in page matches its text and opens the Collapsible at once, without an animation.

::component-code
---
prettier: true
ignore:
  - class
props:
  hiddenUntilFound: true
  class: 'flex flex-col gap-2 w-48'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-down" block />

  panel: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-down" block}

#panel
:placeholder{class="h-48"}
::

### Disabled

Use the `disabled` prop to disable the trigger. The `open` prop and the controller can still open and close the panel.

::component-code
---
prettier: true
ignore:
  - class
props:
  class: 'flex flex-col gap-2 w-48'
  disabled: true
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-down" block />

  panel: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-down" block}

#panel
:placeholder{class="h-48"}
::

## Examples

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'collapsible-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the Collapsible by pressing :kbd{value="O"}.
::

::tip
This lets you move the trigger outside of the Collapsible or remove it entirely.
::

### With a controller

Every Collapsible has a controller, exposed through a template ref, to open and close it from anywhere. Its `focus()` method moves focus back to the trigger.

This example logs each change with its reason. The Done button closes the panel and returns focus to the trigger.

::component-example
---
name: 'collapsible-controller-example'
---
::

::tip
You can also pass your own controller to the `controller` prop, created with `createCollapsibleController()`.
::

::note
To refuse a change, call `details.cancel()` in `@open-change`. `v-model:open` is then left as it was.
::

### With rotating icon

Here is an example with a rotating icon in the Button that indicates the open state of the Collapsible. The trigger carries `data-open` while the panel is open.

::component-example
---
name: 'collapsible-icon-example'
---
::

### With a custom transition

The panel sets its measured height as `--collapsible-panel-height` while it opens or closes. It has `data-starting-style` on its first frame and `data-ending-style` while it closes, and stays mounted until the transition ends. Override the transition with the `ui` prop. The `open-change-complete` event runs once it ends.

::component-example
---
name: 'collapsible-transition-example'
---
::

## Parts

To arrange the DOM yourself, import the parts of the Collapsible from `@nuxt/ui/collapsible`. Each one comes with the classes of the Collapsible theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/collapsible) of the same name.

```vue
<script setup lang="ts">
import { Collapsible, CollapsibleTrigger, CollapsiblePanel } from '@nuxt/ui/collapsible'
</script>

<template>
  <Collapsible>
    <h3>
      <CollapsibleTrigger>Order #4189</CollapsibleTrigger>
    </h3>
    <p>3 items, shipped on Monday</p>

    <CollapsiblePanel>Linen shirt, wool scarf, leather belt.</CollapsiblePanel>
  </Collapsible>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Collapsible`{lang="ts-type"} | A `div`. Takes `ui`, `class` and `as`. |
| `CollapsibleTrigger`{lang="ts-type"} | A `button`, laid out like the trigger of an [Accordion](/docs/components/accordion). |
| `CollapsiblePanel`{lang="ts-type"} | A `div`. Takes `as`. |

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

The `open-change` event receives the new state and its `details`: the `reason`, the DOM `event` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `trigger-press`{lang="ts-type"} | A click, a tap, Enter or Space on the trigger. |
| `find-in-page`{lang="ts-type"} | The browser's find in page matched text in the closed panel. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `CollapsibleController`{lang="ts-type"}, with `isOpen()`, `setOpen(open)`, `open()`, `close()`, `toggle()` and `focus()` |

::note
Every write method runs the `open-change` event like a press, and returns `false` when the change is canceled or does nothing.
::

## Theme

:component-theme

## Changelog

:component-changelog
