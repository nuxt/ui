---
title: PageSurround
description: 'A pair of prev and next links to navigate between pages.'
category: content
framework: nuxt
links:
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/content/PageSurround.vue
---

::warning{to="/docs/getting-started/integrations/content"}
This component is only available when the `@nuxt/content` module is installed.
::

## Usage

Use the `surround` prop with the `surround`{lang="ts-type"} value you get when fetching a page surround.

::component-example
---
name: 'page-surround-example'
props:
  class: 'w-full'
---
::

### Prev / Next

Use the `prev-icon` and `next-icon` props to customize the buttons [Icon](/docs/components/icon). They flip in right-to-left text, the `icon` of a link doesn't.

::component-code{prefix="content"}
---
prettier: true
collapse: true
ignore:
  - surround
external:
  - surround
externalTypes:
  - PageSurroundLink[]
props:
  prevIcon: 'i-lucide-chevron-left'
  nextIcon: 'i-lucide-chevron-right'
  surround:
  - title: NavigationAccordion
    path: /docs/components/navigation-accordion
    stem: docs/2.components/navigation-accordion
    description: A tree of links whose sections open below them, like a docs sidebar.
  - title: PageToc
    path: /docs/components/page-toc
    stem: docs/2.components/page-toc
    description: A sticky Table of Contents with customizable slots.
---
::

## Examples

### Within a page

Use the PageSurround component in a page to display the prev and next links:

```vue [pages/\[...slug\\].vue]{21}
<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData(route.path, () => queryCollection('docs').path(route.path).first())
if (!page.value) {
  throw createError({ status: 404, statusText: 'Page not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${route.path}-surround`, () => queryCollectionItemSurroundings('docs', route.path, { fields: ['description'] }))
</script>

<template>
  <UPage v-if="page">
    <UPageHeader :title="page.title" />

    <UPageBody>
      <ContentRenderer v-if="page.body" :value="page" />

      <USeparator v-if="surround?.filter(Boolean).length" />

      <UPageSurround :surround="(surround as any)" />
    </UPageBody>

    <template v-if="page?.body?.toc?.links?.length" #end>
      <UPageToc :links="page.body.toc.links" />
    </template>
  </UPage>
</template>
```

## API

### Props

:component-props

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog{prefix="content"}
