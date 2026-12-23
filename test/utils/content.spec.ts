import { describe, it, expectTypeOf } from 'vitest'
import type { ContentNavigationItem as NuxtContentNavigationItem, TocLink as NuxtPageTocLink } from '@nuxt/content'
import type { ContentNavigationItem } from '../../src/runtime/components/NavigationAccordion.vue'
import type { TocLink } from '../../src/runtime/components/PageToc.vue'

describe('content types', () => {
  it('match the `@nuxt/content` types', () => {
    expectTypeOf<ContentNavigationItem>().toEqualTypeOf<NuxtContentNavigationItem>()
    expectTypeOf<TocLink>().toEqualTypeOf<NuxtPageTocLink>()
  })
})
