# Dashboard Layout

Build admin interfaces with a collapsible sidebar next to scrolling pages.

## When to use

- Admin panels, back-office UIs
- Email clients, project management tools
- Any app with a persistent sidebar and content panels
- Combine with chat or editor layouts for specialized dashboards

## Component tree

```
UApp
└── NuxtLayout (dashboard)
    └── div.flex.h-svh.overflow-hidden
        ├── USidebar (v-model:open, collapsible="icon")
        │   ├── #header (logo, team menu) receives { state, open, close }
        │   ├── #default (search button, navigation) receives { state, open, close }
        │   └── #footer (user menu)
        ├── NuxtPage
        │   └── div.flex.flex-col.flex-1.min-w-0
        │       ├── navbar (title, sidebar toggle, actions)
        │       ├── toolbar (optional, filters)
        │       └── body (overflow-y-auto)
        └── UModal + UCommandPalette (search)
```

## Shared state

The sidebar and the toggle in each navbar read the same state. On desktop `open` means expanded, below the sidebar's `breakpoint` (`lg`) it means the mobile menu is open.

```ts [composables/useDashboard.ts]
import { createSharedComposable } from '@vueuse/core'

const isDesktop = () => window.matchMedia('(min-width: 64rem)').matches

export const useDashboard = createSharedComposable(() => {
  const route = useRoute()
  const isSearchOpen = ref(false)

  // Keep the desktop state between visits, never the mobile menu
  const collapsed = useCookie<boolean>('sidebar-collapsed', { default: () => false })
  const isSidebarOpen = ref(!collapsed.value)

  watch(isSidebarOpen, (open) => {
    if (isDesktop()) {
      collapsed.value = !open
    }
  })

  function closeSidebarOnMobile() {
    if (!isDesktop()) {
      isSidebarOpen.value = false
    }
  }

  watch(() => route.fullPath, closeSidebarOnMobile)

  defineShortcuts({
    meta_k: {
      usingInput: true,
      handler: () => isSearchOpen.value = !isSearchOpen.value
    }
  })

  return { isSidebarOpen, isSearchOpen, closeSidebarOnMobile }
})
```

## Layout

```vue [layouts/dashboard.vue]
<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { isSidebarOpen, isSearchOpen, closeSidebarOnMobile } = useDashboard()

const items = [{
  label: 'Home',
  icon: 'i-lucide-house',
  to: '/dashboard',
  onSelect: closeSidebarOnMobile
}, {
  label: 'Inbox',
  icon: 'i-lucide-inbox',
  to: '/dashboard/inbox',
  onSelect: closeSidebarOnMobile
}, {
  label: 'Users',
  icon: 'i-lucide-users',
  to: '/dashboard/users',
  onSelect: closeSidebarOnMobile
}] satisfies NavigationMenuItem[]

const groups = [{ id: 'links', label: 'Go to', items }]
</script>

<template>
  <div class="flex h-svh overflow-hidden">
    <USidebar v-model:open="isSidebarOpen" collapsible="icon">
      <template #default="{ state }">
        <UButton
          icon="i-lucide-search"
          :label="state === 'collapsed' ? undefined : 'Search...'"
          color="neutral"
          variant="outline"
          :square="state === 'collapsed'"
          aria-label="Search"
          @click="isSearchOpen = true"
        />

        <UNavigationMenu
          :collapsed="state === 'collapsed'"
          :items="items"
          orientation="vertical"
          tooltip
        />
      </template>

      <template #footer="{ state }">
        <UButton
          icon="i-lucide-log-out"
          :label="state === 'collapsed' ? undefined : 'Sign out'"
          color="neutral"
          variant="ghost"
          block
        />
      </template>
    </USidebar>

    <slot />

    <UModal v-model:open="isSearchOpen" title="Search">
      <template #content>
        <UCommandPalette
          :groups="groups"
          close
          @update:model-value="isSearchOpen = false"
          @update:open="isSearchOpen = $event"
        />
      </template>
    </UModal>
  </div>
</template>
```

## Navbar

Write the navbar once as an app component. Its button toggles the sidebar: collapse on desktop, the menu on mobile.

