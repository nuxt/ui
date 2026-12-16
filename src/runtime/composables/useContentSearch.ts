import { ref } from 'vue'
import type { ContentNavigationItem } from '../types/content'
import { createSharedComposable } from '@vueuse/core'
import type { ContentSearchFile, ContentSearchItem, ContentSearchLink, ContentSearchResult } from '../components/content/ContentSearch.vue'
import type { CommandItem } from '../components/Command.vue'
import { useRootThemeContext } from './useComponentProps'

function _useContentSearch() {
  const open = ref(false)
  // Shared by every caller, so it reads the root config, not the first caller's `<UTheme>`
  const { config } = useRootThemeContext()

  /**
   * Map a file to a ContentSearchItem
   */
  function mapFile(
    file: ContentSearchFile,
    link: ContentNavigationItem,
    ancestors: ContentNavigationItem[] = []
  ): ContentSearchItem {
    // Top-level section title is omitted — items render under their section's group label.
    const titles = [...new Set([...ancestors.map(a => a.title), ...file.titles].filter(Boolean))]
    const ancestorIcon = ancestors.findLast(a => a.icon)?.icon

    return {
      // Sections of different pages share titles, the path tells them apart
      value: file.id,
      label: file.id === link.path ? link.title : file.title,
      description: titles.length ? titles.join(' > ') : undefined,
      keywords: titles,
      to: file.id,
      icon: (link.icon || ancestorIcon || (file.level > 1 ? config.value.icons.hash : config.value.icons.file)) as string,
      level: file.level
    }
  }

  /**
   * Map navigation items to ContentSearchItems
   */
  function mapNavigationItems(
    children: ContentNavigationItem[],
    files: ContentSearchFile[],
    parent?: ContentNavigationItem
  ): ContentSearchItem[] {
    // Build a path -> files index once per call to turn the per-leaf
    // `files.filter(...)` scan into an O(1) lookup. Without this, a large
    // navigation tree is O(leaves * files) on every re-map.
    const filesByPath = new Map<string, ContentSearchFile[]>()
    for (const file of files || []) {
      const basePath = file.id.split('#')[0] || file.id
      let bucket = filesByPath.get(basePath)
      if (!bucket) {
        bucket = []
        filesByPath.set(basePath, bucket)
      }
      bucket.push(file)
    }

    function visit(
      nodes: ContentNavigationItem[],
      ancestors: ContentNavigationItem[]
    ): ContentSearchItem[] {
      return nodes.flatMap((link) => {
        if (link.children?.length) {
          return visit(link.children, [...ancestors, link])
        }

        const matched = link.path ? filesByPath.get(link.path) : undefined
        return matched?.map(file => mapFile(file, link, ancestors)) || []
      })
    }

    return visit(children, parent ? [parent] : [])
  }

  /**
   * Map links to ContentSearchItems
   */
  function mapLinks(links: ContentSearchLink[]): ContentSearchItem[] {
    return links.flatMap(link => [{
      ...link,
      icon: link.icon || config.value.icons.file,
      children: undefined
    } as ContentSearchItem, ...(link.children?.map(child => ({
      ...child,
      value: [link.label, child.label].filter(Boolean).join(' > '),
      keywords: link.label ? [link.label] : undefined,
      icon: child.icon || link.icon || config.value.icons.file
    } as ContentSearchItem)) || [])])
  }

  /**
   * Find a navigation item by path, returning the full ancestor chain (root → parent).
   */
  function findNavItem(path: string, nodes?: ContentNavigationItem[], ancestors: ContentNavigationItem[] = []): { link?: ContentNavigationItem, ancestors?: ContentNavigationItem[] } {
    for (const node of nodes || []) {
      if (node.path === path) return { link: node, ancestors }
      if (node.children?.length) {
        const found = findNavItem(path, node.children, [...ancestors, node])
        if (found.link) return found
      }
    }
    return {}
  }

  /**
   * Map search results to ContentSearchItems.
   * Caches `findNavItem` lookups by base path so multiple sections
   * of the same page don't each trigger a full tree walk.
   */
  function mapSearchResults(
    results: ContentSearchResult[],
    navigation?: ContentNavigationItem[]
  ): ContentSearchItem[] {
    const navCache = new Map<string, ReturnType<typeof findNavItem>>()

    return results.reduce<ContentSearchItem[]>((acc, result) => {
      const basePath = result.id.split('#')[0] ?? result.id
      let nav = navCache.get(basePath)
      if (!nav) {
        nav = findNavItem(basePath, navigation)
        navCache.set(basePath, nav)
      }
      const { link, ancestors = [] } = nav

      if (navigation?.length && !link) return acc

      // Fall back to the matched link when ancestors is empty so top-level
      // index-page results still show their section title (results are flat
      // here — no group label like `mapFile`).
      const sectionChain = ancestors.length ? ancestors : (link ? [link] : [])
      const titles = [...new Set([...sectionChain.map(s => s.title), ...result.titles].filter(Boolean))]

      const ancestorIcon = ancestors.findLast(a => a.icon)?.icon

      acc.push({
        value: result.id,
        label: result.title,
        description: titles.length ? titles.join(' > ') : undefined,
        to: result.id,
        icon: (link?.icon || ancestorIcon || (result.level > 1 ? config.value.icons.hash : config.value.icons.file)) as string,
        level: result.level
      })

      return acc
    }, [])
  }

  /**
   * Keep only the pages of navigation groups, not their sections: what `emptyItems` lists while the search is empty
   */
  function firstLevel(groups: CommandItem<{ level?: number }>[]): CommandItem<{ level?: number }>[] {
    return groups.map(group => typeof group === 'object' && group.type === 'group'
      ? { ...group, items: group.items.filter(item => typeof item === 'object' && 'level' in item && item.level === 1) }
      : group)
  }

  return {
    open,
    mapFile,
    mapNavigationItems,
    mapLinks,
    mapSearchResults,
    firstLevel
  }
}

export const useContentSearch = /* @__PURE__ */ createSharedComposable(_useContentSearch)
