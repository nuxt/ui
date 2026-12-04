# Design System

## Semantic colors

Nuxt UI uses 7 semantic colors. Never use raw Tailwind palette colors in components — always use these semantic names.

| Color | Default | When to use |
|---|---|---|
| `primary` | sky | CTAs, active states, brand accent, links |
| `secondary` | violet | Secondary actions, complementary highlights |
| `success` | emerald | Success messages, confirmations, positive states |
| `info` | blue | Informational alerts, tips, neutral highlights |
| `warning` | amber | Warnings, caution states, pending actions |
| `error` | red | Errors, destructive actions, validation failures |
| `neutral` | gray | Text, borders, backgrounds, disabled states, chrome |

### Choosing colors for components

- **Primary action** on a page (submit, save, confirm) → `color="primary"`
- **Secondary actions** (cancel, back, alternative) → `color="neutral"` with `variant="outline"` or `"ghost"`
- **Destructive actions** (delete, remove) → `color="error"`
- **Status indicators** → match the semantic meaning: `success`, `warning`, `error`, `info`
- **Navigation and chrome** → `color="neutral"`

### Configuring colors

Colors are set in CSS, the same for Nuxt and Vue, with the `@nuxt/ui/colors` plugin after the imports. Aliases left out keep their default:

```css
/* main.css */
@import "tailwindcss";
@import "@nuxt/ui";

@plugin "@nuxt/ui/colors" {
  primary: indigo;
  secondary: violet;
  success: emerald;
  error: rose;
  neutral: zinc;
}
```

Only palettes that exist in your theme work — either Tailwind's defaults or custom colors defined with `@theme`. There is no `colors` key in `app.config.ts` or `vite.config.ts`.

Available color palettes:
- **Standard Tailwind**: red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose
- **Neutral palettes** (for `neutral` key — pick one that matches the aesthetic):
  - `slate` — cool blue-gray, professional
  - `gray` — light blue-gray, balanced (default)
  - `zinc` — slightly cool, modern, techy
  - `neutral` — perfectly balanced
  - `stone` — warm gray, earthy
  - `taupe` — warm brown-gray, sophisticated
  - `mauve` — purple-tinted gray, elegant
  - `mist` — soft blue-gray, airy
  - `olive` — green-tinted gray, natural

### Adding custom brand colors

1. Define all 11 shades in CSS:

```css
/* app/assets/css/main.css */
@theme static {
  --color-brand-50: #fef2f2;
  --color-brand-100: #fee2e2;
  --color-brand-200: #fecaca;
  --color-brand-300: #fca5a5;
  --color-brand-400: #f87171;
  --color-brand-500: #ef4444;
  --color-brand-600: #dc2626;
  --color-brand-700: #b91c1c;
  --color-brand-800: #991b1b;
  --color-brand-900: #7f1d1d;
  --color-brand-950: #450a0a;
}
```

2. Assign it: `@plugin "@nuxt/ui/colors" { primary: brand; }`

### Extending with new semantic color names

To add a color beyond the 7 defaults, such as `tertiary`, give it a palette in the `@nuxt/ui/colors` plugin, like the built-in ones:

```css
/* main.css */
@plugin "@nuxt/ui/colors" {
  tertiary: indigo;
}
```

Every `color` prop then takes it, `<UButton color="tertiary" />`, and it gets utilities like `bg-tertiary` or `text-tertiary-600`. It uses shade `500` in light mode and `400` in dark mode, or the two given after the palette, like `tertiary: indigo 600 400`. The types and the ESLint config find the block in the main stylesheet or one it imports with a relative path, not through an alias or a package. With Vue, the generated `ui.d.ts` has to be in the `include` of the `tsconfig` for the `color` prop to type it.

## Semantic utility classes

Use these everywhere instead of raw palette colors:

### Text
- `text-strong` — headings and important labels
- `text-default` — primary body text
- `text-muted` — secondary text (descriptions, hints)
- `text-faint` — placeholders and disabled text
- `text-contrast` — text on a solid (`bg-neutral`, `bg-accent`)

