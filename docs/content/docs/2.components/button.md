---
description: A button element that can act as a link or trigger an action.
category: element
keywords:
  - cta
  - action
  - btn
links:
  - label: Button
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/button
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Button.vue
---

## Usage

Use the default slot to set the label of the Button.

::component-code
---
slots:
  default: Button
---
::

### Label

Use the `label` prop to set the label of the Button.

::component-code
---
props:
  label: Button
---
::

### Color

Use the `color` prop to change the color of the Button.

::component-code
---
props:
  color: neutral
slots:
  default: Button
---
::

### Variant

Use the `variant` prop to change the variant of the Button.

::component-code
---
props:
  color: neutral
  variant: outline
slots:
  default: Button
---
::

### Size

Use the `size` prop to change the size of the Button.

::component-code
---
props:
  size: xl
slots:
  default: Button
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the Button.

::component-code
---
props:
  icon: i-lucide-rocket
  size: md
  color: primary
  variant: solid
slots:
  default: Button
---
::

Use the `leading` and `trailing` props to set the icon position or the `leading-icon` and `trailing-icon` props to set a different icon for each position.

::component-code
---
props:
  trailingIcon: i-lucide-arrow-right
  size: md
slots:
  default: Button
---
::

The `label` as prop or slot is optional so you can use the Button as an icon-only button.

::component-code
---
props:
  icon: i-lucide-search
  size: md
  color: primary
  variant: solid
---
::

::note
Give an icon-only Button an `aria-label`, so it has an accessible name.
::

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the Button.

::component-code
---
prettier: true
ignore:
  - avatar.loading
props:
  avatar:
    src: 'https://github.com/nuxt.png'
    loading: lazy
  size: md
  color: neutral
  variant: outline
slots:
  default: |

    Button
---
::

The `label` as prop or slot is optional so you can use the Button as an avatar-only button.

::component-code
---
prettier: true
ignore:
  - avatar.loading
props:
  avatar:
    src: 'https://github.com/nuxt.png'
    loading: lazy
  size: md
  color: neutral
  variant: outline
---
::

### Link

