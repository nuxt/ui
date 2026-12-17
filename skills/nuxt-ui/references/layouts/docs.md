# Docs Layout

Build documentation sites with sidebar navigation, table of contents, and surround links.

## When to use

- Technical documentation sites
- Knowledge bases, help centers
- Any content-heavy site with hierarchical navigation

> Requires `@nuxt/content` — see [conventions](../guidelines/conventions.md#content-module-integration) for setup (module order + `@source`).

## Component tree

```
UApp
├── UHeader
├── UMain
│   └── NuxtLayout (docs)
│       └── UPage
│           ├── #start → UPageAside → UContentNavigation
│           └── NuxtPage
│               ├── UPageHeader
│               ├── UPageBody → ContentRenderer + UContentSurround
│               └── #end → UContentToc
├── UFooter
└── AppSearch → UModal + UCommandPalette
```

## App shell

```vue [app.vue]
<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()
const searchOpen = useState('search', () => false)

const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('docs'))

provide('navigation', navigation)

const items = computed<NavigationMenuItem[]>(() => [{
  label: 'Docs',
  to: '/docs/getting-started',
  active: route.path.startsWith('/docs')
}])
</script>

<template>
  <UApp>
    <UHeader>
      <template #title>
        <Logo class="h-6 w-auto" />
      </template>

      <UNavigationMenu :items="items" />

      <template #end>
        <UButton icon="i-lucide-search" color="neutral" variant="ghost" aria-label="Search" @click="searchOpen = true" />
        <UColorModeButton />
      </template>
    </UHeader>

    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>

    <UFooter />

    <ClientOnly>
      <LazyAppSearch />
    </ClientOnly>
  </UApp>
</template>
```

## Search

A CommandPalette in a Modal, fed by the full-text search of `@nuxt/content`:

```vue [components/AppSearch.vue]
<script setup lang="ts">
import type { CommandPaletteGroup } from '@nuxt/ui'
import { computedAsync, refDebounced } from '@vueuse/core'

const open = useState('search', () => false)
const searchTerm = ref('')
const term = refDebounced(searchTerm, 100)

const { search, status, init } = useSearchCollection('docs', { immediate: false })

watch(open, value => value && status.value === 'idle' && init(), { immediate: true })

// Reads `status`, so a query typed while the index loads runs again once it's ready
const results = computedAsync(async () => {
  if (!term.value || status.value !== 'ready') return []
  return search(term.value, { limit: 12, snippet: { columns: ['content'], around: 20 } })
}, [])

const groups = computed<CommandPaletteGroup[]>(() => [{
  id: 'results',
  slot: 'result' as const,
  ignoreFilter: true,
  items: results.value.map(result => ({
    label: result.title,
    prefix: result.titles.length ? `${result.titles.join(' > ')} >` : undefined,
    description: result.snippets?.content || result.content,
    icon: result.level > 1 ? 'i-lucide-hash' : 'i-lucide-file-text',
    to: result.id
  }))
}])

defineShortcuts({
  meta_k: {
    usingInput: true,
    handler: () => open.value = !open.value
  }
})
</script>

<template>
  <UModal v-model:open="open" title="Search" :ui="{ content: 'sm:max-w-3xl h-full sm:h-112' }">
    <template #content>
      <UCommandPalette v-model:search-term="searchTerm" :groups="groups" :loading="status === 'loading'" close @update:model-value="open = false" @update:open="open = $event">
        <!-- Snippets wrap matches in `<mark>` around unescaped text: render them as text, never with `v-html` -->
        <template #result-description="{ item }">
          <template v-for="(part, index) in item.description?.split(/<\/?mark>/)" :key="index">
            <mark v-if="index % 2">{{ part }}</mark>
            <template v-else>{{ part }}</template>
          </template>
        </template>
      </UCommandPalette>
    </template>
  </UModal>
</template>
```

## Layout

```vue [layouts/docs.vue]
<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/ui'

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
</script>

<template>
  <UPage>
    <template #start>
      <UPageAside>
        <UContentNavigation :navigation="navigation" />
      </UPageAside>
    </template>

    <slot />
  </UPage>
</template>
```

## Page

```vue [pages/docs/[...slug].vue]
<script setup lang="ts">
const route = useRoute()

definePageMeta({ layout: 'docs' })

const { data: page } = await useAsyncData(route.path, () => {
  return queryCollection('docs').path(route.path).first()
})

const { data: surround } = await useAsyncData(`${route.path}-surround`, () => {
  return queryCollectionItemSurroundings('docs', route.path)
})
</script>

<template>
  <UPage>
    <UPageHeader :title="page.title" :description="page.description" />

    <UPageBody>
      <ContentRenderer :value="page" />

      <USeparator />

      <UContentSurround :surround="surround" />
    </UPageBody>

    <template #end>
      <UContentToc :links="page.body.toc.links" />
    </template>
  </UPage>
</template>
```

### How nesting works

The outer `UPage` in the layout handles the **left sidebar**. The inner `UPage` in the page handles the **right sidebar**. They nest correctly — this is intentional.

### Common mistakes

- Not providing navigation via `provide`/`inject` — the layout needs it from the app shell.
- Rendering search snippets with `v-html`: the indexed text isn't escaped, only the `<mark>` tags are trusted.

## Key components

- `UPage` — multi-column grid with `#start`, `#default`, `#end` slots
- `UPageAside` — sticky sidebar wrapper (visible from `lg` breakpoint)
- `UContentNavigation` — sidebar navigation tree from Nuxt Content
- `UContentToc` — table of contents from page headings
- `UContentSurround` — prev/next links
- `UModal` + `UCommandPalette` — search
- `UPageAnchors` — simpler alternative to full TOC
