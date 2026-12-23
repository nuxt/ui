---
description: A set of steps that are used to indicate progress through a multi-step process.
category: navigation
keywords:
  - wizard
links:
  - label: Stepper
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/stepper
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Stepper.vue
---

## Usage

Use the Stepper component to lead people through a task in steps, like a checkout or an onboarding.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - StepperItem[]
props:
  items:
    - title: 'Address'
      description: 'Add your address here'
      icon: 'i-lucide-house'
    - title: 'Shipping'
      description: 'Set your preferred shipping method'
      icon: 'i-lucide-truck'
    - title: 'Checkout'
      description: 'Confirm your order'
  class: 'w-full'
---
::

::tip
The steps have one tab stop. The arrow keys move between them following the reading direction, :kbd{value="home"} and :kbd{value="end"} move to the first and last steps, and :kbd{value="enter"} or :kbd{value="space"} makes the focused step current.
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `title?: string`{lang="ts-type"}
- `description?: string`{lang="ts-type"}
- `content?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `value?: string`{lang="ts-type"}
- [`disabled?: boolean`{lang="ts-type"}](#disabled)
- [`completed?: boolean`{lang="ts-type"}](#linear)
- [`keepMounted?: boolean`{lang="ts-type"}](#keep-mounted)
- [`slot?: string`{lang="ts-type"}](#with-custom-slot)
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, container?: ClassNameValue, trigger?: ClassNameValue, indicator?: ClassNameValue, icon?: ClassNameValue, separator?: ClassNameValue, wrapper?: ClassNameValue, title?: ClassNameValue, description?: ClassNameValue, panel?: ClassNameValue }`{lang="ts-type"}

A step is named by its `value`, or by its index as a string when it has none. Its `title` names its button for screen readers and its `description` describes it. The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to its step.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - StepperItem[]
props:
  items:
    - title: 'Address'
      description: 'Add your address here'
      content: 'Enter the shipping address.'
      icon: 'i-lucide-house'
    - title: 'Shipping'
      description: 'Set your preferred shipping method'
      content: 'Choose how it ships.'
      icon: 'i-lucide-truck'
    - title: 'Checkout'
      description: 'Confirm your order'
      content: 'Review your order.'
  class: 'w-full'
---
::

### Linear

A stepper is linear by default: people reach the steps before the current one and the next one, not the steps further ahead. A step out of reach has `aria-disabled` and stays focusable, so people still hear what's ahead. Mark a step `completed` to let people jump past it, or set the `linear` prop to `false` to let them choose any step.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - StepperItem[]
props:
  linear: false
  items:
    - title: 'Address'
      description: 'Add your address here'
      icon: 'i-lucide-house'
    - title: 'Shipping'
      description: 'Set your preferred shipping method'
      icon: 'i-lucide-truck'
    - title: 'Checkout'
      description: 'Confirm your order'
  class: 'w-full'
---
::

### Disabled

Use the `disabled` property of an item to keep its step out of reach. Next and previous skip it.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - StepperItem[]
props:
  items:
    - title: 'Address'
      description: 'Add your address here'
      icon: 'i-lucide-house'
    - title: 'Shipping'
      description: 'Set your preferred shipping method'
      icon: 'i-lucide-truck'
    - title: 'Checkout'
      description: 'Confirm your order'
      disabled: true
  class: 'w-full'
---
::

### Loop

The arrow keys wrap from the last step to the first. Set the `loop` prop to `false` to stop at either end.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - StepperItem[]
props:
  loop: false
  items:
    - title: 'Address'
      description: 'Add your address here'
      icon: 'i-lucide-house'
    - title: 'Shipping'
      description: 'Set your preferred shipping method'
      icon: 'i-lucide-truck'
    - title: 'Checkout'
      description: 'Confirm your order'
  class: 'w-full'
---
::

### Panel

The Stepper renders the panel of the current step from its `content`, or from the `#panel` slot. Set the `panel` prop to `false` to only render the steps.

### Keep Mounted

Only the current step's panel is in the page. Use the `keep-mounted` prop to keep the others hidden in the page, which preserves what people typed in them. Use the `keepMounted` property of an item to set it for one panel.

### Color

Use the `color` prop to change the color of the Stepper.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - StepperItem[]
props:
  color: neutral
  items:
    - title: 'Address'
      description: 'Add your address here'
      icon: 'i-lucide-house'
    - title: 'Shipping'
      description: 'Set your preferred shipping method'
      icon: 'i-lucide-truck'
    - title: 'Checkout'
      description: 'Confirm your order'
  class: 'w-full'
---
::

### Size