You can pass any property from the [Link](/docs/components/link#props) component such as `to`, `target`, etc. The Button then renders an `<a>` and stays a link: it keeps its `href` and can open in a new tab.

::component-code
---
ignore:
  - target
props:
  to: https://github.com/nuxt/ui
  target: _blank
slots:
  default: Button
---
::

::note
A disabled or pending link does not navigate. It keeps its `href`, gets `aria-disabled` and leaves the tab order when disabled.
::

Use the `as` prop to render another element or component when the Button is not a link. It gets `role="button"`, joins the tab order and responds to :kbd{value="enter"} and :kbd{value="space"}. An `a` without an `href` gets the `button` role too, unless you give it `role="link"`.

When the Button is a link or when using the `active` prop, you can use the `active-color` and `active-variant` props to customize the active state.

::component-code
---
prettier: true
ignore:
  - color
  - variant
items:
  activeColor:
    - primary
    - secondary
    - success
    - info
    - warning
    - error
    - neutral
  activeVariant:
    - solid
    - outline
    - soft
    - subtle
    - ghost
    - link
props:
  active: true
  color: neutral
  variant: outline
  activeColor: primary
  activeVariant: solid
slots:
  default: |

    Button
---

Button
::

You can also use the `active-class` and `inactive-class` props to customize the active state.

::component-code
---
props:
  active: true
  activeClass: 'font-bold'
  inactiveClass: 'font-light'
slots:
  default: Button
---

Button
::

::tip
You can configure these styles globally in your `app.config.ts` file under the `ui.button.variants.active` key.

```ts
export default defineAppConfig({
  ui: {
    button: {
      variants: {
        active: {
          true: {
            root: 'font-bold'
          }
        }
      }
    }
  }
})
```
::

### Loading

Use the `loading` prop to show a loading icon and disable the Button. It keeps focus while loading, with `aria-disabled` instead of the native `disabled` attribute.

::component-code
---
props:
  loading: true
  trailing: false
slots:
  default: Button
---
Button
::

### Loading Icon

Use the `loading-icon` prop to customize the loading icon. Defaults to `i-lucide-loader-circle`.

::component-code
---
props:
  loading: true
  loadingIcon: 'i-lucide-loader'
slots:
  default: Button
---
Button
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

### Pending

Return a Promise from `@click` to keep the Button pending until it settles. It ignores further presses, keeps focus and sets `aria-busy` and `aria-disabled`, so an action can't run twice.

:component-example{name="button-pending-example"}

Use the `loading-auto` prop to also show the loading icon while it's pending.

:component-example{name="button-loading-auto-example"}

After one second, a pending Button announces itself to screen readers. Use the `pending-announcement` prop to change what they hear, it defaults to `Loading` in the current [locale](/docs/getting-started/integrations/i18n/nuxt). An empty string says nothing.

::component-code
---
ignore:
  - loadingAuto
props:
  loadingAuto: true
  pendingAnnouncement: 'Saving'
slots:
  default: Save
---

Save
::

::note
A pending Button is not dimmed like a disabled one. It has a `data-pending` attribute and a `progress` cursor.
::

### Disabled

Use the `disabled` prop to disable the Button. It ignores presses and leaves the tab order. A disabled `<fieldset>` around the Button disables it too.

::component-code
---
props:
  disabled: true
slots:
  default: Button
---

Button
::

Use the `focusable-when-disabled` prop to keep a disabled Button in the tab order, with `aria-disabled` instead of the native `disabled` attribute. Presses still do nothing, and it can host a [Tooltip](/docs/components/tooltip) that says why.

::component-code
---
props:
  disabled: true
  focusableWhenDisabled: true
slots:
  default: Button
---

Button
::

### Type

Use the `type` prop to submit or reset a form. Defaults to `button`, which does neither.

::component-code
---
items:
  type:
    - button
    - submit
    - reset
props:
  type: submit
slots:
  default: Button
---

Button
::

::note
The `type` is ignored when the Button renders a link or another element.
::

## Examples

### With pending content

The Button has a `data-pending` attribute while it's pending. Use the `in-data-pending` variant to swap what it shows, like an icon for a spinner.

:component-example{name="button-pending-content-example"}

::tip
Keep the label and change only the visual. Changing the text renames the Button while it has focus, which screen readers don't reliably announce, and its width shifts. The pending announcement already says it's working.
::

### With error handling

The slots receive the `state` of the Button: `disabled`, `pending` and `error`. When the `@click` handler throws or its Promise rejects, `state.error` holds the error. The next press clears it and runs the handler again. The error still reaches `onErrorCaptured` and `app.config.errorHandler`, like the error of any other listener.

:component-example{name="button-state-example"}

### With click details

`@click` receives the event and `{ source }`, which says how the Button was pressed, like `mouse`, `touch`, `keyboard`, `programmatic` or `agent`.

:component-example{name="button-source-example"}

If the handler changes another component after an `await`, wrap that change in `withSource` so a press by an agent stays the agent's. Otherwise the later change is reported as `programmatic`. Here `save()` is your request and `status` is the [controller](/docs/components/input#with-a-controller) of an Input:

```vue
<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'
import { withSource } from '@nuxt/ui/utils'

const status = createInputController()

const onClick: ButtonProps['onClick'] = async (event, { source }) => {
  await save()

  withSource(source, () => status.setValue('Saved'))
}
</script>

<template>
  <UInput :controller="status" aria-label="Status" />
  <UButton label="Save" @click="onClick" />
</template>
```

### With a disabled reason

Use `focusable-when-disabled` with `aria-describedby` to explain why the action is unavailable. The Button stays reachable with :kbd{value="tab"} while it's disabled.

:component-example{name="button-focusable-when-disabled-example"}

### Within a form

Use `type="submit"` to submit a form and `type="reset"` to reset it.

:component-example{name="button-form-example"}

The Button tracks the Promise returned by its own `@click`, not the one from the submit handler of the form. Inside a [Form](/docs/components/form), use the `loading-auto` prop on the submit Button to show the loading icon and disable it while the form submits. It keeps focus while it waits.

:component-example{name="button-loading-auto-form-example"}

::note
With a native `<form>`, keep your own flag and pass it to the `loading` prop while the submit handler runs.
::

### With data attributes

The Button has `data-pending` while it's pending and `data-disabled` when it's disabled or loading. Use them to style each state.

::component-code
---
prettier: true
ignore:
  - class
  - disabled
props:
  disabled: true
  class: 'data-disabled:line-through'
slots:
  default: Button
---
::

::tip
Use the `debug` prop to log every state change with its reason to the console, in development.
::

### `class` prop

Use the `class` prop to override the base styles of the Button.

::component-code
---
props:
  class: 'font-bold rounded-full'
slots:
  default: Button
---
::

### `ui` prop

Use the `ui` prop to override the slots styles of the Button.

::component-code
---
prettier: true
ignore:
  - ui
  - color
  - variant
  - icon
props:
  icon: i-lucide-rocket
  color: neutral
  variant: outline
  ui:
    leadingIcon: 'text-primary'
slots:
  default: |

    Button
---
::

## Parts

The Button renders its label, its icons and its avatar for you. To arrange the DOM yourself, import its parts from `@nuxt/ui/button`. Each one comes with the classes of the Button theme. `Button` takes the props, slots and events of the [UI SDK Button](https://ui-sdk.dev/docs/vue/components/button).

```vue
<script setup lang="ts">
import { Button, ButtonLabel, ButtonLeadingIcon } from '@nuxt/ui/button'
</script>

<template>
  <Button color="neutral" variant="outline" leading>
    <ButtonLeadingIcon name="i-lucide-save" />

    <ButtonLabel>Save</ButtonLabel>

    <UKbd value="S" size="sm" />
  </Button>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Button`{lang="ts-type"} | A `button`. Takes the variants (`color`, `variant`, `size`, `square`, `block`, `leading`, `trailing`...), `ui` and `class`. |
| `ButtonLabel`{lang="ts-type"} | A `span`. |
| `ButtonLeadingIcon`{lang="ts-type"}, `ButtonTrailingIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `ButtonLeadingAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |

Inside a [ButtonGroup](/docs/components/button-group), `Button` takes its size and its place in the group from it, as `UButton` does.

::note
`Button` has no link of its own: use `UButton` with `to`, or render an `a` through its `#render` slot and bind the `props` it gives to it. The link keeps the classes of the Button.
::

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attributes" target="_blank"}
This component also supports all native `<button>` HTML attributes.
::

::callout{icon="i-simple-icons-github" to="https://github.com/nuxt/ui/blob/v5/src/runtime/components/Link.vue#L13"}
The `Button` component extends the `Link` component. Check out the source code on GitHub.
::

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
