# Conventions

Coding patterns specific to Nuxt UI.

## Auto-registered modules

Nuxt UI automatically registers `@nuxt/icon`, `@nuxt/fonts`, and `@nuxtjs/color-mode`. Do **not** add them to your `modules` array. Configure them via root-level keys in `nuxt.config.ts`:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  icon: { /* @nuxt/icon options */ },
  fonts: { /* @nuxt/fonts options */ },
  colorMode: { /* @nuxtjs/color-mode options */ }
})
```

Disable any of them: `ui: { fonts: false }`, `ui: { colorMode: false }`.

## Content module integration

When using `@nuxt/content`, it **must** come after `@nuxt/ui` in the `modules` array — otherwise prose components won't be available:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/content']
})
```

Add `@source` in your CSS so Tailwind generates classes used in markdown/MDC:

```css
/* app/assets/css/main.css */
@import "tailwindcss";
@import "@nuxt/ui";

@source "../../../content/**/*";
```

Use `mapContentNavigation` to transform content navigation for components like `UBreadcrumb`:

```ts
import { mapContentNavigation } from '@nuxt/ui/utils/content'
import { findPageBreadcrumb } from '@nuxt/content/utils'

const breadcrumb = computed(() =>
  mapContentNavigation(findPageBreadcrumb(navigation.value, page.value?.path))
)
```

## IDE setup

Recommended `.vscode/settings.json` for Tailwind IntelliSense autocomplete with Nuxt UI:

```json
{
  "files.associations": { "*.css": "tailwindcss" },
  "editor.quickSuggestions": { "strings": "on" },
  "tailwindCSS.classAttributes": ["class", "ui"],
  "tailwindCSS.classFunctions": ["defineAppConfig"]
}
```

## No app wrapper

There is no `UApp`. Tooltips and programmatic overlays need no provider. Add `UToaster` once if you use `useToast`, and set the language with `provideLocale`:

```vue
<script setup lang="ts">
import { fr } from '@nuxt/ui/locale'

provideLocale(fr)
</script>

<template>
  <NuxtPage /> <!-- or <RouterView /> for Vue -->

  <UToaster />
</template>
```

Popups (Menu, Select, Popover, Tooltip, Dialog, Drawer) render in place, in the browser's top layer. There is no portal and no `z-index` to manage.

## Icons

Nuxt UI registers `@nuxt/icon` automatically. Format: `i-{collection}-{name}`. Prefer `lucide` collection.

```vue
<UIcon name="i-lucide-sun" class="size-5" />
<UButton icon="i-lucide-plus" label="Add" />
<UAlert icon="i-lucide-info" title="Heads up" />
```

Install collections locally for reliable SSR and best performance:

```bash
pnpm i @iconify-json/lucide
pnpm i @iconify-json/simple-icons
```

Custom local collections (Nuxt only):

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  icon: {
    customCollections: [{
      prefix: 'custom',
      dir: './app/assets/icons'
    }]
  }
})
```

### Default icon overrides

Components like `Dialog`, `Select`, `Accordion`, etc. use default icons from `appConfig.ui.icons`. Override them globally:

```ts
// app.config.ts
export default defineAppConfig({
  ui: {
    icons: {
      loading: 'i-lucide-refresh-cw',
      close: 'i-lucide-x',
      check: 'i-lucide-check',
      chevronDown: 'i-lucide-chevron-down',
      chevronRight: 'i-lucide-chevron-right',
      arrowLeft: 'i-lucide-arrow-left',
      arrowRight: 'i-lucide-arrow-right'
    }
  }
})
```

## Slot patterns

Most components follow consistent slot naming:

| Slot | Used by | Purpose |
|---|---|---|
| `#header` | Card, Dialog, Drawer, DashboardPanel | Top section |
| `#body` | Dialog, Drawer, DashboardPanel | Scrollable content area |
| `#footer` | Card, Dialog, Drawer, DashboardPanel | Bottom section |
| `#start` | Page, DashboardNavbar, Header | Content at the start |
| `#end` | Page, DashboardNavbar, Header | Content at the end |
| `#leading` | Input, Button, Alert | Before main content (icon area) |
| `#trailing` | Input, Button | After main content (icon area) |
| `#content` | Dialog, Drawer, Popover, Tooltip | Full content override |
| `#default` | Most components | Main content area, or the trigger of an overlay |

## Items arrays

Many components accept an `items` prop: Select, Combobox, Autocomplete, Listbox, Command, Menu, NavigationMenu, NavigationAccordion and the editor menus. The list is always flat. Groups and separators are entries of their own:

```ts
const items = [
  { type: 'group', label: 'Actions', items: [
    { label: 'Edit', icon: 'i-lucide-pencil' },
    { label: 'Duplicate', icon: 'i-lucide-copy' }
  ] },
  { type: 'separator' },
  { label: 'Delete', icon: 'i-lucide-trash', color: 'error' }
]
```

- Items use `value`, `label` and `description`. There is no `value-key` or `label-key`: map other data first, `users.map(user => ({ value: user.id, label: user.name }))`.
- A submenu is `{ label, type: 'submenu', items }` in `UMenu`. In `UNavigationMenu` and `UNavigationAccordion`, a link has `children`.
- A keyboard shortcut is a string: `shortcut: 'mod+s'`, where `mod` is Command on Apple platforms and Control elsewhere. `UMenu` and `UCommand` run it themselves.
- An empty value is `null`, not `undefined`.

## Composables

### useToast

