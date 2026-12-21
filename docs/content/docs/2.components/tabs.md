---
description: A set of tab panels that are displayed one at a time.
category: navigation
keywords:
  - tabbed
  - panels
  - sections
links:
  - label: Tabs
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/tabs
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Tabs.vue
---

## Usage

Use the Tabs component to display a list of items in tabs.

::component-example
---
collapse: true
prettier: true
name: 'tabs-example'
---
::

::note
Give the Tabs an `aria-label` or `aria-labelledby` attribute to name the list of tabs. Every other attribute lands on the root element.
::

::tip
:kbd{value="tab"} moves focus to the selected tab, then to its panel when nothing inside it can take focus. The arrow keys move between the tabs following the reading direction, :kbd{value="home"} and :kbd{value="end"} move to the first and last tabs.
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `label?: string`{lang="ts-type"}
- [`icon?: string`{lang="ts-type"}](#icon)
- [`mirror?: boolean`{lang="ts-type"}](#icon)
- `avatar?: AvatarProps`{lang="ts-type"}
- `badge?: string | number | BadgeProps`{lang="ts-type"}
- `content?: string`{lang="ts-type"}
- `value?: string`{lang="ts-type"}
- [`disabled?: boolean`{lang="ts-type"}](#disabled)
- [`keepMounted?: boolean`{lang="ts-type"}](#keep-mounted)
- [`hiddenUntilFound?: boolean`{lang="ts-type"}](#hidden-until-found)
- [`slot?: string`{lang="ts-type"}](#with-custom-slot)
- `class?: any`{lang="ts-type"}
- `ui?: { tab?: ClassNameValue, tabIcon?: ClassNameValue, leadingAvatar?: ClassNameValue, label?: ClassNameValue, trailingBadge?: ClassNameValue, panel?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to its tab. Its `class` goes to its panel.

You can pass any property from the [Link](/docs/components/link#api) component such as `to`, `target`, etc. to [render a tab as a link](#with-links).

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  items:
    - label: Account
      icon: 'i-lucide-user'
      content: 'Manage your account.'
    - label: Password
      icon: 'i-lucide-lock'
      content: 'Update your password.'
---
::

::tip
The `value` of an item identifies its tab and pairs it with its panel. It is always a string and defaults to the index of the item, as a string: `'0'`, `'1'`. Wrap a number in `String()`, like `String(user.id)`.
::

### Icon

Use the `icon` property of an item to display an [Icon](/docs/components/icon) in its tab. It is hidden from assistive technologies, so a tab that only shows an icon still needs a `label`.

Set the `mirror` property on icons that point a way, like arrows, to flip them in right-to-left text.

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  items:
    - label: Inbox
      icon: 'i-lucide-mail'
      content: '3 unread messages.'
    - label: Replies
      icon: 'i-lucide-reply'
      mirror: true
      content: 'Wren replied to your message.'
---
::

### Disabled

Use the `disabled` property of an item to prevent its selection. The tab stays focusable with the arrow keys, so people can discover it.

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  items:
    - label: Overview
      content: 'Revenue, visitors and sign-ups.'
    - label: Analytics
      content: 'Where your visitors come from.'
    - label: Reports
      disabled: true
      content: 'Reports are available on the Pro plan.'
---
::

### Panel

Set the `panel` prop to `false` to render the list of tabs without any panels. Defaults to `true`.

::component-code
---
ignore:
  - panel
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  panel: false
  items:
    - label: Account
      icon: 'i-lucide-user'
      content: 'Manage your account.'
    - label: Password
      icon: 'i-lucide-lock'
      content: 'Update your password.'
---
::

### Keep Mounted

Panels unmount when another tab is selected. Use the `keep-mounted` prop to keep them hidden in the page, which preserves their local state such as a draft.

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  keepMounted: true
  items:
    - label: Account
      icon: 'i-lucide-user'
      content: 'Manage your account.'
    - label: Password
      icon: 'i-lucide-lock'
      content: 'Update your password.'
---
::

::note
You can inspect the DOM to see each panel being rendered. Use the `keepMounted` property of an item to set it for one panel.
::

### Hidden Until Found

Use the `hidden-until-found` prop to keep hidden panels available to the browser's find in page. A match selects its tab. This also keeps the panels mounted.

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  hiddenUntilFound: true
  items:
    - label: Shipping
      content: 'Orders leave our warehouse within two working days.'
    - label: Returns
      content: 'Opened electronics carry a restocking fee of 10 percent.'
---
::

::note
Use your browser's find command to search for "restocking fee". Use the `hiddenUntilFound` property of an item to set it for one panel.
::

### Color

Use the `color` prop to change the color of the Tabs.

::component-code
---
ignore:
  - panel
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  color: neutral
  panel: false
  items:
    - label: Account
    - label: Password
---
::

### Variant

Use the `variant` prop to change the variant of the Tabs.

::component-code
---
ignore:
  - panel
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  color: neutral
  variant: link
  panel: false
  items:
    - label: Account
    - label: Password
---
::

### Size

Use the `size` prop to change the size of the Tabs.

::component-code
---
ignore:
  - panel
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  size: xl
  variant: pill
  panel: false
  items:
    - label: Account
    - label: Password
---
::

::tip
Horizontal Tabs are as tall as a [Button](/docs/components/button) of the same size. Set `--ui-tabs-track-padding` on the `list` slot to change the space around the selected tab, the height stays the same up to the vertical padding of the size.
::

### Orientation

Use the `orientation` prop to change the orientation of the Tabs. Defaults to `horizontal`. The Up and Down arrow keys move between vertical tabs.

::component-code
---
ignore:
  - panel
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  orientation: vertical
  variant: pill
  panel: false
  items:
    - label: Account
    - label: Password
---
::

### Activation

Arrow keys select a tab as soon as they focus it. Set the `activation` prop to `manual` to wait for :kbd{value="enter"} or :kbd{value="space"}, when showing a panel takes time. Defaults to `automatic`.

::component-code
---
ignore:
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  activation: manual
  items:
    - label: Preview
      content: 'Welcome back, you have 3 unread messages.'
    - label: Code
      content: 'The source of the preview.'
---
::

### Loop

Arrow keys wrap around at either end of the list. Set the `loop` prop to `false` to stop there. Defaults to `true`.

::component-code
---
ignore:
  - panel
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  loop: false
  panel: false
  items:
    - label: Day
    - label: Week
    - label: Month
---
::

### Indicator

The indicator marks the selected tab. Use the `indicator` prop with `followHover` to make it follow the tab under the pointer, it goes back to the selected tab when the pointer leaves the list.

::component-code
---
prettier: true
ignore:
  - indicator
  - panel
  - items
external:
  - items
externalTypes:
  - TabsItem[]
props:
  indicator:
    followHover: true
  variant: link
  panel: false
  items:
    - label: Day
    - label: Week
    - label: Month
---
::

::tip
The indicator is positioned with the `--active-tab-left`, `--active-tab-right`, `--active-tab-top`, `--active-tab-bottom`, `--active-tab-width` and `--active-tab-height` CSS variables, measured from the list. Use them in the `indicator` slot to draw your own marker. Until they are measured, like on a page rendered on the server, the indicator is anchored to the selected tab in CSS.
::

### Elements

Use the `as` prop to change the element of the `root`, the `list` or the panels, like `{ root: 'section', panel: 'article' }`{lang="ts-type"}. A single value changes the root element. Roles and state stay on each element.

::component-code
---
ignore:
  - as
  - items
external:
  - items
props:
  as:
    root: section
    panel: article
  items:
    - label: Account
      content: 'This is the account content.'
    - label: Password
      content: 'This is the password content.'
---
::

## Examples

### Control active item

You can control the selected tab by using the `default-value` prop or the `v-model` directive with the `value` of the item, a string. Without a `default-value`, the first enabled tab is selected. Use `null` to select nothing.

:component-example{name="tabs-model-value-example"}

### Cancel a change

The `value-change` event receives the new value and its `details`. Call `details.cancel()` to reject the change, `v-model` then keeps its value.

:component-example{name="tabs-value-change-example"}

### With route query

You can control the selected tab by a URL query parameter, using `route.query.tab` as the `value` of the item.

:component-example{name="tabs-route-query-example"}

### With links

Give the items a `to` or `href` property to render the tabs as links. They keep their tab role, and modified clicks such as :kbd{value="mod"} + click keep their browser behavior. Derive the selected value from the route, the navigation updates it.

:component-example{name="tabs-links-example"}

### With panel slot

Use the `#panel` slot to customize the panel of each item.

:component-example{name="tabs-panel-slot-example"}

### With custom slot

Use the `slot` property to customize the panel of a specific item.

You will have access to the following slots:

- `#{{ item.slot }}`{lang="ts-type"}

::component-example
---
collapse: true
name: 'tabs-custom-slot-example'
---
::

::tip
The `#leading`, `#default` and `#trailing` slots customize the tabs. They receive `selected` to render the selected tab differently.
::

### With bottom tab bar

Use the `ui` prop to transform the Tabs into a mobile-style bottom tab bar with icons and small labels, similar to YouTube or Instagram.

::component-example
---
collapse: true
name: 'tabs-bottom-tab-bar-example'
---
::

### With animation

Panels expose `data-starting-style` as they enter and `data-ending-style` as they leave, and the previous panel stays mounted through its exit. Use `data-activation-direction` to slide them the way the selection moved, with the panels in the same grid cell so they overlap during the transition.

::component-example
---
collapse: true
name: 'tabs-animation-example'
---
::

::note
The tabs have `data-selected`, `data-disabled` and `data-has-icon`, the list has `data-has-icons`, an icon with `mirror` has `data-mirror` and the indicator has `data-visible` once it is measured. Every part has `data-orientation` and `data-activation-direction` (`none`, `left`, `right`, `up` or `down`).
::

### With responsive orientation

Set the `orientation` prop from a media query to show the tabs in a column beside the panels on wide screens and in a row above them on phones. The arrow keys follow it.

::component-example
---
collapse: true
name: 'tabs-responsive-orientation-example'
---
::

### With scrollable list

When the list scrolls, selecting a tab scrolls it into view inside the list, whether it is clicked, reached with an arrow key or selected from outside.

::component-example
---
collapse: true
name: 'tabs-scroll-example'
---
::

### With a controller

Every Tabs has a controller, exposed through a template ref, to select a tab or move focus to the tabs from anywhere. `select()` and `setValue()` run `value-change` like a press, and return `false` when the tab is disabled or the change is canceled.

::component-example
---
collapse: true
name: 'tabs-expose-example'
---
::

::tip
You can also pass your own `createTabsController()` to the `controller` prop, to share it.
::

## Parts

The Tabs renders its list and its panels from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/tabs`. Each one comes with the classes of the Tabs theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/tabs) of the same name.

::component-example
---
collapse: true
name: 'tabs-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Tabs`{lang="ts-type"} | A `div`. Takes `color`, `variant`, `size`, `orientation`, `square`, `ui` and `class`. |
| `TabsList`{lang="ts-type"} | A `div`, the list of tabs. Give it the accessible name. |
| `TabsTab`{lang="ts-type"} | A `button`, with its `value`. |
| `TabsTabIcon`{lang="ts-type"} | A `span` around the icon of a tab. |
| `TabsIndicator`{lang="ts-type"} | A `span`, the marker of the selected tab. |
| `TabsPanel`{lang="ts-type"} | A `div`, with the `value` of its tab. |
| `TabsLabel`{lang="ts-type"} | A `span`, the label of a tab. |
| `TabsLeadingAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |
| `TabsTrailingBadge`{lang="ts-type"} | A [Badge](/docs/components/badge). |

::note
The module also exports `unstyled`, the same parts without a class: `unstyled.Root`, `unstyled.List`, `unstyled.Tab`, `unstyled.TabIcon`, `unstyled.Indicator` and `unstyled.Panel`.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` event receives the new value and its `details`: the `reason`, the DOM `event`, the `source` and a `cancel()` function. It does not run for the initial selection.

| Reason | When |
| ---- | ---- |
| `item-press`{lang="ts-type"} | A tab was pressed. |
| `list-navigation`{lang="ts-type"} | The arrow, :kbd{value="home"} or :kbd{value="end"} keys moved the selection. |
| `find-in-page`{lang="ts-type"} | The browser's find in page matched text in a hidden panel. |
| `item-removed`{lang="ts-type"} | The selected tab left the page and another was selected. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `TabsController`{lang="ts-type"}, with `select(value)`, `setValue(value)`, `getValue()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
