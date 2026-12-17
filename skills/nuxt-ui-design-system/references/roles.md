# Nuxt UI v5 role variables

Derived from the CSS Variables page of the docs. Set them on `:root` and `.dark`, both blocks for each variable since a `:root` value also applies in dark mode, unlayered or in `@layer base`, except `--ui-control-px`, `--ui-control-py`, `--ui-control-gap`, `--ui-control-icon-size`, `--ui-control-box`, `--ui-control-size` and `--ui-control-thickness`, which components set in their `size` variants (see Control sizes). `neutral-<n>` means `var(--ui-color-neutral-<n>)`. An unset variable is a hook: its utility holds the default, so don't read it with `var()`.

## Colors

| Variable | Read by | Light | Dark |
| --- | --- | --- | --- |
| `--ui-color-<color>-50` … `-950` | Shade utilities (`bg-primary-600`) and the alias | From `@plugin "@nuxt/ui/colors"` | Same |
| `--ui-<color>` | `bg-<color>`, `text-<color>`, the `solid` variant | Shade `500`, `neutral` `900` | Shade `400`, `neutral` `50` |

`--ui-accent` is the color of the component, set by its `color` prop. A class like `[--ui-accent:var(--ui-success)]` sets it outside a component.

Aliases: `primary` (sky), `secondary` (violet), `success` (emerald), `info` (blue), `warning` (amber), `error` (red), `neutral` (gray). Plugin syntax: `primary: <palette>`, `primary: <palette> <light shade> <dark shade>`, or shades alone. `black` and `white` work as shades. An alias on a gray palette is monochrome.

## Text

| Variable | Read by | Light | Dark |
| --- | --- | --- | --- |
| `--ui-text-faint` | Placeholders, field and menu icons | `neutral-400` | `neutral-500` |
| `--ui-text-muted` | Descriptions, help text, inactive tabs | `neutral-500` | `neutral-400` |
| `--ui-text-default` | Body, labels, menu text | `neutral-700` | `neutral-200` |
| `--ui-text-strong` | Titles, field values, selected items | `neutral-900` | `white` |
| `--ui-text-contrast` | Text on `bg-neutral` and solids | `white` | `neutral-900` |

## Background

| Variable | Read by | Light | Dark |
| --- | --- | --- | --- |
| `--ui-bg-default` | Page, cards, `outline` variant | `white` | `neutral-950` |
| `--ui-bg-tint` | Hovered rows and items, table heads | Unset: `bg-soft` at 50% | Same |
| `--ui-bg-soft` | Highlighted items, `soft` neutral variant | `neutral-400` at 12% | `neutral-400` at 10% |
| `--ui-bg-strong` | Active menu items, hovered `soft` and `subtle` neutral variants | `neutral-400` at 19% | `neutral-400` at 14% |
| `--ui-bg-backdrop` | Behind Modal, Slideover, Drawer | Unset: the color `bg-soft` paints on the page at 75%, `bg-default` at 75% once `--ui-bg-overlay` is set | `bg-default` at 75% |
| `--ui-bg-overlay` | Menus, popovers, tooltips, modals, toasts | Unset: `bg-default` | `--ui-bg-default` with `neutral-400` mixed in at 10% |
| `--ui-neutral-bg-hover` | Hovered `bg-neutral` | Unset: `--ui-neutral` at 90% | Same |

`--ui-bg-soft` and `--ui-bg-strong` are translucent, `color-mix(in oklab, var(--ui-color-neutral-400) <n>%, transparent)` at 12% and 19% in light mode, 10% and 14% in dark mode, so they sit one step above the page, a floating layer or a filled field. On the page `bg-soft` paints `neutral-100` in light mode and half a step above the `neutral-950` page in dark mode. A shade makes them opaque. `bg-opaque-soft` and `bg-opaque-accent-soft` paint the fill over the page color, for something drawn over other content.

## Border

| Variable | Read by | Light | Dark |
| --- | --- | --- | --- |
| `--ui-border-default` | `border-default`, `ring-default`, `divide-default`, `bg-border`: cards, menus, separators | `neutral-400` at 25% | `neutral-400` at 15% |
| `--ui-border-strong` | `border-strong`, `ring-strong`, `bg-border-strong`: checkboxes, radios, `outline` neutral, tracks of Progress, Slider, Switch | `neutral-400` at 45% | `neutral-400` at 23% |
| `--ui-overlay-border-default`, `--ui-overlay-border-strong` | Ring and arrow of a floating layer where `--ui-bg-overlay` is set, dark mode by default | The border as an opaque color on `--ui-bg-overlay` | Same |

The borders are translucent like the fills. Where `--ui-bg-overlay` is set, dark mode by default, a border set on `--ui-border-*` doesn't reach the ring and the arrow of a floating layer, set `--ui-overlay-border-*` as well.

