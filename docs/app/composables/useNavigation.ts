import type { ContentNavigationItem } from '@nuxt/content'
import type { NavigationAccordionItem, NavigationAccordionLinkItem } from '@nuxt/ui'
import { findPageChildren, findPageBreadcrumb } from '@nuxt/content/utils'
import { mapContentNavigation } from '@nuxt/ui/utils/content'

// The categories of a docs section as the labeled groups of a `UNavigationAccordion`
export function mapNavigationGroups(categories: ContentNavigationItem[]): NavigationAccordionItem[] {
  return categories.map(category => ({
    type: 'group' as const,
    label: category.title,
    items: mapContentNavigation(category.children ?? []) as NavigationAccordionLinkItem[]
  }))
}

// The categories as sections that open and close, all open at first
export function mapNavigationSections(categories: ContentNavigationItem[]): NavigationAccordionItem[] {
  return categories.map(category => ({
    label: category.title,
    children: mapContentNavigation(category.children ?? []) as NavigationAccordionLinkItem[]
  }))
}

const categories = {
  components: [{
    id: 'layout',
    title: 'Layout'
  }, {
    id: 'element',
    title: 'Element'
  }, {
    id: 'form',
    title: 'Form'
  }, {
    id: 'data',
    title: 'Data'
  }, {
    id: 'navigation',
    title: 'Navigation'
  }, {
    id: 'overlay',
    title: 'Overlay'
  }, {
    id: 'page',
    title: 'Page'
  }, {
    id: 'dashboard',
    title: 'Dashboard'
  }, {
    id: 'chat',
    title: 'AI Chat'
  }, {
    id: 'editor',
    title: 'Editor'
  }, {
    id: 'content',
    title: 'Content',
    framework: 'nuxt'
  }, {
    id: 'color-mode',
    title: 'Color Mode'
  }, {
    id: 'i18n',
    title: 'i18n'
  }],
  typography: [{
    id: 'components',
    title: 'Components'
  }]
}

function groupChildrenByCategory(items: ContentNavigationItem[], slug: string): ContentNavigationItem[] {
  if (!items.length) {
    return []
  }

  const groups: ContentNavigationItem[] = []

  const categorized: Record<string, ContentNavigationItem[]> = {}
  const uncategorized: ContentNavigationItem[] = []

  // Remove icons while grouping
  for (const item of items) {
    if (item.category) {
      categorized[item.category as string] = categorized[item.category as string] || []
      categorized[item.category as string]?.push(item)
    } else {
      uncategorized.push(item)
    }
  }

  if (uncategorized.length) {
    const withChildren = uncategorized.filter(item => item.children?.length)
      ?.map(item => ({ ...item, children: item.children?.map(child => ({ ...child, icon: undefined })) }))
    const withoutChildren = uncategorized.filter(item => !item.children?.length)

    if (withoutChildren.length) {
      groups.push({
        title: 'Overview',
        path: `/docs/${slug}`,
        children: withoutChildren?.map(item => ({ ...item, icon: undefined }))
      })
    }

    groups.push(...withChildren)
  }

  for (const category of categories[slug as keyof typeof categories] || []) {
    if (categorized[category.id]?.length) {
      groups.push({
        title: category.title,
        path: `/docs/${slug}`,
        class: 'framework' in category ? [`${category.framework}-only`] : undefined,
        children: categorized[category.id]
      })
    }
  }

  return groups
}

function resolveNavigationIcon(item: ContentNavigationItem, icons: ReturnType<typeof useStudioIcons>) {
  let icon = item.icon
  if (item.path.startsWith('/docs/components')) {
    icon = icons.squareCode
  }
  if (item.path.startsWith('/docs/composables')) {
    icon = icons.squareFunction
  }
  if (item.path.startsWith('/docs/typography')) {
    icon = icons.squarePilcrow
  }

  return {
    ...item,
    icon
  }
}

function filterChildrenByFramework(item: ContentNavigationItem, framework: string, icons: ReturnType<typeof useStudioIcons>): ContentNavigationItem {
  const filteredChildren = item.children?.filter((child) => {
    if (child.path.startsWith('/docs/components')) {
      return true
    }

    if (child.framework && child.framework !== framework) {
      return false
    }
    return true
  })?.map(child => filterChildrenByFramework(resolveNavigationIcon(child, icons), framework, icons))

  return {
    ...item,
    children: filteredChildren?.length ? filteredChildren : undefined
  }
}

function processNavigationItem(item: ContentNavigationItem, parent?: ContentNavigationItem): ContentNavigationItem | ContentNavigationItem[] {
  if (item.shadow) {
    return item.children?.flatMap(child => processNavigationItem(child, item)) || []
  }

  return {
    ...item,
    title: parent?.title ? parent.title : item.title,
    badge: parent?.badge || item.badge,
    class: [item.framework && `${item.framework}-only`].filter(Boolean),
    children: item.children?.length ? item.children?.flatMap(child => processNavigationItem(child)) : undefined
  }
}

export const useNavigation = (navigation: Ref<ContentNavigationItem[] | undefined>) => {
  const { framework } = useFrameworks()
  const releases = useReleases()
  // the section glyphs follow the applied icon pack
  const studioIcons = useStudioIcons()

  const rootNavigation = computed(() =>
    navigation.value?.[0]?.children?.map(item => processNavigationItem(item)) as ContentNavigationItem[]
  )

  const navigationByFramework = computed(() =>
    rootNavigation.value?.map(item => filterChildrenByFramework(item, framework.value, studioIcons))
  )

  const navigationByCategory = computed(() => {
    const route = useRoute()

    // The section is the first segment under /docs, read from the path so
    // docs pages outside the catch-all (releases) resolve it too.
    const slug = route.path.split('/')[2] as string

    // The releases section's pages are GitHub releases, not content files.
    if (slug === 'releases') {
      return releasesNavigation(releases.value)
    }

    const children = findPageChildren(navigation?.value, `/docs/${slug}`, { indexAsChild: true })

    return groupChildrenByCategory(children, slug)
  })

  function findSurround(path: string, fwk: string = framework.value): [ContentNavigationItem | undefined, ContentNavigationItem | undefined] {
    // an entry with its own `to` (Figma) links out: nothing to step onto
    const flattenNavigation = navigationByCategory.value
      ?.flatMap(item => filterChildrenByFramework(item, fwk, studioIcons)?.children)
      .filter(item => !item?.to) ?? []

    const index = flattenNavigation.findIndex(item => item?.path === path)
    if (index === -1) {
      return [undefined, undefined]
    }

    return [flattenNavigation[index - 1], flattenNavigation[index + 1]]
  }

  function findBreadcrumb(path: string) {
    const breadcrumb = findPageBreadcrumb(navigation?.value, path, { indexAsChild: true })

    return mapContentNavigation(breadcrumb).map(({ icon, ...link }) => link)
  }

  return {
    rootNavigation,
    navigationByCategory,
    navigationByFramework,
    findSurround,
    findBreadcrumb
  }
}
