/**
 * A page in a navigation tree, such as the one `queryCollectionNavigation` returns in `@nuxt/content`.
 */
export interface ContentNavigationItem {
  title: string
  path: string
  stem?: string
  children?: ContentNavigationItem[]
  /**
   * `false` on a directory without a page of its own.
   */
  page?: false
  [key: string]: unknown
}

/**
 * A heading in a table of contents, such as the `toc.links` that `@nuxt/content` and Comark generate.
 */
export interface TocLink {
  id: string
  text: string
  depth: number
  children?: TocLink[]
}

export * from '../components/content/ContentNavigation.vue'
export * from '../components/content/ContentSearch.vue'
export * from '../components/content/ContentSearchButton.vue'
export * from '../components/content/ContentSurround.vue'
export * from '../components/content/ContentToc.vue'