## Per-color roles

Unset by default, for every alias and added color. Set one only when the design system differs from the recipe.

| Variable | Read by | Recipe |
| --- | --- | --- |
| `--ui-<color>-bg-hover` | Hovered `solid` | Color at 75%, 85% in dark |
| `--ui-<color>-bg-tint` | Callouts, highlighted calendar days | Color at 5% |
| `--ui-<color>-bg-soft` | `soft`, `subtle`, highlighted DropdownMenu and ContextMenu items | Color at 10% |
| `--ui-<color>-bg-strong` | Hovered `soft`, `subtle`, active DropdownMenu and ContextMenu items | Color at 15% |
| `--ui-<color>-text-strong` | `text-<color>`, prose links | `text-default` |
| `--ui-<color>-text-default` | `soft`, `subtle`, `outline`, `ghost` labels | The color |
| `--ui-<color>-text-muted` | `link` Button, Avatar fallback | Text at 75% |
| `--ui-<color>-text-faint` | Menu item icons, Callout list markers | Text at 50% |
| `--ui-<color>-text-contrast` | Text on `solid` | `--ui-text-contrast` |
| `--ui-<color>-border-default` | Callouts, colored separators | Color at 15% |
| `--ui-<color>-border-strong` | `outline`, `subtle` rings | Color at 30%, 21% in dark |
| `--ui-<color>-outline-focus` | Focus outline | Color at 25% |

The percentages are `--ui-accent-<role>-mix` on `:root` and `.dark` (`bg-tint`, `bg-soft`, `bg-strong`, `bg-hover`, `border-default`, `border-strong`, `outline-focus`). Set those to retune every color at once, the per-color variables for one color.

`--ui-neutral-<role>` falls back to the neutral token of the same name, except `bg-hover` (`--ui-neutral` at 90%), `text-contrast` (`--ui-text-contrast`) and `outline-focus` (`--ui-neutral` at 25%). `--ui-outline-focus` is the focus outline of components without a `color` prop, `primary` at 25%.

## Shape and layout

| Variable | Read by | Default |
| --- | --- | --- |
| `--ui-radius` | `rounded-xs` … `rounded-3xl` as `0.5`, `1`, `1.5`, `2`, `3`, `4`, `6` times it | `0.25rem` |
| `--ui-focus-width` | Focus outline width | `3px` |
| `--ui-disabled-opacity` | Disabled components | `75%` |
| `--ui-control-text-step` | Added to field text size, ChatPrompt sets its own | `0px` |
| `--ui-control-<px\|py\|gap\|icon-size>-<size>`, `--ui-control-text-<size>`, `--ui-control-text-<size>--line-height`, `--ui-control-box-<size>` | Sizes of Button, the fields, Select, FileUpload, Tabs, Tree and the menu items | See Control sizes |
| `--ui-container-width` | Container max width | `80rem` |
| `--ui-gutter` | Container side padding, Card/Modal/Slideover padding | `--spacing(4)`, `--spacing(6)` from `sm` |
| `--ui-header-height` | Header, Main height, PageAside offset | `4rem` |
| `--font-heading` (in `@theme`) | `h1`–`h6`, component titles | Unset: body font |
| `--ui-font-weight-heading` | Prose headings, component titles | Unset |
| `--ui-font-weight-body` | Body text | Unset: `400` |
| `--ui-prose-flow` | Space between prose blocks, headings, `hr` and list items as multiples | `--spacing(5)` |
| `--ui-prose-leading` | Line height of prose paragraphs, lists, code blocks, callouts and tables | `1.75` |
| `--ui-prose-scale-ratio` | Ratio between prose heading levels, sizes in `em` of the wrapper | `1.125` |
| `--ui-chart-1` … `-6` | Chart series | `--ui-primary`, blue, violet, amber, rose, cyan |

Radius steps in use: controls, menus and popovers `rounded-md` (1.5×), cards, alerts, toasts and modals `rounded-lg` (2×), small badges and tooltips `rounded-sm` (1×). A scale that isn't proportional goes in `@theme` as `--radius-md` / `--radius-lg` / `--radius-xl`, next to `--ui-radius`.

Shadows: menus, popovers, modals and toasts use `shadow-lg`, tooltips `shadow-sm`, tabs `shadow-xs`, cards none. Transitions run on `--ease-out`.

## Control sizes

