---
description: A carousel with motion and swipe.
category: data
keywords:
  - swiper
  - gallery
  - image slider
  - slideshow
links:
  - label: Carousel
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/carousel
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Carousel.vue
---

## Usage

Use the Carousel component to display a list of items in a carousel. Give it an accessible name with `aria-label`.

::component-example
---
collapse: true
overflowHidden: true
name: 'carousel-example'
class: '!p-0'
---
::

::note
Use your mouse to drag the carousel horizontally on desktop, or focus it and use the arrow keys.
::

### Items

Use the `items` prop as an array and render each item using the default slot:

::component-example
---
name: 'carousel-items-example'
class: 'p-8'
---
::

You can also pass an array of objects with the following properties:

- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

You can control how many items are visible by using the [`basis`](https://tailwindcss.com/docs/flex-basis) / [`width`](https://tailwindcss.com/docs/width) utility classes on the `item`:

::component-example
---
name: 'carousel-items-multiple-example'
class: 'p-8 px-16'
---
::

### Orientation

Use the `orientation` prop to change the orientation of the Carousel. Defaults to `horizontal`.

::note
Use your mouse to drag the carousel vertically on desktop.
::

::component-example
---
name: 'carousel-orientation-example'
class: 'p-8'
---
::

::caution
You need to specify a `height` on the `content` in vertical orientation.
::

### Arrows

Use the `arrows` prop to display prev and next buttons.

::component-example
---
name: 'carousel-arrows-example'
class: 'p-8'
---
::

### Prev / Next

Use the `prev` and `next` props to customize the prev and next buttons with any [Button](/docs/components/button) props.

::component-example
---
name: 'carousel-prev-next-example'
class: 'p-8'
---
::

### Prev / Next Icons

Use the `prev-icon` and `next-icon` props to customize the buttons [Icon](/docs/components/icon). Defaults to `i-lucide-arrow-left` / `i-lucide-arrow-right`. Give icons that point the left-to-right way: they flip in right-to-left text, except in a vertical carousel.

::component-example
---
name: 'carousel-prev-next-icon-example'
class: 'p-8'
options:
  - name: 'prevIcon'
    label: 'prevIcon'
    default: 'i-lucide-chevron-left'
  - name: 'nextIcon'
    label: 'nextIcon'
    default: 'i-lucide-chevron-right'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize these icons globally in your `app.config.ts` under `ui.icons.arrowLeft` / `ui.icons.arrowRight` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize these icons globally in your `vite.config.ts` under `icons.arrowLeft` / `icons.arrowRight` key.
:::
::

### Dots

Use the `dots` prop to display a list of dots to scroll to a specific slide.

::component-example
---
name: 'carousel-dots-example'
class: 'p-8 pb-12'
---
::

The number of dots is based on the number of pages, so a dot past the last page hides itself:

::component-example
---
name: 'carousel-dots-multiple-example'
class: 'p-8 px-16 pb-12'
---
::

### Align

Use the `align` prop to line up the pages at the `start` of the viewport, its `center` or its `end`. Defaults to `start`. Centered slides narrower than the viewport let their neighbors peek in, and the first and last pages stay at the ends.

::component-example
---
name: 'carousel-align-example'
class: 'p-8 px-16'
---
::

### Pages

Use the `slides-per-page` prop to set how many slides a page holds: the arrows move that many and each dot stands for that many. `auto` fits as many as show.

::component-example
---
name: 'carousel-pages-example'
class: 'p-8 px-16 pb-12'
---
::

### Drag

A mouse or a pen drags the slides, and touch, trackpads and wheels scroll them. One swipe moves one page at most: set `skip-snaps` to let it skip pages, or `drag-free` to let the slides coast to wherever they stop, like a strip of thumbnails. Set `:drag="false"` to page only with the arrows, the dots, the keys and the controller.

### Auto Height

Use the `auto-height` prop to give the viewport the height of the tallest slide on the current page. It animates between pages. Horizontal only.

::component-example
---
name: 'carousel-auto-height-example'
class: 'p-8 pb-12'
---
::

::note{to="https://ui-sdk.dev/docs/vue/components/carousel#progress" target="_blank"}
The height comes from UI SDK's `--carousel-page-height` variable on the root. Use it yourself with the parts.
::

### Autoplay

Use the `default-playing` prop to rotate to the next page every `interval` milliseconds. Defaults to `5000`. It pauses while the mouse is over the carousel, the tab is hidden or the carousel is out of view. It stops when keyboard focus moves in or the user changes the page, and doesn't start when the user prefers reduced motion.

::component-example
---
name: 'carousel-autoplay-example'
class: 'p-8 px-16 pb-12'
---
::

::note
In this example, we're using the `loop` prop for an infinite carousel.
::

::tip
Use `v-model:playing` to start or stop the rotation from your own controls. The root has the `--carousel-interval` variable and a `data-paused` attribute while it's paused, to time a progress bar in CSS.
::

## Examples

### Control the page

Use the `default-page` prop or the `v-model:page` directive to control the current page, from 1. The `page-change` event receives the new page and its `details`. Call `details.cancel()` to stay on the page, a swipe then springs back.

:component-example{name="carousel-page-change-example"}

### With active slide

The current slides get a `data-active` attribute and the slides in view a `data-in-view` attribute, so you can style them with the `data-active:` and `data-in-view:` variants.

::component-example
---
name: 'carousel-active-example'
class: 'p-8'
---
::

::note
In this example, we add the `transition-opacity not-data-active:opacity-10` classes on the `item` to fade out the other slides. The `active` and `inView` props of the default slot carry the same state.
::

### With thumbnails

Use the `indicator` slot to render a thumbnail in each dot. It receives the `page` of the dot, from 1, and whether it's `selected`. They keep the keyboard and screen reader support of the dots.

::component-example
---
name: 'carousel-thumbnails-example'
class: 'p-8 px-16'
---
::

### With a controller

Every Carousel has a controller, exposed through a template ref, to page and rotate it from anywhere. `setPage()`, `next()` and `previous()` run `page-change` with the `imperative` reason, and return `false` when there is nowhere to go or the change is canceled.

::component-example
---
collapse: true
name: 'carousel-expose-example'
---
::

::tip
You can also pass your own `createCarouselController()` to the `controller` prop, to share it.
::

### Paging from anywhere

Pass the same controller to a `CarouselPrevious` and a `CarouselNext` from `@nuxt/ui/carousel` placed outside the Carousel, like in a section header. They keep the `aria-controls` and the disabled state of the arrows. The controller's `subscribe()` calls you back on each change, to show the page anywhere.

::component-example
---
collapse: true
name: 'carousel-paging-example'
---
::

### With a progress bar

The root sets `--carousel-progress`, from `0` on the first page to `1` on the last, on every frame of a scroll. A bar inside the parts can follow it in CSS. The controller's `getProgress()` reads the same number.

::component-example
---
collapse: true
name: 'carousel-progress-example'
---
::

## Parts

The Carousel renders its slides, arrows and dots from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/carousel`. Each one comes with the classes of the Carousel theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/carousel) of the same name.

::component-example
---
collapse: true
name: 'carousel-parts-example'
class: 'p-8 px-16'
---
::

| Part | Renders |
| ---- | ---- |
| `Carousel`{lang="ts-type"} | A `div`, the region. Takes `orientation`, `auto-height`, `ui` and `class`. Give it the accessible name. |
| `CarouselViewport`{lang="ts-type"} | A `div`, the scrolling window. |
| `CarouselContent`{lang="ts-type"} | A `div`, the row of slides. |
| `CarouselItem`{lang="ts-type"} | A `div`, a slide. Its default slot gets `{ state }` with its `index`, `active` and `inView`. |
| `CarouselPrevious`{lang="ts-type"}, `CarouselNext`{lang="ts-type"} | A [Button](/docs/components/button), with the arrow of its step. |
| `CarouselIndicatorGroup`{lang="ts-type"} | A `div`, the list of dots. Give it the accessible name. |
| `CarouselIndicator`{lang="ts-type"} | A `button`, with its `page`. Give it the accessible name. |
| `CarouselPlayToggle`{lang="ts-type"} | A `button` that starts and stops the rotation, without a class. Its slots get `{ state }` with `playing`. |

The default slot of `Carousel` gets `{ state }` with the `page`, the `pageCount` and whether it's `playing`, to render a dot per page. `pageCount` is `null` until the slides are measured. `CarouselPrevious` and `CarouselNext` take a `#render` slot like the other button parts, to render a link at the end of the slides in place of the arrow.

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

The `page-change` event receives the new page and its `details`: the `reason`, the DOM `event` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `previous-press`{lang="ts-type"}, `next-press`{lang="ts-type"} | An arrow was pressed. |
| `item-press`{lang="ts-type"} | A dot was pressed. |
| `list-navigation`{lang="ts-type"} | An arrow, Home or End key was pressed in the viewport. |
| `swipe`{lang="ts-type"} | A finger, a mouse or a pen dragged the slides. |
| `scroll`{lang="ts-type"} | A wheel, a trackpad or the browser scrolled the slides. |
| `timeout`{lang="ts-type"} | The rotation moved to the next page. |
| `content-resize`{lang="ts-type"} | The current page went away when the slides resized. |
| `imperative`{lang="ts-type"} | The controller. |

The `playing-change` event receives its `details` the same way. Its `reason` is `toggle-press` for a play toggle, `focus-in` when keyboard focus moved into the carousel, `imperative` for the controller, or the reason of the page change that stopped the rotation, like `swipe`.

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `CarouselController`{lang="ts-type"}, with `setPage(page)`, `next()`, `previous()`, `getPage()`, `getPageCount()`, `canNext()`, `canPrevious()`, `play()`, `pause()`, `setPlaying(playing)`, `isPlaying()`, `getProgress()` and `subscribe(listener)` |

## Theme

:component-theme

## Changelog

:component-changelog
