---
description: A dialog window that can be used to display a message or request user input.
category: overlay
keywords:
  - dialog
  - popup
  - confirm
  - alert dialog
links:
  - label: Dialog
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/dialog
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Dialog.vue
---

## Usage

Use a [Button](/docs/components/button) or any other component in the default slot of the Dialog.

::note
The Dialog renders no element of its own. The `class` prop lands on the trigger, or on the content when there is no trigger, and every other attribute lands on the content.
::

Then, use the `#body` slot to add the content displayed when the Dialog is open.

::component-example
---
prettier: true
collapse: true
name: 'dialog-example'
---
::

::tip
You can use the `#header` and `#footer` slots to customize the Dialog's content, or the `#content` slot to replace it entirely.
::

### Title

Use the `title` prop to set the title of the Dialog's header.

::component-code
---
prettier: true
props:
  title: 'Dialog with title'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Description

Use the `description` prop to set the description of the Dialog's header.

::component-code
---
prettier: true
ignore:
  - title
props:
  title: 'Dialog with description'
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Close

Use the `close` prop to customize or hide the close button (with `false` value) displayed in the Dialog's header.

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
prettier: true
ignore:
  - title
  - close.color
  - close.variant
props:
  title: 'Dialog with close button'
  close:
    color: primary
    variant: outline
    class: 'rounded-full'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

::tip
The close button is not displayed if the `#content` slot is used as it's a part of the header.
::

### Close Icon

Use the `close-icon` prop to customize the close button [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

::component-code
---
prettier: true
ignore:
  - title
props:
  title: 'Dialog with close button'
  closeIcon: 'i-lucide-arrow-right'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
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

### Size

Use the `size` prop to change how wide the Dialog grows. Defaults to `md`.

::component-code
---
prettier: true
ignore:
  - title
props:
  size: lg
  title: 'Dialog with size'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Transition

Use the `transition` prop to control whether the Dialog is animated or not. Defaults to `true`.

::component-code
---
prettier: true
ignore:
  - title
props:
  transition: false
  title: 'Dialog without transition'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Backdrop

Use the `backdrop` prop to control whether the Dialog has a backdrop or not. Defaults to `true`.

::component-code
---
prettier: true
ignore:
  - title
props:
  backdrop: false
  title: 'Dialog without backdrop'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Modal

Use the `modal` prop to control how the Dialog shares the page. Defaults to `true`.

- `true` makes the rest of the page inert, locks scrolling and keeps focus inside.
- `trap-focus` keeps focus inside while the page still scrolls and receives clicks.
- `false` lets focus leave the Dialog and keeps the page usable.

::note
Only a `modal` Dialog renders a backdrop. With `modal` set to `false`, clicking outside no longer closes the Dialog unless you set `close-on-outside-press`.
::

::component-code
---
prettier: true
ignore:
  - title
props:
  modal: false
  title: 'Dialog interactive'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Dismissible

Use the `dismissible` prop to control whether the Dialog is dismissible when clicking outside of it or pressing escape. Defaults to `true`.

::note
A `dismiss-attempt` event is emitted with the `reason` when the user tries to close it. The close button, the `close` function of the slots and `v-model:open` still close it.
::

::tip
With `modal: false`, clicking outside already keeps the Dialog open. Add `dismissible: false` to refuse the escape key too.
::

::component-code
---
prettier: true
ignore:
  - title
props:
  dismissible: false
  modal: true
  title: 'Dialog non-dismissible'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Fullscreen

Use the `fullscreen` prop to make the Dialog fullscreen.

::component-code
---
prettier: true
ignore:
  - title
  - fullscreen
props:
  fullscreen: true
  title: 'Dialog fullscreen'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-full" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-full"}
::

### Presentation

Use the `presentation` prop to present the Dialog as a sheet that slides up from the bottom of the screen and can be swiped away. With `auto`, it only does on small touch screens.

::component-code
---
prettier: true
ignore:
  - title
props:
  presentation: sheet
  title: 'Dialog as a sheet'
items:
  presentation:
    - dialog
    - sheet
    - auto
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Content

Use the `content` prop to control where the focus goes when the Dialog opens and closes, with `initialFocus` and `finalFocus`, or to keep its content in the page while it is closed with `keepMounted`.

::component-code
---
prettier: true
ignore:
  - title
  - content.keepMounted
props:
  content:
    keepMounted: true
  title: 'Dialog'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

::note
You can inspect the DOM to see the Dialog's content being rendered even while it is closed.
::

::tip
An open Dialog and a closed one with `keepMounted` are rendered on the server. This is useful to render an open Dialog during SSR without a flash on page load, or to expose its content for SEO.
::

## Examples

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'dialog-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the Dialog by pressing :kbd{value="O"}.
::

::tip
This lets you move the trigger outside of the Dialog or remove it entirely.
::

::note
Listen to the `open-change` event to know why the Dialog opens or closes. Its second argument holds the `reason`, such as `escape-key` or `outside-press`, and a `cancel()` function to stop the change.
::

### Programmatic usage

You can use the [`useOverlay`](/docs/composables/use-overlay) composable to open a Dialog programmatically.

::note
The overlays of `useOverlay` mount themselves, there is nothing to add to your app.
::

First, create a dialog component that will be opened programmatically:

::component-example
---
prettier: true
name: 'dialog-programmatic-component-example'
preview: false
---
::

::note
We are emitting a `close` event when the dialog is closed or dismissed here. You can emit any data through the `close` event, and that data becomes the resolved value of `open()`. The event must be emitted for the promise to resolve.
::

Then, use it in your app:

::component-example
---
name: 'dialog-programmatic-example'
---
::

::tip
You can close the dialog within the dialog component by emitting `emit('close')`.
::

### Nested dialogs

You can nest dialogs within each other. Escape closes the topmost one.

::component-example
---
name: 'dialog-nested-example'
---
::

### With footer slot

Use the `#footer` slot to add content after the Dialog's body.

::component-example
---
name: 'dialog-footer-slot-example'
---
::

### With command palette

You can use a [Command](/docs/components/command) component inside the Dialog's content.

::component-example
---
collapse: true
name: 'dialog-command-example'
---
::

::note
This example uses `useLazyFetch` with `immediate: false` to only fetch data when the Dialog opens.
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

## Changelog

:component-changelog