### Backgrounds
- `bg-default` — page background
- `bg-tint` — the lightest fill (hovered items, code blocks, table heads)
- `bg-backdrop` — the layer behind a Modal, a Slideover and a Drawer
- `bg-soft` — soft fills and raised areas
- `bg-strong` — strong fills (the hover of `bg-soft`)
- `bg-neutral` — the neutral solid (dark on light, light on dark)

### Borders
- `border-default` — standard borders (dividers, separators)
- `border-strong` — stronger borders (field outlines), `bg-border-strong` for tracks
- `border-neutral` — the neutral solid as a border

Inside a component with a `color`, the same words with `accent-` follow that color: `bg-accent-soft`, `text-accent-muted`, `ring-accent-default`. `bg-accent` is the color itself, with `text-accent-contrast` on it.

## Variants

Most components accept a `variant` prop. Choose based on visual weight:

| Variant | Weight | When to use |
|---|---|---|
| `solid` | Highest | Primary actions, main CTAs |
| `outline` | Medium | Secondary actions, form fields |
| `soft` | Medium-low | Tags, badges, subtle buttons |
| `subtle` | Low | Background highlights, less prominent actions |
| `ghost` | Lowest | Inline actions, icon buttons, navigation items |
| `link` | Lowest | Text-only links inside content |

### Rules

- **One solid primary button per view** — everything else should be lower weight
- **Destructive buttons** use `color="error"` but not necessarily `variant="solid"` — use `variant="soft"` or `"outline"` unless it's the primary action on a confirmation dialog
- **Button groups** should use consistent variants — don't mix `solid` and `outline` siblings

## Customizing components

### `ui` prop

Override theme **slots** on a single instance — wins over global config and variants.

```vue
<UButton :ui="{ base: 'font-bold', trailingIcon: 'size-3 rotate-90' }" />
<UCard :ui="{ header: 'bg-tint', body: 'p-8' }" />
```

Rules for `ui` overrides:
- **Prefer `defaultVariants`** over slot class overrides when possible (e.g., changing default button variant/size).
- **Don't duplicate default classes** — check the theme first (`get-component-theme` or the theme file) to see what's already there.
- Border radius defaults come from `--ui-radius`, but you can override with `rounded-*` classes in `ui` or `class` when you need a specific radius on a component.

### `class` prop

Override the **root** (or `base`) slot only — simpler than `ui` for single-slot changes.

```vue
<UButton class="font-bold" />
```

### Finding slot names

Call the MCP `get-component-theme` tool with the component name. It returns every slot with its default classes and `data-slot` attribute, the variants and their values, `defaultVariants`, `compoundVariants`, and the CSS variables the classes read and set, like `--ui-control-px` or `--ui-accent-bg-soft`. Pass `full: true` to also get the classes of each variant value. A slot without `dataSlot` styles a child component or renders no element of its own.

Without the MCP, read the theme file for any component in `node_modules/@nuxt/ui/dist/runtime/theme/<component>.js`, with `prose/` and `content/` sub-directories for those components.

These files show every available slot name, variant combination, and default class. A theme that extends another, like Select with `extendTheme(input, {...})`, only holds its own changes, so read the one it extends too.

### Global config

Override `slots`, `variants`, `compoundVariants`, and `defaultVariants` globally in `app.config.ts` (Nuxt) or the `ui` option of the Vue plugin, `app.use(ui, { ui })` in `main.ts` (Vue):

```ts
// Nuxt — app.config.ts
export default defineAppConfig({
  ui: {
    button: {
      slots: {
        base: 'font-bold'
      },
      compoundVariants: [{
        color: 'neutral',
        variant: 'outline',
        class: {
          base: 'ring-default hover:bg-strong'
        }
      }],
      defaultVariants: {
        color: 'neutral',
        variant: 'outline'
      }
    }
  }
})
```

The variants engine uses `cn` under the hood, so conflicting classes are resolved automatically.

### Replace instead of merge

