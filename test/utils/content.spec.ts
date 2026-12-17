import { describe, it, expectTypeOf } from 'vitest'
import type { ContentNavigationItem as NuxtContentNavigationItem, TocLink as NuxtPageTocLink } from '@nuxt/content'
import type { ContentNavigationItem, TocLink } from '../../src/runtime/types/content'

describe('content types', () => {
  it('match the `@nuxt/content` types', () => {
    expectTypeOf<ContentNavigationItem>().toEqualTypeOf<NuxtContentNavigationItem>()
    expectTypeOf<TocLink>().toEqualTypeOf<NuxtPageTocLink>()
  })
})
