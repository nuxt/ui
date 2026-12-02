# Theme Structure

Theme files define component styling using the variants engine in `src/runtime/utils/tv.ts`.

## File Location

Themes live in `src/runtime/theme/` with kebab-case naming (e.g., `button.ts`, `input-menu.ts`).

## Shape

A theme is `slots`, `variants`, `compoundVariants` and `defaultVariants`. Every component declares its elements under `slots`, including the ones made of a single element, which declare one `root` slot (`base` for a control or a prose component, see the table below).

Classes in `variants` and `compoundVariants` are always given per slot, as an object keyed by slot name. A bare string or array targets no slot: the engine ignores it and warns in development. An empty string is fine for a value that only exists to be matched in `compoundVariants` (`solid: ''`).

`test/utils/theme-slots.spec.ts` checks every theme for this and names the theme and the key. `v4` writes classes bare, where they meant the `base` slot, so they come back with a sync.

```ts
variants: {
  size: {
    md: { base: 'text-sm', leadingIcon: 'size-5' }
  }
},
compoundVariants: [{
  loading: true,
  leading: true,
  class: { leadingIcon: 'animate-spin' }
}]
```

## Control tokens

A control, a Button, a Badge or a field, does not write the padding, gap and icon size of a `size` as classes. The size sets four variables on the outermost slot, `root` where the theme has one and `base` otherwise, and plain classes read them:

```ts
slots: {
  base: 'inline-flex items-center',
  leadingIcon: 'shrink-0'
},
variants: {
  size: {
    md: {
      base: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap) text-sm',
      leadingIcon: 'size-(--ui-control-icon-size)'
    }
  },
  square: {
    true: { base: 'px-(--ui-control-py)' }
  }
}
```

The values come from the scale `base.css` declares, `--ui-control-<px|py|gap|icon-size>-<size>`, so an app changes them once from CSS. A control whose sizes differ from that scale in any value, like Badge or Checkbox, writes its own `--spacing()` values instead.

The classes that read the padding, the gap and the icon size stay in the `size` entry, next to the ones that write them. In the slot they would be dropped by a function slot from an app, and applied to a size an app adds without the variables. A theme without `size`, like NavigationMenu, writes and reads them in the same variant entry.

A variant that reads a variable for another purpose, `square`, `leading`, `orientation`, has to be declared after the one that sets the same property, since the last variant wins: `square` after what sets the horizontal padding.

Reach for this before a `size` × something compound: the size writes a value, another variant picks the property that reads it. A compound is hard to override from an app config, a token is one class.

## Variable Names

Every CSS variable starts with `--ui-` and follows one of three shapes:

- A family of named values puts the property first, like Tailwind's theme namespaces (`--font-weight-semibold`, `--radius-lg`): `--ui-bg-soft`, `--ui-text-muted`, `--ui-outline-focus`, `--ui-font-weight-heading`. A variable behind a utility is named like the utility.
- A value that sizes one thing is `<subject>-<property>`: `--ui-header-height`, `--ui-container-width`, `--ui-control-px`, `--ui-control-icon-size`, `--ui-focus-width`, `--ui-disabled-opacity`.
- A quantity on its own stays bare: `--ui-radius`, `--ui-gutter`.

Write the default in the unit of the Tailwind scale it replaces, so an app that changes the scale moves it too: `--spacing(4)` for a padding, `3px` for an outline width, `75%` for an opacity.

## Fields

The box of a field is its outermost element, and what it holds is in its flow. A `div` at the root is `root` and a native element is `base`. Nothing floats over the input, so a theme never reserves a padding for an icon: the `leading` and the `trailing` take the room of their content.

