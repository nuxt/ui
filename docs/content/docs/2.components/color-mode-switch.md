---
title: ColorModeSwitch
description: 'A Switch to toggle between light and dark mode.'
category: color-mode
links:
  - label: Switch
    to: /docs/components/switch
    icon: i-simple-icons-nuxtdotjs
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/color-mode/ColorModeSwitch.vue
---

## Usage

The ColorModeSwitch component extends the [Switch](/docs/components/switch) component, so you can pass any property such as `color`, `size`, etc.

Screen readers name the switch `Dark`, from the `colorMode.dark` locale key, and its checked state says whether dark mode is on. Inside a [Field](/docs/components/field), its label names it. Pass an `aria-label` to name it yourself.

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
