import { describe, it, expect } from 'vitest'
import type { ContentNavigationItem } from '@nuxt/content'
import { mapContentNavigation } from '../../src/runtime/utils/content'

describe('mapContentNavigation', () => {
  const navigation: ContentNavigationItem[] = [{
    title: 'Getting Started',
    path: '/docs/getting-started',
    children: [{ title: 'Introduction', path: '/docs/getting-started' }]
  }, {
    title: 'Composables',
    path: '/docs/composables',
    page: false,
    children: [{ title: 'defineShortcuts', path: '/docs/composables/define-shortcuts' }]
  }]

  it('maps titles to labels and paths to links', () => {
    expect(mapContentNavigation(navigation)[0]).toMatchObject({
      label: 'Getting Started',
      to: '/docs/getting-started',
      children: [{ label: 'Introduction', to: '/docs/getting-started' }]
    })
  })

  it('turns a directory without a page into a section without a link', () => {
    const [, composables] = mapContentNavigation(navigation)

    expect(composables!.to).toBeUndefined()
    expect(composables!.children).toHaveLength(1)
  })

  it('keeps the link of a directory without a page once its children are left out', () => {
    const [, composables] = mapContentNavigation(navigation.map(item => ({ ...item, children: undefined })))

    expect(composables).toMatchObject({ label: 'Composables', to: '/docs/composables', children: [] })
  })

  it('keeps the link of a directory without a page past the `deep` limit', () => {
    const [, composables] = mapContentNavigation(navigation, { deep: 0 })

    expect(composables).toMatchObject({ to: '/docs/composables', children: [] })
  })
})