```vue [components/AppNavbar.vue]
<script setup lang="ts">
defineProps<{ title?: string }>()

const { isSidebarOpen } = useDashboard()
</script>

<template>
  <div class="h-(--ui-header-height) shrink-0 flex items-center justify-between gap-1.5 px-4 sm:px-6 border-b border-default">
    <div class="flex items-center gap-1.5 min-w-0">
      <UButton
        :icon="isSidebarOpen ? 'i-lucide-panel-left-close' : 'i-lucide-panel-left-open'"
        color="neutral"
        variant="ghost"
        aria-label="Toggle sidebar"
        @click="isSidebarOpen = !isSidebarOpen"
      />

      <h1 v-if="title" class="font-semibold text-strong truncate">
        {{ title }}
      </h1>
    </div>

    <div class="flex items-center shrink-0 gap-1.5">
      <slot name="end" />
    </div>
  </div>
</template>
```

## Page

```vue [pages/dashboard/index.vue]
<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })
</script>

<template>
  <div class="relative flex flex-col flex-1 min-w-0">
    <AppNavbar title="Home">
      <template #end>
        <UButton icon="i-lucide-plus" label="New" />
      </template>
    </AppNavbar>

    <div class="flex flex-col gap-4 sm:gap-6 flex-1 overflow-y-auto p-4 sm:p-6">
      <!-- Page content -->
    </div>
  </div>
</template>
```

### Common mistakes

- Forgetting `definePageMeta({ layout: 'dashboard' })`: the page won't use the dashboard layout without it.
- Missing `overflow-hidden` on the layout or `overflow-y-auto` on the page body: the whole window scrolls and the sidebar scrolls away with it.
- Not reading the `state` slot prop: sidebar content should adapt when collapsed (hide labels, center icons).
- Writing the cookie on mobile: `open` is the menu there, so a closed menu would save the sidebar as collapsed.

## Key components

### USidebar

| Prop | Default | Purpose |
|---|---|---|
| `collapsible` | `'offcanvas'` | `'offcanvas'` slides it out, `'icon'` keeps the icons, `'none'` |
| `variant` | `'sidebar'` | `'sidebar'`, `'floating'` or `'inset'` |
| `side` | `'start'` | `'start'` or `'end'` |
| `breakpoint` | `'lg'` | Below it, the sidebar renders as a menu |

The `header`, `default` and `footer` slots receive `{ state, open, close }`: `state` is `'expanded'` or `'collapsed'`, `close()` closes the mobile menu. A custom `#header` replaces the default close button of the menu, so add your own with `close`. The width is set by `--sidebar-width` and `--sidebar-width-icon`.

### UNavigationMenu in sidebar

Always pass `:collapsed="state === 'collapsed'"` to `UNavigationMenu` inside a collapsible sidebar: it hides labels and centers icons. Use `NavigationMenuItem[][]` (array of arrays) for separate groups (main nav + footer links).

## Multi-panel (list-detail)

```vue [pages/dashboard/inbox.vue]
<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })
</script>

<template>
  <div class="flex flex-col w-full lg:w-100 shrink-0 lg:border-e lg:border-default">
    <AppNavbar title="Inbox" />
    <div class="flex-1 overflow-y-auto">
      <!-- Email list -->
    </div>
  </div>

  <div class="hidden lg:flex flex-col flex-1 min-w-0">
    <AppNavbar title="Message" />
    <div class="flex-1 overflow-y-auto p-4 sm:p-6">
      <!-- Email content -->
    </div>
  </div>
</template>
```

## With toolbar

```vue
<div class="flex flex-col flex-1 min-w-0">
  <AppNavbar title="Users" />

  <div class="shrink-0 flex items-center justify-between gap-1.5 overflow-x-auto min-h-12.25 px-4 sm:px-6 border-b border-default">
    <UInput icon="i-lucide-search" placeholder="Search..." />
    <USelect :items="['All', 'Active', 'Inactive']" />
  </div>

  <div class="flex-1 overflow-y-auto p-4 sm:p-6">
    <!-- Table -->
  </div>
</div>
```

## Right sidebar

```vue
<div class="flex h-svh overflow-hidden">
  <USidebar v-model:open="isSidebarOpen" collapsible="icon">
    <!-- Left sidebar -->
  </USidebar>

  <slot />

  <USidebar side="end" collapsible="offcanvas">
    <!-- Right sidebar -->
  </USidebar>
</div>
```
