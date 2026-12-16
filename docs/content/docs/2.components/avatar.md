---
description: An img element with fallback and Nuxt Image support.
category: element
keywords:
  - profile picture
  - user image
links:
  - label: Avatar
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/avatar
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Avatar.vue
---

## Usage

::framework-only
#nuxt
The Avatar uses the `<NuxtImg>` component when [`@nuxt/image`](/docs/getting-started/integrations/image) is installed, falling back to `img` otherwise.
::

::component-code
---
ignore:
  - src
props:
  src: 'https://github.com/benjamincanac.png'
---
::

::note
The attributes of the HTML `<img>` element, such as `loading` or `srcset`, go to the image. Any other attribute, such as `aria-label` or `title`, goes to the root `span`.
::

::framework-only
#nuxt
:::tip
To opt-out of `@nuxt/image`, use the `as` prop: `:as="{ img: 'img' }"`.
:::
::

### Src

Use the `src` prop to set the image URL.

::component-code
---
ignore:
  - loading
props:
  src: 'https://github.com/benjamincanac.png'
  loading: lazy
---
::

### Size

Use the `size` prop to set the size of the Avatar.

::component-code
---
ignore:
  - src
  - loading
props:
  src: 'https://github.com/benjamincanac.png'
  size: xl
  loading: lazy
---
::

::note
The `<img>` element's `width` and `height` are automatically set based on the `size` prop.
::

### Icon

Use the `icon` prop to display a fallback [Icon](/docs/components/icon).

::component-code
---
props:
  icon: 'i-lucide-image'
  size: md
---
::

### Text

Use the `text` prop to display a fallback text.

::component-code
---
props:
  text: '+1'
  size: md
---
::

### Alt

When no icon or text is provided, the **initials** of the `alt` prop is used as fallback. Screen readers read the `alt` in place of the initials or the icon, while the image loads or after it fails.

::component-code
---
props:
  alt: 'Benjamin Canac'
  size: md
---
::

::note
The `alt` prop is passed to the `img` element as the `alt` attribute.
::

### Color :badge{label="4.8+" class="align-text-top"}

Use the `color` prop to change the color of the Avatar.

::component-code
---
props:
  color: primary
  alt: 'Benjamin Canac'
---
::

### Chip

Use the `chip` prop to display a chip around the Avatar.

::component-code
---
prettier: true
ignore:
  - src
  - loading
  - chip.inset
props:
  src: 'https://github.com/benjamincanac.png'
  loading: lazy
  chip:
    inset: true
---
::

### Delay

Use the `delay` prop to wait a number of milliseconds before showing the fallback. An image that loads within the delay never flashes the fallback.

::component-code
---
ignore:
  - src
props:
  src: 'https://github.com/benjamincanac.png'
  alt: 'Benjamin Canac'
  delay: 600
---
::

::note
The fallback shows until the image has loaded, then the image replaces it. An image that fails to load keeps the fallback.
::

## Examples

### Track the loading status

The `loading-status-change` event receives the new status, `idle`, `loading`, `loaded` or `error`, and its `details`. Each part also renders it as `data-loading-status`, so you can style it with the `data-[loading-status=loaded]` variant.

:component-example{name="avatar-loading-status-example"}

### As a button

Use the `as` prop to render the Avatar as a `button` when a click on it runs an action. Give it an accessible name that stays while the image loads.

:component-example{name="avatar-button-example"}

### Custom fallback

Use the default slot to render your own fallback. It receives the `loadingStatus`.

:component-example{name="avatar-fallback-example"}

### With tooltip

You can use a [Tooltip](/docs/components/tooltip) component to display a tooltip when hovering the Avatar.

:component-example{name="avatar-tooltip-example"}

### With mask

You can use a CSS mask to display an Avatar with a custom shape instead of a simple circle.

:component-example{name="avatar-mask-example"}

## Parts

The Avatar renders its image and fallback from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/avatar`. Each one comes with the classes of the Avatar theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/avatar) of the same name.

::component-example
---
collapse: true
name: 'avatar-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Avatar`{lang="ts-type"} | A `span`. Takes `ui`, `class`, `size` and `color`. |
| `AvatarImage`{lang="ts-type"} | An `img`, hidden until it has loaded. |
| `AvatarFallback`{lang="ts-type"} | A `span`, shown while the image is not loaded. Takes `delay`. |
| `AvatarIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#attributes" target="_blank"}
This component also supports all native `<img>` HTML attributes.
::

### Slots

:component-slots

### Emits

:component-emits

The `loading-status-change` event receives the new status and its `details`, whose `reason` is one of these.

| Reason | When |
| ---- | ---- |
| `src-change`{lang="ts-type"} | The image got a new `src`, or left the page. |
| `image-load`{lang="ts-type"} | The image loaded. |
| `image-error`{lang="ts-type"} | The image failed to load, or has no `src`. |

## Theme

:component-theme

## Changelog

:component-changelog