```ts
const toast = useToast()

toast.add({
  title: 'Success',
  description: 'Item saved',
  color: 'success',
  icon: 'i-lucide-check-circle',
  duration: 5000,
  actions: [{ label: 'Undo', onClick: () => {} }]
})

toast.remove('toast-id')
toast.clear()
```

### useOverlay

Programmatic dialogs and drawers — no template `v-model` needed. See [overlays recipe](../recipes/overlays.md) for full patterns.

```ts
const overlay = useOverlay()
const dialog = overlay.create(MyDialog)
const instance = dialog.open({ title: 'Confirm?' })
if (await instance) { /* confirmed */ }
```

### defineShortcuts

```ts
defineShortcuts({
  'mod+k': () => openSearch(),
  'escape': () => close(),
  'g then d': () => navigateTo('/dashboard'),
  'mod+enter': {
    handler: () => submit(),
    when: () => isFormValid.value
  }
})
```

Keys: `mod` (Cmd on Apple, Ctrl elsewhere), `ctrl`, `meta`, `alt`, `shift`, joined with `+`. A space separates several keys for one action, `then` joins the steps of a sequence. Plain keys wait while a text field has focus (`allowInInput: true` to run there), and page shortcuts pause while a modal is open.

### Shortcuts on items

`UMenu` and `UCommand` register the `shortcut` of their items themselves, even while the menu is closed. Use `defineShortcuts` for the rest.

### Internationalization (i18n)

Nuxt UI supports 50+ locales. `provideLocale` sets the locale of every component and writes its `lang` and `dir` on `<html>`.

#### Static locale

```vue
<script setup lang="ts">
import { fr } from '@nuxt/ui/locale'

provideLocale(fr)
</script>
```

#### Extend a built-in locale

`extendLocale` is auto-imported. Override specific messages or the `code` (affects date/time formatting in Calendar, DateInput, TimeInput):

```ts
import { en } from '@nuxt/ui/locale'

const locale = extendLocale(en, {
  code: 'en-AU',
  messages: {
    command: { placeholder: 'Search a component...' }
  }
})
```

#### Custom locale from scratch

```ts
import type { Messages } from '@nuxt/ui'

const locale = defineLocale<Messages>({
  name: 'My locale',
  code: 'en',
  dir: 'ltr',
  messages: {
    // all component message keys
  }
})
```

#### Dynamic locale with @nuxtjs/i18n

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxtjs/i18n'],
  i18n: {
    locales: [
      { code: 'en', language: 'en', name: 'English' },
      { code: 'fr', language: 'fr', name: 'Français' },
      { code: 'ar', language: 'ar', dir: 'rtl', name: 'العربية' }
    ]
  }
})
```

```vue
<script setup lang="ts">
const head = useLocaleHead()

useHead(() => ({
  htmlAttrs: head.value.htmlAttrs
}))
</script>

<template>
  <NuxtPage />
</template>
```

With `@nuxtjs/i18n` installed, the components follow the current i18n locale and only bundles the Nuxt UI locales matching `i18n.locales`. Don't use `import * as locales from '@nuxt/ui/locale'`: it bundles every locale. Use `useLocaleHead` to propagate `lang` and `dir` to the `<html>` element.

## Color mode

Nuxt UI registers `@nuxtjs/color-mode` automatically. Built-in components for switching:
- `UColorModeButton` — single button toggle (light/dark)
- `UColorModeSwitch` — toggle switch
- `UColorModeSelect` — dropdown with system/light/dark options
- `UColorModeTabs` — tabs with system/light/dark options
- `UColorModeAvatar` — displays different avatar per mode
- `UColorModeImage` — displays different image per mode

For custom color mode UI, use `useColorMode` with `ClientOnly` to avoid hydration mismatch:

```vue
<script setup lang="ts">
const colorMode = useColorMode()

const isDark = computed({
  get: () => colorMode.value === 'dark',
  set: (v) => { colorMode.preference = v ? 'dark' : 'light' }
})
</script>

<template>
  <ClientOnly>
    <USwitch v-model="isDark" />
    <template #fallback>
      <div class="size-8" />
    </template>
  </ClientOnly>
</template>
```

## Official templates

Bootstrap a project from a template instead of starting from scratch:

```bash
npm create nuxt@latest -- -t ui            # Starter
npm create nuxt@latest -- -t ui/dashboard  # Dashboard
npm create nuxt@latest -- -t ui/docs       # Docs (Nuxt Content)
npm create nuxt@latest -- -t ui/landing    # Landing page
npm create nuxt@latest -- -t ui/saas       # SaaS (landing + pricing + docs + blog)
npm create nuxt@latest -- -t ui/chat       # AI chat (Vercel AI SDK)
npm create nuxt@latest -- -t ui/editor     # Rich text editor
npm create nuxt@latest -- -t ui/portfolio  # Portfolio
npm create nuxt@latest -- -t ui/changelog  # Changelog
npm create nuxt@latest -- -t ui/calendar   # Calendar
npm create nuxt@latest -- -t ui/shop       # Shop (Shopify storefront)
```

## Responsive patterns

- Dashboard sidebar hides on mobile and opens in a drawer, or a dialog with `mode="dialog"` on `UDashboardSidebar`
- `UHeader` body slot is the mobile menu content (shown when hamburger is tapped)
- Most components handle responsiveness automatically — avoid manual breakpoint classes unless needed
- Use `UPageAside` for sidebars that should hide below `lg` breakpoint