Use the `size` prop to change the size of the Stepper.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - StepperItem[]
props:
  size: xl
  items:
    - title: 'Address'
      description: 'Add your address here'
      icon: 'i-lucide-house'
    - title: 'Shipping'
      description: 'Set your preferred shipping method'
      icon: 'i-lucide-truck'
    - title: 'Checkout'
      description: 'Confirm your order'
  class: 'w-full'
---
::

### Orientation

Use the `orientation` prop to change the orientation of the Stepper. Defaults to `horizontal`. A vertical stepper moves between its steps with :kbd{value="arrowup"} and :kbd{value="arrowdown"}.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - StepperItem[]
props:
  orientation: vertical
  items:
    - title: 'Address'
      description: 'Add your address here'
      icon: 'i-lucide-house'
    - title: 'Shipping'
      description: 'Set your preferred shipping method'
      icon: 'i-lucide-truck'
    - title: 'Checkout'
      description: 'Confirm your order'
  class: 'w-full'
---
::

## Examples

### With controls

Call `next()` and `previous()` on the [controller](#expose) of the Stepper to move from your own buttons. They skip disabled steps and run `value-change` with the `imperative` reason.

:component-example{name="stepper-with-controls-example"}

### Control active item

You can control the current step by using the `default-value` prop or the `v-model` directive with the `value` of the item. If no `value` is provided, it defaults to the index as a string.

:component-example{name="stepper-model-value-example"}

### Check a step

Every change runs `value-change` first, with its `reason`: `item-press`, `next-press`, `previous-press`, `item-removed` or `imperative`. Call `details.cancel()` to keep people on a step until its fields are valid.

:component-example{name="stepper-value-change-example"}

### With panel slot

Use the `#panel` slot to customize the panel of each item.

:component-example{name="stepper-panel-slot-example"}

### With custom slot

Use the `slot` property to customize a specific item.

You have access to the following slots:

- `#{{ item.slot }}`{lang="ts-type"}
- `#{{ item.slot }}-indicator`{lang="ts-type"}
- `#{{ item.slot }}-wrapper`{lang="ts-type"}
- `#{{ item.slot }}-title`{lang="ts-type"}
- `#{{ item.slot }}-description`{lang="ts-type"}

:component-example{name="stepper-custom-slot-example"}

## Parts

The Stepper renders its steps and its panels from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/stepper`. Each one comes with the classes of the Stepper theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/stepper) of the same name.

::component-example
---
collapse: true
name: 'stepper-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Stepper`{lang="ts-type"} | A `div`. Takes `color`, `size`, `orientation`, `ui` and `class`. Name it with `aria-label`. |
| `StepperList`{lang="ts-type"} | An `ol`, the steps. |
| `StepperItem`{lang="ts-type"} | An `li`, one step, with its `value`, `disabled` and `completed`. |
| `StepperContainer`{lang="ts-type"} | A `div` around the trigger and the separator. |
| `StepperTrigger`{lang="ts-type"} | A `button` that makes its step current. |
| `StepperIndicator`{lang="ts-type"} | A `span`, the number or icon of the step. |
| `StepperIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `StepperSeparator`{lang="ts-type"} | A `div`, the line to the next step. |
| `StepperWrapper`{lang="ts-type"} | A `div` around the title and the description. |
| `StepperTitle`{lang="ts-type"} | A `div` that names the step. |
| `StepperDescription`{lang="ts-type"} | A `div` that describes the step. |
| `StepperPanel`{lang="ts-type"} | A `div`, with the `value` of its step. |
| `StepperPrevious`{lang="ts-type"} | A [Button](/docs/components/button) that moves to the previous step. |
| `StepperNext`{lang="ts-type"} | A [Button](/docs/components/button) that moves to the next step. |

Each part of a step shows its status with `data-complete`, `data-current` or `data-upcoming`, and a step out of reach has `data-disabled`.

::note
The module also exports `unstyled`, the same parts without a class: `unstyled.Root`, `unstyled.List`, `unstyled.Item`, `unstyled.Trigger`, `unstyled.Indicator`, `unstyled.Separator`, `unstyled.Title`, `unstyled.Description`, `unstyled.Panel`, `unstyled.Previous` and `unstyled.Next`.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` event receives the new value and its `details`: the `reason`, the DOM `event`, the `source` and a `cancel()` function. It does not run for the first step.

| Reason | When |
| ---- | ---- |
| `item-press`{lang="ts-type"} | A step was pressed. |
| `next-press`{lang="ts-type"} | A `StepperNext` was pressed. |
| `previous-press`{lang="ts-type"} | A `StepperPrevious` was pressed. |
| `item-removed`{lang="ts-type"} | The current step left the page and another was made current. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `StepperController`{lang="ts-type"}, with `next()`, `previous()`, `setValue(value)`, `getValue()` and `focus()` |

::tip
You can also pass your own `createStepperController()` to the `controller` prop, to share it.
::

## Theme

:component-theme

## Changelog

:component-changelog
