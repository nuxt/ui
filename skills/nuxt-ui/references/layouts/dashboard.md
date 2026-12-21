# Dashboard Layout

Build admin interfaces with a collapsible sidebar next to scrolling pages.

## When to use

- Admin panels, back-office UIs
- Email clients, project management tools
- Any app with a persistent sidebar and content panels
- Combine with chat or editor layouts for specialized dashboards

## Component tree

```
app.vue
└── NuxtLayout (dashboard)
    └── div.flex.h-svh.overflow-hidden
        ├── USidebar (v-model:open, collapsible="icon")
        │   ├── #header (logo, team menu) receives { state, open, close }
        │   ├── #default (search button, navigation) receives { state, open, close }
        │   └── #footer (user menu)
        ├── USidebarInset
        │   └── NuxtPage
        │       └── div.flex.flex-col.flex-1.min-w-0
        │           ├── navbar (title, sidebar toggle, actions)
        │           ├── toolbar (optional, filters)
        │           └── body (overflow-y-auto overscroll-none)
        └── UDialog + UCommand (search)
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

  // A page shortcut, so it pauses while the search dialog is open: Escape closes it
  defineShortcuts({
    'mod+k': () => isSearchOpen.value = true
  })

  return { isSidebarOpen, isSearchOpen, closeSidebarOnMobile }
})
```

## Common mistakes

- Forgetting `definePageMeta({ layout: 'dashboard' })`: the page won't use the dashboard layout without it.
- Missing `overflow-hidden` on the layout or `overflow-y-auto` on the page body: the whole window scrolls and the sidebar scrolls away with it.
- Missing `overscroll-none` on the page body: on macOS the whole page bounces once the body reaches its end.
- Not reading the `state` slot prop: sidebar content should adapt when collapsed (hide labels, center icons).
- Writing the cookie on mobile: `open` is the menu there, so a closed menu would save the sidebar as collapsed.

## Going further

- [Sidebar](https://ui.nuxt.com/docs/components/sidebar#within-a-dashboard-layout): the dashboard layout example, with the layout and a page.
- [SidebarInset](https://ui.nuxt.com/docs/components/sidebar-inset) and [Navbar](https://ui.nuxt.com/docs/components/navbar): the page beside the sidebar and its top bar.
- [Dashboard guide](https://ui.nuxt.com/templates/dashboard): a full dashboard step by step, with search, a list and detail inbox, toolbars and settings pages.