`--ui-control-px`, `--ui-control-py`, `--ui-control-gap`, `--ui-control-icon-size` are set by each component's `size` variants, so `:root` can't change them. On Button, Input, Textarea, InputMenu, InputNumber, InputTags, Select, SelectMenu, FileUpload, Tabs and Tree each size reads them from a scale, and so do the items of DropdownMenu, ContextMenu, Listbox, CommandPalette, EditorSuggestionMenu and the Select, SelectMenu and InputMenu menus, with `py` as their padding on every side. `:root` sets the scale, `--ui-control-<px|py|gap|icon-size>-<size>`, and the text of each size, `--ui-control-text-<size>` and `--ui-control-text-<size>--line-height` (a length), which the same components read along with InputDate, InputTime and PinInput. The group labels of those menus and the tags of InputTags and InputMenu take the text `0.125rem` smaller with the reading line `0.25rem` shorter, and a tag's delete icon is as large as the control text. `--ui-control-box-<size>` is the box of Checkbox and RadioGroup and the thumb of Switch, `--spacing(3)` at `xs` to `--spacing(5)` at `xl` by `0.5`, the Switch width is twice the thumb plus `--spacing(1)`:

| Size | Height | `py` | `px` | `gap` | Icon | Text / line height |
| --- | --- | --- | --- | --- | --- | --- |
| `xs` | 24px | `--spacing(1.25)` | `--spacing(2)` | `--spacing(1)` | `--spacing(3.5)` | `--text-xs` / `--spacing(3.5)` |
| `sm` | 28px | `--spacing(1.75)` | `--spacing(2.5)` | `--spacing(1.5)` | `--spacing(3.5)` | `--text-xs` / `--spacing(3.5)` |
| `md` | 32px | `--spacing(2)` | `--spacing(2.5)` | `--spacing(1.5)` | `--spacing(4)` | `--text-sm` / `--spacing(4)` |
| `lg` | 36px | `--spacing(2.5)` | `--spacing(3)` | `--spacing(2)` | `--spacing(4)` | `--text-sm` / `--spacing(4)` |
| `xl` | 40px | `--spacing(2.5)` | `--spacing(3)` | `--spacing(2)` | `--spacing(5)` | `--text-base` / `--spacing(5)` |

The heights are those of Button and the fields: the text line height plus twice `py`, so `--ui-control-py-md: --spacing(1.5)` makes `md` 28px. The line height matches the icon, keep them equal so an icon-only button stays as tall as one with a label. Text that wraps or stacks reads `--ui-control-text-<size>--leading` (`--spacing(4)` at `xs` and `sm`, `--spacing(5)` at `md` and `lg`, `--spacing(6)` at `xl`): the labels and descriptions of Checkbox, RadioGroup and Switch, Textarea, FileUpload, menu item descriptions, and menu group labels and field tags (minus `0.25rem`). Textarea, FileUpload, group labels and tags take half the difference off `py`. Retune it with the line height so wrapped text stays readable. FileUpload reads the scale for its file items, its icon and the padding of its `button` variant, its `area` variant keeps `p-4` (`base` slot). InputDate and InputTime read the scale's padding and icon size, with gaps of their own that `--ui-control-gap-<size>` doesn't set, like PinInput's `gap-1.5` (retune those in the component's app config), NavigationMenu and Breadcrumb read its `md` values, and the PinInput and Calendar cells are as tall as a control of their size. The Calendar text keeps `text-*` classes on `cell`, `headCell` and `headingLabel`, retune it in the `calendar` app config. The other components keep their own values, retune a size in their app config: the slot is `base` on Badge and `root` on Checkbox, RadioGroup and Stepper:

`badge`, `checkbox`, `radioGroup`, `stepper`. Retune the ones the app uses.

The MCP `get-component-theme` tool lists the variables a component sets. Without it, read `node_modules/@nuxt/ui/dist/runtime/theme/<name>.js`. `--ui-control-size` (Calendar cells, Stepper indicators, the room around Timeline indicators) and `--ui-control-thickness` (Slider, Progress, ProgressGroup, Separator) are set per size the same way, on `root`: `calendar`, `stepper`, `timeline`, `slider`, `progress`, `progressGroup`, `separator`. The thickness of every size comes from `--ui-control-thickness-<size>` on `:root`, `1px`, `2px`, `4px`, `6px` and `8px` from `xs` to `xl`.

## Names an added color can't take

The name is lowercase words joined by dashes, not the name of its own palette, and none of:

- Tailwind CSS palettes and keywords: `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`, `slate`, `gray`, `zinc`, `neutral`, `stone`, `taupe`, `mauve`, `mist`, `olive`, `black`, `white`, `inherit`, `current`, `transparent`
- Nuxt UI tokens: `accent`, `backdrop`, `bg`, `border`, `contrast`, `default`, `faint`, `focus`, `muted`, `soft`, `strong`, `tint`, `highlight`, `layer`, and the seven aliases
- Any name whose `--ui-<name>` variable Nuxt UI sets, like `radius`, `gutter`, `overlay` or `text-muted`

## Internal, never set

`--ui-accent-*` (set by the `color` scope, use the per-color roles), `--ui-layer-*` (set by `bg-overlay`, use `--ui-overlay-*`), `--ui-highlight`, `--spotlight-color`, `--ui-font-heading`.