- Input, Textarea, InputNumber, InputMenu and InputTags wrap a native element. `root` is the box and has no padding. `base` is the native element with the padding of the size, and the `leading` and the `trailing` bring their own. Next to one of them, the padding of the input on that side is the gap. This way the input covers the box wherever there is no `leading` or `trailing`, and a click or a text selection starts on it.
- The box follows the state of its direct child: `has-[>:focus-visible]`, `has-[>:disabled]`. A button in the `leading` or the `trailing` is one level down and doesn't light it. InputTags and InputMenu use `has-[input:focus-visible]:` instead, since their input can be two levels down.
- Select, SelectMenu, InputDate and InputTime are the box themselves, with the padding and the gap of the size. On Select and SelectMenu the box is a `<button>`, so it is `base`. On InputDate and InputTime it is a `div` around the segments, so it is `root`. Each has its own theme: SelectMenu extends Select and InputTime extends InputDate.
- The `leading` comes after the native element in the DOM and is placed with `order-first`, so the input keeps the first tab stop. It starts with an invisible character (`before:content-['x'] before:w-0 before:invisible`): an inline box sits on a line of text by its first item, and this gives the `leading` the baseline of the text instead of the bottom of an icon.
- A field whose content wraps (InputTags, InputMenu with `multiple`) puts it in a `tags` container, which takes the padding of the size in place of the input, so the `leading` and the `trailing` stay centered on the box.

## Static Theme

A theme is a plain object wrapped in `defineTheme`. It never reads module options, so every class it can produce is written in the file and Tailwind finds it by scanning `src/runtime/theme` from the package, through `@source '../theme'` in `src/runtime/css/sources.css`. Components import it directly (`import theme from '../theme/accordion'`), and `#build/ui/*` re-exports it for app code.

`defineTheme` checks `compoundVariants` and `defaultVariants` against `variants`, and keeps their values typed as the variant's values, which inference alone widens to `string`. A theme that builds on another uses `extendTheme(base, {...})` instead, typed after `defuFn`: its values win, a function receives the base value and returns the new one, and `compoundVariants` concatenate. Type a function's parameter from the base (`(prev: typeof input.variants.variant) => ...`) so the variant values survive.

Write each class out whole. A class built at runtime, from a template literal (`` `${hover}bg-soft` ``), a helper that maps or rewrites classes, or a string with escaped quotes (`'content-[\'*\']'`), never reaches Tailwind's scanner and gets no CSS. Use backticks for a class that holds quotes, and give a helper that rewrites classes its results as literals, like `replaceFocus` in `input.ts`. The `theme classes` test in `test/utils/theme-slots.spec.ts` fails on any class the themes resolve to that isn't spelled out in `src/runtime/theme`.

```ts
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'w-full',
    item: 'border-b border-default last:border-b-0',
    trigger: 'flex items-center gap-1.5 font-medium text-sm py-3.5',
    content: 'overflow-hidden',
    body: 'text-sm pb-3.5'
  },
  variants: {
    disabled: {
      true: {
        trigger: 'cursor-not-allowed opacity-75'
      }
    }
  }
})
```

## Colors

A component with a `color` prop doesn't repeat its classes per color. `colorVariant` from `./color` builds the `color` group: each color sets `--ui-accent` on the slots you pass, and the classes read it through the `accent` utilities listed in [Accent Tokens](#accent-tokens). The variant then holds one set of classes for every color, with no `color` compounds:

```ts
import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    base: 'font-medium inline-flex items-center transition-colors',
    label: 'truncate',
    leadingIcon: 'shrink-0',
    trailingIcon: 'shrink-0'
  },
  variants: {
    // Sets `--ui-accent` on `base` for each color
    color: colorVariant({ base: '' }),
    variant: {
      solid: { base: 'text-accent-contrast bg-accent hover:bg-accent-hover' },
      outline: { base: 'ring ring-inset ring-accent-strong text-accent-default bg-default' },
      soft: { base: 'text-accent-default bg-accent-soft' }
    },
    size: {
      xs: { base: 'text-xs' },
      md: { base: 'text-sm' }
    }
  },
  defaultVariants: {
    color: 'primary',
    variant: 'solid',
    size: 'md'
  }
})
```

