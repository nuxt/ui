---
title: LocaleSelect
description: 'A Select to switch between locales.'
category: i18n
links:
  - label: Select
    to: /docs/components/select
    icon: i-simple-icons-nuxtdotjs
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/locale/LocaleSelect.vue
---

## Usage

The LocaleSelect component extends the [Select](/docs/components/select) component, so you can pass any property, like `color`, `variant` or `size`.

Screen readers name the select `Language`, from the `localeSelect.label` locale key. Inside a [Field](/docs/components/field), its label names it. Pass an `aria-label` to name it yourself.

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
The flags are displayed using Unicode characters. This may result in a different display, for example Microsoft Edge under Windows displays the ISO 3166-1 alpha-2 code instead, as no flag icons are shipped with the OS fonts.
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
You can use it with Nuxt i18n:

```vue
<script setup lang="ts">
import { de, en, fr } from '@nuxt/ui/locale'

const { locale, setLocale } = useI18n()
</script>

<template>
  <ULocaleSelect
    :model-value="locale"
    :locales="[de, en, fr]"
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

const { locale } = useI18n()
</script>

<template>
  <ULocaleSelect v-model="locale" :locales="[de, en]" />
</template>
```

::

::

## API

### Props

:component-props

## Changelog

:component-changelog{prefix="locale"}