Classes from the `ui` prop, the `class` prop, and global config are merged onto the component defaults. To replace them instead, set the slot to a function, which receives the default classes as its argument so you can reuse part of them.

In global config it replaces the slot's own classes, so `variants` and `compoundVariants` still apply on top. In the `ui` and `class` props it runs after the variants, so it replaces the resolved classes, variants included.

```vue
<UButton :ui="{ label: () => 'text-base font-bold' }" />
```

```ts
// app.config.ts, applies to every instance
export default defineAppConfig({
  ui: {
    button: {
      slots: {
        label: () => 'text-base font-bold'
      }
    }
  }
})
```

### Theme component

Override theme for a section of the component tree without affecting the rest of the app. Renders no DOM element — uses `provide`/`inject`:

```vue
<UTheme :ui="{ button: { base: 'rounded-full' } }">
  <UButton label="Rounded" />
  <UButton label="Also rounded" />
</UTheme>
```

### Global `defaultVariants`

Override default `size` and `color` for **all** components at once. Only components whose default is `primary` or `md` change:

```ts
// app.config.ts
export default defineAppConfig({
  ui: {
    defaultVariants: {
      size: 'lg',
      color: 'neutral'
    }
  }
})
```

For part of the app only, use the `'*'` key of `<UTheme :props>`: `<UTheme :props="{ '*': { size: 'sm' } }">`.

### `tailwindPrefix`

When using Tailwind CSS with a prefix, configure the same prefix in Nuxt UI so component classes match:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  ui: {
    tailwindPrefix: 'tw'
  }
})
```

```css
/* app/assets/css/main.css */
@import "tailwindcss" prefix(tw);
@import "@nuxt/ui";
```

### Tree-shaking with `componentDetection`

Nuxt UI only generates the CSS of the components your app uses, detected by scanning your source and Markdown content. It's on by default. For components resolved from a dynamic name (e.g., `<component :is="...">`), list them so they're included:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  ui: {
    componentDetection: ['Modal', 'DropdownMenu', 'Popover']
  }
})
```

Set `componentDetection: false` to generate the CSS of every component. In development, a component detection missed logs a browser console warning with the name to add.

## CSS `@theme` customization

Customize Tailwind design tokens in `main.css`:

### Fonts

```css
@theme {
  --font-sans: 'Public Sans', system-ui, sans-serif;
  --font-heading: 'Outfit', var(--font-sans);
  --font-mono: 'JetBrains Mono', monospace;
}

:root {
  --ui-font-weight-body: 450;
  --ui-font-weight-heading: 500;
}
```

`--font-heading` is Nuxt UI's: it sets the font of `h1` to `h6` and of the component titles (`font-heading` utility), and headings keep the body font while it's unset. `--ui-font-weight-heading` replaces the weight of the component titles and Prose headings (plain `h1` to `h6` only take the font), `--ui-font-weight-body` the body weight; both are unset by default. In Nuxt, fonts defined in `@theme` are automatically loaded by `@nuxt/fonts`.

### Breakpoints

```css
@theme {
  --breakpoint-3xl: 1920px;
}
```

## CSS variables

Nuxt UI exposes CSS variables you can override in `main.css`:

```css
:root {
  --ui-radius: 0.25rem;
  --ui-container-width: 80rem;
  --ui-header-height: 4rem;
}
```

### Color shade overrides

Each semantic color defaults to shade 500 in light mode and 400 in dark mode, `neutral` to 900 and 50. Override per-mode:

```css
:root {
  --ui-primary: var(--ui-color-primary-700);
}
.dark {
  --ui-primary: var(--ui-color-primary-200);
}
```

You can use `var(--ui-color-<name>-<shade>)` to reference shades from the active palette (e.g., `var(--ui-color-neutral-800)` maps to whichever neutral palette is configured).

### Monochrome primary

Give `primary` a gray palette with the ends of its scale. It then renders like `color="neutral"` in every variant, the soft, outline, subtle and link ones on the surface colors:

```css
@plugin "@nuxt/ui/colors" {
  primary: neutral 900 50;
}
```