Scope the root slot, so a `[--ui-accent:…]` class on the component reaches all of it, and don't scope a slot inside it again. Scope an inner slot only when its color differs from the root's: a per-item color, a slot rendered as another component with its own color, like Timeline's indicator, which is an Avatar, a part rendered in a portal, or the one colored part of a component that wraps your content, like the dot of a Chip. A theme that extends another and drops its `root` slot scopes its own outer slot, as Select does with `color: () => colorVariant({ base: '' })`. `neutral` needs no entry of its own: it sets the accent roles to the surface tokens, so the same classes render the neutral look.

Every slot passed to `colorVariant` gets the scope, so put the classes the colors share in `slots`. A component whose neutral is a different design, not a neutral version of the colored one, overrides the `neutral` entry, which replaces those classes and the scope, so its own classes can't read `accent`: `{ ...colorVariant({ base: '' }), neutral: { base: '...', icon: '...' } }`.

For a second color on the same element, use `highlightColorVariant` (sets `--ui-highlight`) or `spotlightColorVariant` (sets `--spotlight-color`). A compound that still has to match colors lists them with `colors` from the same file, never with a template string: `color: colors.filter(color => color !== 'neutral')`.

## Reusing Variants

Import shared variants from other themes:

```ts
import { fieldGroupVariant } from './field-group'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: { ... },
  variants: {
    ...fieldGroupVariant,
    // Additional variants
  }
})
```

## Semantic Colors

Always use semantic colors, never Tailwind palette colors:

### Text Colors
- `text-strong` - Headings and emphasized text
- `text-default` - Primary text
- `text-muted` - Secondary text
- `text-faint` - Placeholder and disabled text
- `text-contrast` - Text on a solid (`bg-neutral`, `bg-accent`)

### Background Colors
- `bg-default` - The page
- `bg-tint` - The lightest fill: hovered items, code blocks, table heads
- `bg-backdrop` - The layer behind a Modal, a Slideover and a Drawer
- `bg-soft` - Soft fill (neutral soft variants, raised areas)
- `bg-strong` - Strong fill (tracks, hover of `bg-soft`)
- `bg-neutral` / `bg-neutral-hover` - The neutral solid and its hover

### Border Colors
- `border-default` - Standard borders, `ring-default`, `divide-default`
- `border-strong` - Field outlines
- `outline-focus` - Focus outline of a component without a `color` prop

### Accent Tokens
The `color` prop accepts `primary`, `secondary`, `success`, `info`, `warning`, `error` and `neutral`. Colored classes read the scoped color through `accent` roles, never through an alias name, so every color and the neutral scope can tune each state. Each role is the neutral token of the same name with `accent-` in front, and `color="neutral"` resolves it to that token:
- `bg-accent` / `bg-accent-hover` - The color itself (solid) and its hover (`bg-neutral` / `bg-neutral-hover` for neutral)
- `text-accent-contrast` - Text on the solid
- `bg-accent-tint` / `bg-accent-soft` / `bg-accent-strong` - Fills
- `text-accent-default` / `text-accent-muted` / `text-accent-faint` - Text steps, tunable per color with `--ui-<color>-text-default`. `text-accent`, like `bg-accent` and `ring-accent`, is the raw color, the solid
- `ring-accent-default` / `ring-accent-strong` - Borders, also on `border-*`: 25% and 40% of the color, `border-default` and `border-strong` for neutral. Every `outline` and `subtle` variant rings with `strong`, and `subtle` keeps the `soft` fill. `default` draws lines, like a Separator. A prose Callout and inline Code are `bg-accent-tint` with `border-accent-default`, the border of a code block
- `outline-accent-focus` - Focus outline

