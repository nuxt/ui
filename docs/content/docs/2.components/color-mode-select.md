---
title: ColorModeSelect
description: 'A Select to switch between system, dark and light mode.'
category: color-mode
links:
  - label: Select
    to: /docs/components/select
    icon: i-simple-icons-nuxtdotjs
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/color-mode/ColorModeSelect.vue
---

## Usage

The ColorModeSelect component extends the [Select](/docs/components/select) component, so you can pass any property such as `color`, `variant`, `size`, etc.

Screen readers name the select `Color mode`, from the `colorMode.label` locale key. Inside a [Field](/docs/components/field), its label names it. Pass an `aria-label` to name it yourself.

:component-code{prefix="color-mode"}

## Examples

### With custom icons

::framework-only
#nuxt
::div

Use the `app.config.ts` to customize the icon with the `ui.icons` property:

```ts [app/app.config.ts]
export default defineAppConfig({
  ui: {
    icons: {
      system: 'i-lucide-laptop',
      light: 'i-lucide-sun-medium',
      dark: 'i-lucide-moon-star'
    }
  }
})
```

::

#vue
::div
Use the `icons` option in your `vite.config.ts` to customize the icon:

```ts [vite.config.ts]
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'

export default defineConfig({
  plugins: [
    vue(),
    ui({
      icons: {
        system: 'i-lucide-laptop',
        light: 'i-lucide-sun-medium',
        dark: 'i-lucide-moon-star'
      }
    })
  ]
})
```

::

::

## API

### Props

:component-props

## Changelog

:component-changelog{prefix="color-mode"}
