# Build with tokens

Use a component when it owns behavior or accessibility: forms, menus, overlays, tabs, tables. For the markup around them, like sections, card grids, pricing cards or a login layout, write plain elements with the same utilities the component themes use. Your markup then follows dark mode, named themes (`data-theme`) and the app's CSS variables with no extra class.

Never write a palette class (`bg-gray-100`, `text-white`, `border-zinc-200`), a hex value or an opacity modifier on a token (`bg-soft/50`). You shouldn't need `dark:` for a color either: every token already has its dark value.

## Which utility goes where

| Element | Classes |
| --- | --- |
| Page | Nothing, `body` already has `bg-default text-default` |
| Card | `bg-default ring ring-default rounded-lg` |
| Muted card or alternate band | `bg-tint` |
| Raised or highlighted area | `bg-soft`, `bg-strong` on hover |
| Inverted block | `bg-neutral text-contrast` |
| Separator | `border-default`, `divide-default`, `bg-border` for a line drawn as a fill |
| Outline of something control like | `ring ring-strong`, `bg-border-strong` for a track |
| Title | `text-strong font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold))` |
| Body text | `text-default` |
| Description, secondary text | `text-muted` |
| Meta, placeholder, icon next to text | `text-faint` |
| Colored icon or link text | `text-primary` |
| Focus | `outline-focus focus-visible:outline-(length:--ui-focus-width)` |
| Disabled | `opacity-(--ui-disabled-opacity)` |

The title classes are the ones every component title uses, so `--font-heading` and `--ui-font-weight-heading` reach yours too. When they repeat across a page, put them in a small heading component of your own.

### Color

To color part of your markup, set the accent on a wrapper with `[--ui-accent:var(--ui-<color>)]`, then use the `accent` utilities inside it. They mirror the neutral ones and pick up the color's role variables:

| Neutral | Accent |
| --- | --- |
| `bg-neutral` + `text-contrast` | `bg-accent` + `text-accent-contrast` |
| `bg-tint`, `bg-soft`, `bg-strong` | `bg-accent-tint`, `bg-accent-soft`, `bg-accent-strong` |
| `text-strong`, `text-default`, `text-muted`, `text-faint` | `text-accent`, `text-accent-default`, `text-accent-muted`, `text-accent-faint` |
| `ring-default`, `ring-strong` | `ring-accent-default`, `ring-accent-strong` |
| `outline-focus` | `outline-accent-focus` |

A Nuxt UI component inside takes its own `color` and `variant` props, not color classes.

### Shape and spacing

- **Radius**: `rounded-md` for anything control sized, `rounded-lg` for cards and panels, `rounded-sm` for small badges. They all follow `--ui-radius`.
- **Padding of a card**: `p-(--ui-gutter)`, like Card, Modal and Slideover.
- **Page width and side padding**: `UContainer`, it reads `--ui-container-width` and `--ui-gutter`.
- **Under the header**: `top-(--ui-header-height)` for a sticky aside, `min-h-[calc(100svh-var(--ui-header-height))]` for a full height page.
- **Sections**: pick one rhythm and repeat it on every page. The page components use `py-16 sm:py-24 lg:py-32`, a `text-3xl sm:text-4xl lg:text-5xl tracking-tight` title and a `text-base sm:text-lg text-muted` description. A hero title goes one step up, `text-4xl sm:text-5xl lg:text-7xl tracking-tight`.
- **Anchors**: `scroll-mt-(--ui-header-height)` on a section a link jumps to, so the sticky header doesn't cover it.
- **Long text**: render it through the prose components. Their spacing, line height and heading scale come from `--ui-prose-flow`, `--ui-prose-leading` and `--ui-prose-scale-ratio`, so set those on a wrapper instead of margins on each element. In a Vue app they need `ui({ prose: true })` in `vite.config.ts`.

## Recipes

### Card grid

A grid of linked cards, for posts or features. The link covers the card and the focus ring goes around the whole card.

```vue
<template>
  <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
    <article
      v-for="post in posts"
      :key="post.to"
      class="relative flex flex-col gap-2 rounded-lg p-(--ui-gutter) bg-default ring ring-default hover:bg-tint transition-colors outline-focus has-focus-visible:outline-(length:--ui-focus-width)"
    >
      <time :datetime="post.date" class="text-sm text-faint">{{ post.formattedDate }}</time>
      <h3 class="text-lg text-strong font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold))">
        <ULink :to="post.to" raw class="focus-visible:outline-none after:absolute after:inset-0">
          {{ post.title }}
        </ULink>
      </h3>
      <p class="text-muted">{{ post.description }}</p>
    </article>
  </div>
</template>
```

### Highlighted pricing plan

The accent scope colors the ring and the icons. The Badge and Button keep their own `color`, so to switch the plan to another color, change the wrapper class and give them the same `color`.

```vue
<template>
  <div class="[--ui-accent:var(--ui-primary)] relative flex flex-col gap-6 rounded-lg p-(--ui-gutter) bg-default ring-2 ring-accent">
    <UBadge label="Popular" class="absolute -top-3 inset-s-(--ui-gutter)" />

    <div>
      <h3 class="text-xl text-strong font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold))">Pro</h3>
      <p class="mt-1 text-muted">For growing teams.</p>
    </div>

    <p class="text-4xl font-semibold text-strong">
      $29 <span class="text-sm font-medium text-muted">/ month</span>
    </p>

    <ul class="flex flex-col gap-3 text-sm text-default">
      <li v-for="feature in features" :key="feature" class="flex items-center gap-2">
        <UIcon name="i-lucide-check" class="size-4 shrink-0 text-accent" />
        {{ feature }}
      </li>
    </ul>

    <UButton label="Get started" block />
  </div>
</template>
```

### Colored band

A call to action on the primary color. `text-accent-contrast` is the text every solid uses, so it follows `--ui-primary-text-contrast` when the app sets it.

```vue
<template>
  <section class="[--ui-accent:var(--ui-primary)] rounded-lg bg-accent text-accent-contrast p-(--ui-gutter) sm:p-12 text-center">
    <h2 class="text-3xl tracking-tight font-heading font-(--ui-font-weight-heading,--theme(--font-weight-bold))">
      Start building today
    </h2>
    <p class="mt-3 text-lg">Free for personal projects.</p>
    <UButton label="Create an account" color="neutral" size="lg" class="mt-8" />
  </section>
</template>
```

A neutral `solid` Button reads on any solid color, in both modes. For a `ghost` or `outline` Button on the band, point the neutral roles at the band's text on a wrapper, then give the buttons `color="neutral"`:

```css
/* main.css */
[data-on-color] {
  --ui-neutral-text-default: currentColor;
  --ui-neutral-text-muted: color-mix(in oklab, currentColor 75%, transparent);
  --ui-neutral-bg-soft: color-mix(in oklab, currentColor 10%, transparent);
  --ui-neutral-bg-strong: color-mix(in oklab, currentColor 15%, transparent);
  --ui-neutral-border-strong: color-mix(in oklab, currentColor 30%, transparent);
  --ui-neutral-outline-focus: color-mix(in oklab, currentColor 25%, transparent);
}

/* A neutral `outline` Button fills with the page color, clear it to show the band */
[data-on-color] [class*="--ui-accent:var(--ui-neutral)"] {
  --ui-layer-bg-default: transparent;
}
```

If white text is too light on a color, set `--ui-<color>-text-contrast` once in your CSS rather than a class on the band.
