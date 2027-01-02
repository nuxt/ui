---
title: LocaleSelect
description: 'A Select to switch between locales.'
category: i18n
links:
  - label: SelectMenu
    to: /docs/components/select-menu
    icon: i-simple-icons-nuxtdotjs
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v4/src/runtime/components/locale/LocaleSelect.vue
---

## Usage

The LocaleSelect component extends the [SelectMenu](/docs/components/select-menu) component, so you can pass any property such as `color`, `variant`, `size`, etc.

::framework-only
#nuxt
::note{to="/docs/getting-started/integrations/i18n/nuxt"}
This component is meant to be used with the **i18n** system. Learn more about it in the guide.
::

#vue
::note{to="/docs/getting-started/integrations/i18n/vue"}
This component is meant to be used with the **i18n** system. Learn more about it in the guide.
::

::

::warning
The flags are displayed using Unicode characters. This may result in a different display, e.g. Microsoft Edge under Windows displays the ISO 3166-1 alpha-2 code instead, as no flag icons are shipped with the OS fonts.
::

### Locales

Use the `locales` prop with an array of locales from `@nuxt/ui/locale`.

::component-example
---
name: 'locale-select-example'
---
::

You can pass only the locales you need in your application:

```vue
<script setup lang="ts">
import { en, es, fr } from '@nuxt/ui/locale'

const locale = ref('en')
</script>

<template>
  <ULocaleSelect v-model="locale" :locales="[en, es, fr]" />
</template>
```

### Dynamic locale

::framework-only
#nuxt
::div
You can use it with Nuxt i18n by passing the `locales` of your `i18n` config :badge{label="Soon" class="align-text-top"}

```vue
<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()
</script>

<template>
  <ULocaleSelect
    :model-value="locale"
    :locales="locales"
    @update:model-value="setLocale($event)"
  />
</template>
```

::

#vue
::div
You can use it with Vue i18n:

```vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { de, en } from '@nuxt/ui/locale'

const { locale, setLocale } = useI18n()
</script>

<template>
  <ULocaleSelect
    :model-value="locale"
    :locales="[de, en]"
    @update:model-value="setLocale($event)"
  />
</template>
```

::

::

## API

### Props

:component-props

## Changelog

:component-changelog{prefix="locale"}