The full list with values is in `src/runtime/css/tokens.css` and the [CSS Variables](../../docs/content/docs/1.getting-started/5.theme/2.css-variables.md#accent) docs.

## Logical Properties (RTL)

Components must work in RTL by default. `provideLocale` writes `dir` on `<html>`, where UI SDK and Reka read it, so the theme only needs to stay direction-agnostic: always use CSS **logical** properties, never physical ones.

| Physical (avoid) | Logical (use) |
|---|---|
| `ml-*` / `mr-*` | `ms-*` / `me-*` |
| `pl-*` / `pr-*` | `ps-*` / `pe-*` |
| `left-*` / `right-*` | `start-*` / `end-*` |
| `text-left` / `text-right` | `text-start` / `text-end` |
| `border-l` / `border-r` | `border-s` / `border-e` |
| `rounded-l/r-*` | `rounded-s/e-*` |
| `rounded-tl/tr/bl/br-*` | `rounded-ss/se/es/ee-*` |

These render identically in LTR, so prefer them even when a component has no RTL case yet.

Some things logical properties don't cover, handle them explicitly:
- **`transform`** (`translate-x-*`, `-scale-x-*`) does not flip. Add an `rtl:` counterpart when it is direction-dependent (e.g. `translate-x-1/2 rtl:-translate-x-1/2`). Centering (`*-1/2` with a translate) is symmetric and needs nothing.
- **`cursor-w/e-resize`** and **gradients** (`bg-linear-to-l/r`) are physical with no logical form, add `rtl:` counterparts.
- **Transitions** must name the logical property they animate (`transition-[inset-inline-start,inset-inline-end,width]`, not `transition-[left,right,width]`).
- An **`absolute`** element needs an explicit `start-*`/`end-*` anchor, don't rely on its static position (unreliable in RTL).

Keep physical only when the class is tied to a physical prop **value** (`side`, `direction`, `position` = `left`/`right`), or when positioning is driven by a Reka `offsetLeft`-based CSS variable (which already tracks correctly in RTL).

## Animations

Common animation classes:
```ts
// Accordion expand/collapse
content: 'data-[state=open]:animate-[accordion-down_200ms_var(--ease-out)] data-[state=closed]:animate-[accordion-up_200ms_var(--ease-out)]'

// Modal fade/scale
overlay: 'data-[state=open]:animate-[fade-in_200ms_var(--ease-out)] data-[state=closed]:animate-[fade-out_200ms_var(--ease-out)]'
content: 'data-[state=open]:animate-[scale-in_200ms_var(--ease-out)] data-[state=closed]:animate-[scale-out_200ms_var(--ease-out)]'

// Loading spinner
leadingIcon: 'animate-spin'
```

## Compound Variants

Apply styles when multiple conditions match:

```ts
compoundVariants: [
  // Color + variant
  {
    color: 'primary',
    variant: 'solid',
    class: { base: 'bg-primary text-contrast' }
  },
  
  // Variant + boolean
  {
    loading: true,
    leading: true,
    class: { leadingIcon: 'animate-spin' }
  },
  
  // Multiple slots
  {
    loading: true,
    leading: true,
    class: {
      leadingIcon: 'animate-spin'
    }
  },
  
  // Array of variants
  {
    color: 'neutral',
    variant: ['outline', 'subtle'],
    class: { base: 'focus-visible:ring-2 focus-visible:ring-neutral' }
  }
]
```

## Slot Naming Conventions

| Slot | Usage |
|------|-------|
| `root` | Outermost element, or the wrapper around `base` when there is one |
| `base` | The element the component stands for: the box of a control (anything that can sit in a `FieldGroup`: Button, Badge, the `<input>` of Input, the trigger of Select) or the HTML element of a prose component (`<p>`, `<h1>`, `<pre>`). Wrapped in a `root` when it needs one, outermost otherwise. Not used on other components |
| `leading` / `trailing` | Icon/content containers |
| `leadingIcon` / `trailingIcon` | Icon elements |
| `label` | Text label |
| `content` | Main content area |
| `overlay` | Background overlay |
| `header` / `body` / `footer` | Structural sections |
