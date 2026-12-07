import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import Pagination from '../../src/runtime/components/Pagination.vue'
import { createPaginationController } from '../../src/runtime/composables/createPaginationController'
import theme from '#build/ui/button'

describe('Pagination', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  const props = { total: 100 }

  renderEach(Pagination, [
    // Props
    ['with total', { props }],
    ['with pageCount', { props: { pageCount: 20 } }],
    ['with defaultPage', { props: { ...props, defaultPage: 2 } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with pageSize', { props: { ...props, pageSize: 5 } }],
    ['with page', { props: { ...props, page: 2 } }],
    ['with boundaries', { props: { ...props, boundaries: 0, page: 5 } }],
    ['with siblings', { props: { ...props, siblings: 2, page: 5 } }],
    ['with getHref', { props: { ...props, page: 1, getHref: (page: number) => `?page=${page}` } }],
    ['without showControls', { props: { ...props, showControls: false } }],
    ['with firstIcon', { props: { ...props, firstIcon: 'i-lucide-arrow-left' } }],
    ['with previousIcon', { props: { ...props, previousIcon: 'i-lucide-arrow-left' } }],
    ['with nextIcon', { props: { ...props, nextIcon: 'i-lucide-arrow-right' } }],
    ['with lastIcon', { props: { ...props, lastIcon: 'i-lucide-arrow-right' } }],
    ['with ellipsisIcon', { props: { ...props, ellipsisIcon: 'i-lucide-ellipsis-vertical', page: 5 } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { ...props, variant } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { ...props, variant, color: 'primary' } }]),
    ...variants.map((activeVariant: string) => [`with primary active variant ${activeVariant}`, { props: { ...props, activeVariant } }]),
    ...variants.map((activeVariant: string) => [`with neutral active variant ${activeVariant}`, { props: { ...props, activeVariant, color: 'neutral' } }]),
    ['with aria-labelledby', { props, attrs: { 'aria-labelledby': 'heading' } }],
    ['with class', { props: { ...props, class: 'relative' } }],
    ['with ui', { props: { ...props, ui: { list: 'gap-3', item: 'p-px', first: 'rounded-full', previous: 'rounded-full', link: 'rounded-full', next: 'rounded-full', last: 'rounded-full', ellipsis: 'rounded-full', ellipsisIcon: 'size-3' } } }],
    // Slots
    ['with first slot', { props, slots: { first: () => 'First slot' } }],
    ['with previous slot', { props, slots: { previous: () => 'Previous slot' } }],
    ['with next slot', { props, slots: { next: () => 'Next slot' } }],
    ['with last slot', { props, slots: { last: () => 'Last slot' } }],
    ['with ellipsis slot', { props: { ...props, page: 5 }, slots: { ellipsis: () => 'Ellipsis slot' } }],
    ['with link slot', { props, slots: { link: ({ page }: { page: number }) => `Link slot ${page}` } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Pagination, {
      props: {
        total: 100,
        page: 5,
        siblings: 2
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('passes accessibility tests with links', async () => {
    const wrapper = await mountSuspended(Pagination, {
      props: {
        total: 100,
        page: 1,
        getHref: (page: number) => `?page=${page}`
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('keeps the same number of entries on every page and hides the ellipses', async () => {
    const wrapper = await mountSuspended(Pagination, { props: { total: 200, page: 1 } })
    const count = wrapper.findAll('[data-slot="pagination-item"]').length

    for (const page of [2, 5, 10, 19, 20]) {
      await wrapper.setProps({ page })
      expect(wrapper.findAll('[data-slot="pagination-item"]').length).toBe(count)
    }
    for (const ellipsis of wrapper.findAll('[data-slot="pagination-ellipsis"]')) {
      expect(ellipsis.attributes('aria-hidden')).toBe('true')
    }
  })

  it('goes to a page on press and emits the page with its reason', async () => {
    const wrapper = await mountSuspended(Pagination, { props: { total: 100 } })

    await wrapper.find('[aria-label="Page 2"]').trigger('click')
    await flushPromises()

    expect(wrapper.emitted('update:page')).toEqual([[2]])
    expect(wrapper.emitted('pageChange')![0]![0]).toBe(2)
    expect((wrapper.emitted('pageChange')![0]![1] as any).reason).toBe('item-press')
    expect(wrapper.find('[aria-current="page"]').attributes('aria-label')).toBe('Page 2')
  })

  it('steps one page and to the ends', async () => {
    const wrapper = await mountSuspended(Pagination, { props: { total: 100, defaultPage: 5 } })

    for (const [label, page, reason] of [['Next page', 6, 'next-press'], ['Previous page', 5, 'previous-press'], ['Last page', 10, 'last-press'], ['First page', 1, 'first-press']] as const) {
      await wrapper.find(`[aria-label="${label}"]`).trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:page')!.at(-1)).toEqual([page])
      expect((wrapper.emitted('pageChange')!.at(-1)![1] as any).reason).toBe(reason)
    }
  })

  it('says the steps at an end are disabled and does nothing on them', async () => {
    const wrapper = await mountSuspended(Pagination, { props: { total: 100 } })

    for (const slot of ['pagination-first', 'pagination-previous']) {
      const step = wrapper.find(`[data-slot="${slot}"]`)
      expect(step.attributes('aria-disabled')).toBe('true')
      expect(step.attributes('data-disabled')).toBe('')
      await step.trigger('click')
    }
    await flushPromises()

    expect(wrapper.emitted('update:page')).toBeUndefined()
    expect(wrapper.find('[data-slot="pagination-next"]').attributes('aria-disabled')).toBeUndefined()
  })

  it('keeps the page when the change is canceled', async () => {
    const wrapper = await mountSuspended(Pagination, {
      props: { total: 100, onPageChange: (_page: number, details: { cancel: () => void }) => details.cancel() }
    })

    await wrapper.find('[aria-label="Page 3"]').trigger('click')
    await flushPromises()

    expect(wrapper.emitted('update:page')).toBeUndefined()
    expect(wrapper.find('[aria-current="page"]').attributes('aria-label')).toBe('Page 1')
  })

  it('renders links with getHref, and no href on a step at its end', async () => {
    const wrapper = await mountSuspended(Pagination, { props: { total: 100, page: 1, getHref: (page: number) => `?page=${page}` } })

    expect(wrapper.find('[aria-label="Page 3"]').element.tagName).toBe('A')
    expect(wrapper.find('[aria-label="Page 3"]').attributes('href')).toMatch(/\?page=3$/)
    expect(wrapper.find('[data-slot="pagination-next"]').attributes('href')).toMatch(/\?page=2$/)
    expect(wrapper.find('[data-slot="pagination-previous"]').attributes('href')).toBeUndefined()
    expect(wrapper.find('[data-slot="pagination-previous"]').attributes('aria-disabled')).toBe('true')
    expect(wrapper.find('[data-slot="pagination-previous"]').attributes('tabindex')).toBe('-1')
  })

  it('does nothing when disabled', async () => {
    const wrapper = await mountSuspended(Pagination, { props: { total: 100, disabled: true } })

    expect(wrapper.find('[data-slot="pagination"]').attributes('data-disabled')).toBe('')
    expect(wrapper.find('[aria-label="Page 2"]').attributes('aria-disabled')).toBe('true')

    await wrapper.find('[aria-label="Page 2"]').trigger('click')
    await flushPromises()

    expect(wrapper.emitted('update:page')).toBeUndefined()
  })

  it('pages from a controller', async () => {
    const controller = createPaginationController()
    const wrapper = await mountSuspended(Pagination, { props: { total: 100, controller } })

    expect(controller.next()).toBe(true)
    await flushPromises()

    expect(wrapper.emitted('update:page')).toEqual([[2]])
    expect((wrapper.emitted('pageChange')![0]![1] as any).reason).toBe('imperative')
    expect(controller.getPage()).toBe(2)
    expect(controller.getPageCount()).toBe(10)
  })

  it('exposes its own controller', async () => {
    const wrapper = await mountSuspended(Pagination, { props: { total: 100 } })

    ;(wrapper.vm as any).controller.last()
    await flushPromises()

    expect(wrapper.emitted('update:page')).toEqual([[10]])
  })

  it('names the navigation, unless labelled by another element', async () => {
    const named = await mountSuspended(Pagination, { props })
    expect(named.find('nav').attributes('aria-label')).toBe('pagination')

    const labelled = await mountSuspended(Pagination, { props, attrs: { 'aria-labelledby': 'heading' } })
    expect(labelled.find('nav').attributes('aria-label')).toBeUndefined()
    expect(labelled.find('nav').attributes('aria-labelledby')).toBe('heading')
  })
})
