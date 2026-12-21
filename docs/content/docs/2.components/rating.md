---
title: Rating
description: A component to display and collect ratings from users.
category: form
keywords:
  - star rating
  - stars
links:
  - label: Rating
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/rating
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Rating.vue
---

## Usage

Use the `v-model` directive to control the rating value of the Rating component. The value is `null` before anyone rates.

::component-code
---
external:
  - modelValue
props:
  modelValue: 3
---
::

Use the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: 3
---
::

::tip
Each star holds a `radio`, named `Rate 3 out of 5` by default. Use the `get-value-label` prop to name them yourself, and `aria-label` to name the Rating as a whole.
::

While a pointer moves over the stars, they preview the score under it.

### Step

Use the `step` prop to control the granularity of each star. Set it to `0.5` to allow half-star ratings.

::component-code
---
ignore:
  - defaultValue
props:
  step: 0.5
  defaultValue: 3.5
---
::

### Max

Use the `max` prop to set the number of stars. Defaults to `5`.

::component-code
---
ignore:
  - defaultValue
props:
  max: 10
  step: 0.5
  defaultValue: 7.5
---
::

### Deselectable

Use the `deselectable` prop to let users clear the score by pressing the checked star again, or Space on it. The value becomes `null`.

::component-code
---
ignore:
  - defaultValue
props:
  deselectable: true
  defaultValue: 3
---
::

### Preview On Hover

The stars preview the score under the pointer as it moves over them. Use the `preview-on-hover` prop to turn this off and keep showing the score. Touch has no preview, a tap picks the score at once.

::component-code
---
ignore:
  - defaultValue
props:
  previewOnHover: false
  defaultValue: 3
---
::

### Loop

Use the `loop` prop to let the arrow keys wrap from the last star to the first.

::component-code
---
ignore:
  - defaultValue
props:
  loop: true
  defaultValue: 3
---
::

### Icon

Use the `icon` prop to customize the icon used for stars. Defaults to `i-lucide-star`.

::component-code
---
ignore:
  - defaultValue
props:
  icon: 'i-lucide-heart'
  defaultValue: 4
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize the default star icon globally in your `app.config.ts` under `ui.icons.star` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize the default star icon globally in your `vite.config.ts` under `icons.star` key.
:::
::

### Empty Icon

Use the `empty-icon` prop to customize the icon used for empty stars. If not provided, uses the same icon as `icon`.

::component-code
---
ignore:
  - defaultValue
props:
  emptyIcon: 'i-lucide-circle'
  icon: 'i-lucide-circle-check'
  defaultValue: 3
---
::

### Color

Use the `color` prop to change the color of the filled stars.

::component-code
---
ignore:
  - defaultValue
props:
  color: neutral
  defaultValue: 4
---
::

### Size

Use the `size` prop to change the size of the stars.

::component-code
---
ignore:
  - defaultValue
items:
  size:
    - xs
    - sm
    - md
    - lg
    - xl
props:
  size: xl
  defaultValue: 4
---
::

### Orientation

Use the `orientation` prop to change the orientation of the rating. Defaults to `horizontal`.

::component-code
---
ignore:
  - defaultValue
props:
  orientation: vertical
  defaultValue: 4
---
::

### Disabled

Use the `disabled` prop to disable the Rating component. When disabled, the component has reduced opacity (75%) and shows a `not-allowed` cursor to indicate it's not interactive.

::component-code
---
ignore:
  - defaultValue
props:
  disabled: true
  defaultValue: 3
---
::

### Read-only

Use the `read-only` prop to show a score that can't change, like an average. Any score shows, like 4.2, which fills a fifth of the last star. Unlike `disabled`, it keeps its normal look. The Rating becomes one image for screen readers, named `Rated 4.2 out of 5` by default or by `get-value-label`.

::component-code
---
ignore:
  - defaultValue
props:
  readOnly: true
  defaultValue: 4.2
---
::

## Examples

### Within a Field

You can use the Rating within a [Field](/docs/components/field) component to display a label, help text or a required indicator.

::component-example
---
name: 'rating-field-example'
---
::

### With custom stars

Use the `#item` slot to render each star yourself. It is rendered twice per star with `filled`: once for the empty layer, and once for the layer clipped to the score. It also gets the state of the star: its `index`, the `fill` the score covers from 0 to 1, `checked`, `highlighted`, `disabled` and `readOnly`.

::component-example
---
name: 'rating-item-slot-example'
---
::

### Control the value

Use the `v-model` directive or the `model-value` prop to control the value. The `value-change` event receives the new value and its `details`, with the `reason` of the change. Call `details.cancel()` to keep the current value.

:component-example{name="rating-value-change-example"}

### In a form

Use the `name` prop to submit the score with a form. With `required`, the form won't submit until there's a score. A form reset restores the default value.

:component-example{name="rating-form-example"}

### With a controller

Every Rating has a controller, exposed through a template ref, to change or focus it from other controls. `setValue()` sets the score, or clears it with `null`, `getValue()` reads it and `focus()` focuses the checked star.

::component-example
---
collapse: true
name: 'rating-controller-example'
---
::

::tip
You can also pass your own `createRatingController()` to the `controller` prop, to share it.
::

## Parts

The Rating renders one icon per star from its props. To arrange the DOM yourself, for example to style each star from its own state, import its parts from `@nuxt/ui/rating`. Each one comes with the classes of the Rating theme, and the root and items take the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/rating) of the same name.

::component-example
---
collapse: true
name: 'rating-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Rating`{lang="ts-type"} | A `div` with the `radiogroup` role, or `img` when read-only. Takes the variants of the theme, `ui` and `class`. It renders its default slot once per star. |
| `RatingItem`{lang="ts-type"} | A star, with the radios that pick its scores. Its slot gets the `index`, `fill`, `checked` and `highlighted` of the star. |
| `RatingIndicator`{lang="ts-type"} | A `span` clipped to `--rating-fill`, for the part of the star the score covers. |
| `RatingIcon`{lang="ts-type"} | An [Icon](/docs/components/icon) for the filled star, inside the indicator. |
| `RatingEmptyIcon`{lang="ts-type"} | An [Icon](/docs/components/icon) for the star behind. |

::note
The module also exports `unstyled`, UI SDK's parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` event receives the value and its `details`: the `reason`, the DOM `event` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `item-press`{lang="ts-type"} | A star was pressed, or Space on it. |
| `list-navigation`{lang="ts-type"} | An arrow key. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the value, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `RatingController`{lang="ts-type"}, with `getValue()`, `setValue(value)` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
