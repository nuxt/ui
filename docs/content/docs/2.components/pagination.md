---
description: A list of buttons or links to navigate through pages.
category: navigation
keywords:
  - pager
  - page navigation
links:
  - label: Pagination
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/pagination
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Pagination.vue
---

## Usage

Use the `default-page` prop or the `v-model:page` directive to control the current page.

::component-code
---
external:
  - page
model:
  - page
ignore:
  - page
  - total
props:
  page: 5
  total: 100
---
::

::note
The Pagination component uses some [`Button`](/docs/components/button) to display the pages, use [`color`](#color), [`variant`](#variant) and [`size`](#size) props to style them.
::

### Total

Use the `total` prop to set the total number of items in the list.

::component-code
---
external:
  - page
model:
  - page
props:
  page: 5
  total: 100
---
::

### Page Count

Use the `page-count` prop to set the number of pages instead of `total`.

::component-code
---
ignore:
  - page
external:
  - page
model:
  - page
props:
  page: 5
  pageCount: 20
---
::

### Page Size

Use the `page-size` prop with `total` to set the number of items per page. Defaults to `10`.

::component-code
---
ignore:
  - page
external:
  - page
model:
  - page
props:
  page: 5
  pageSize: 20
  total: 100
---
::

::tip
A page past the end, like after `total` shrinks, reads as the last page.
::

### Siblings

Use the `siblings` prop to set the number of pages shown on each side of the current one. Defaults to `1`.

::component-code
---
ignore:
  - page
  - total
external:
  - page
model:
  - page
props:
  page: 10
  siblings: 2
  total: 200
---
::

::note
The list has the same length on every page, so nothing shifts under the pointer. Near an end the pages slide over instead of shrinking, and a gap of one page shows that page instead of an ellipsis.
::

### Boundaries

Use the `boundaries` prop to set the number of pages always shown at each end. Defaults to `1`, use `0` to only show the ellipses.

::component-code
---
ignore:
  - page
  - total
external:
  - page
model:
  - page
props:
  page: 10
  boundaries: 2
  total: 200
---
::

### Show Controls

Use the `show-controls` prop to show the first, previous, next and last buttons. Defaults to `true`. Their icons, `first-icon`, `prev-icon`, `next-icon` and `last-icon`, flip in right-to-left text.

::component-code
---
ignore:
  - page
  - total
external:
  - page
model:
  - page
props:
  page: 5
  showControls: false
  total: 100
---
::

### Color

Use the `color` prop to set the color of the inactive controls. Defaults to `neutral`.

::component-code
---
ignore:
  - page
  - total
external:
  - page
model:
  - page
items:
  color:
    - primary
    - secondary
    - success
    - info
    - warning
    - error
    - neutral
props:
  page: 5
  color: primary
  total: 100
---
::

### Variant

Use the `variant` prop to set the variant of the inactive controls. Defaults to `outline`.

::component-code
---
ignore:
  - page
  - total
external:
  - page
model:
  - page
items:
  color:
    - primary
    - secondary
    - success
    - info
    - warning
    - error
    - neutral
  variant:
    - solid
    - outline
    - soft
    - subtle
    - ghost
    - link
props:
  page: 5
  color: neutral
  variant: subtle
  total: 100
---
::

### Active Color

Use the `active-color` prop to set the color of the active control. Defaults to `primary`.

::component-code
---
ignore:
  - page
  - total
external:
  - page
model:
  - page
items:
  activeColor:
    - primary
    - secondary
    - success
    - info
    - warning
    - error
    - neutral
props:
  page: 5
  activeColor: neutral
  total: 100
---
::

### Active Variant

Use the `active-variant` prop to set the variant of the active control. Defaults to `solid`.

::component-code
---
ignore:
  - page
  - total
external:
  - page
model:
  - page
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
  page: 5
  activeColor: primary
  activeVariant: subtle
  total: 100
---
::

### Size

Use the `size` prop to set the size of the controls. Defaults to `md`.

::component-code
---
ignore:
  - page
  - total
external:
  - page
model:
  - page
items:
  size:
    - xs
    - sm
    - md
    - lg
    - xl
props:
  page: 5
  size: xl
  total: 100
---
::

### Disabled

Use the `disabled` prop to make every page and step do nothing, like while results load. They keep their focus.

::component-code
---
ignore:
  - page
  - total
external:
  - page
model:
  - page
props:
  page: 5
  total: 100
  disabled: true
---
::

## Examples

### Control the page

Use the `default-page` prop or the `v-model:page` directive to control the current page. The `page-change` event receives the new page and its `details`. Call `details.cancel()` to keep the page, `v-model:page` then keeps its value.

:component-example{name="pagination-page-change-example"}

### With links

Use the `get-href` prop to render the pages and steps as links. Pass a function that receives the page number and returns its URL. A step at its end has no `href`.

::component-example
---
name: 'pagination-links-example'
---
::

::note
In this example we're adding the `#with-links` hash to avoid going to the top of the page.
::

::tip
Internal URLs go through the router. A click changes the page, then follows the link, while a modifier or middle click leaves the page as it is and lets the browser open the link elsewhere.
::

### With a controller

Every Pagination has a controller, exposed through a template ref, to page it from anywhere. `setPage()`, `next()`, `previous()`, `first()` and `last()` run `page-change` with the `imperative` reason, and return `false` when there is nowhere to go or the change is canceled.

::component-example
---
collapse: true
name: 'pagination-expose-example'
---
::

::tip
You can also pass your own `createPaginationController()` to the `controller` prop, to share it.
::

## Parts

The Pagination renders its pages and steps from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/pagination`. Each one comes with the classes of the Pagination theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/pagination) of the same name.

::component-example
---
collapse: true
name: 'pagination-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Pagination`{lang="ts-type"} | A `nav`. Takes `ui` and `class`. Give it the accessible name. |
| `PaginationList`{lang="ts-type"} | A `ul`. Its default slot gets `{ state }`, whose `items` are the page numbers and the `ellipsis-start` and `ellipsis-end` gaps. |
| `PaginationItem`{lang="ts-type"} | A `li`, around a page, a step or an ellipsis. |
| `PaginationLink`{lang="ts-type"} | A [Button](/docs/components/button), with its `page`. |
| `PaginationFirst`{lang="ts-type"}, `PaginationPrevious`{lang="ts-type"}, `PaginationNext`{lang="ts-type"}, `PaginationLast`{lang="ts-type"} | A [Button](/docs/components/button), with the icon of its step. |
| `PaginationEllipsis`{lang="ts-type"} | A `span`, hidden from screen readers. |

::note
The module also exports `unstyled`, the same parts without a class.
::

`paginationRange({ page, pageCount, siblings, boundaries })` is the range the parts render, as a pure function. Import it from `@nuxt/ui/pagination` to build a range that isn't a list of pages, like a strip of slide dots that keeps the same length.

::component-example
---
name: 'pagination-range-example'
---
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `page-change` event receives the new page and its `details`: the `reason`, the DOM `event` and a `cancel()` function. A canceled change also stops a link from navigating.

| Reason | When |
| ---- | ---- |
| `item-press`{lang="ts-type"} | A page was pressed. |
| `previous-press`{lang="ts-type"}, `next-press`{lang="ts-type"} | The previous or next step was pressed. |
| `first-press`{lang="ts-type"}, `last-press`{lang="ts-type"} | The first or last step was pressed. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `PaginationController`{lang="ts-type"}, with `setPage(page)`, `next()`, `previous()`, `first()`, `last()`, `getPage()` and `getPageCount()` |

## Theme

:component-theme

## Changelog

:component-changelog
