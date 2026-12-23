import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UTheme from '../../src/runtime/components/Theme.vue'
import UPagination from '../../src/runtime/components/Pagination.vue'
import { Pagination, PaginationList, PaginationItem, PaginationLink, PaginationFirst, PaginationPrevious, PaginationNext, PaginationLast, PaginationEllipsis, unstyled } from '../../src/runtime/parts/pagination'

describe('Pagination parts', () => {
  // The steps after the pages, with a count of the pages before them. `UPagination` keeps the steps on each side.
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Pagination, { 'aria-label': 'Results', 'pageCount': 10, 'defaultPage': 5, ...props.root }, () => h(PaginationList, null, {
      default: ({ state }: { state: { items: (number | string)[] } }) => [
        ...state.items.map(item => h(PaginationItem, { key: item }, () => typeof item === 'number' ? h(PaginationLink, { page: item }) : h(PaginationEllipsis))),
        h(PaginationItem, () => h(PaginationFirst)),
        h(PaginationItem, () => h(PaginationPrevious)),
        h(PaginationItem, () => h(PaginationNext)),
        h(PaginationItem, () => h(PaginationLast, { color: 'primary' }))
      ]
    }))
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="pagination-list"] > [data-slot="pagination-item"]:last-child > [data-slot="pagination-last"]').exists()).toBe(true)
    expect(wrapper.find('nav').attributes('aria-label')).toBe('Results')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UPagination gives it', async () => {
    const parts = await mountSuspended(Composed)
    const pagination = await mountSuspended(UPagination, { props: { pageCount: 10, defaultPage: 5 } })

    for (const slot of ['pagination', 'pagination-list', 'pagination-item', 'pagination-link', 'pagination-first', 'pagination-previous', 'pagination-next']) {
      expect(classes(parts, slot), slot).toEqual(classes(pagination, slot))
    }
    expect(parts.find('[aria-current="page"]').classes().sort()).toEqual(pagination.find('[aria-current="page"]').classes().sort())
    expect(parts.find('[data-slot="pagination-link"] [data-slot="button-label"]').classes().sort()).toEqual(pagination.find('[data-slot="pagination-link"] [data-slot="button-label"]').classes().sort())
  })

  it('takes the classes of the label of a page from the theme around it', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(UTheme, { ui: { pagination: { label: 'font-mono' } } }, () => h(Composed, { root: { ui: { label: 'italic' } } }))
    }))

    expect(wrapper.find('[data-slot="pagination-link"] [data-slot="button-label"]').classes()).toEqual(expect.arrayContaining(['font-mono', 'italic', 'min-w-5']))
  })

  it('goes to a page and steps', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.find('[aria-label="Page 6"]').trigger('click')
    await flushPromises()
    expect(wrapper.find('[aria-current="page"]').text()).toBe('6')

    await wrapper.find('[data-slot="pagination-last"]').trigger('click')
    await flushPromises()
    expect(wrapper.find('[aria-current="page"]').text()).toBe('10')
    expect(wrapper.find('[data-slot="pagination-next"]').attributes('aria-disabled')).toBe('true')
  })

  it('calls the slots of a button part with the state of the part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Pagination, { 'aria-label': 'Results', 'pageCount': 3, 'defaultPage': 2 }, () => h(PaginationList, () => h(PaginationItem, () => h(PaginationLink, { page: 2 }, {
        default: ({ state }: { state: { page: number, current: boolean } }) => `${state.page}/${state.current}`
      }))))
    }))

    expect(wrapper.find('[data-slot="pagination-link"]').text()).toBe('2/true')
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Pagination, { 'class': 'w-96', 'ui': { list: 'gap-4' }, 'aria-label': 'Results', 'pageCount': 3 }, () => h(PaginationList, { class: 'px-2' }))
    }))

    expect(wrapper.find('[data-slot="pagination"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="pagination-list"]').classes()).toEqual(expect.arrayContaining(['gap-4', 'px-2']))
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, { 'aria-label': 'Results', 'pageCount': 3 }, () => h(unstyled.List, () => h(unstyled.Item, () => h(unstyled.Link, { page: 2 }))))
    }))

    expect(wrapper.find('[data-slot="pagination-list"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="pagination-link"]').text()).toBe('2')
  })

  it('types the root with the options of UI SDK, and a button part with its UI SDK props and the props of the Button', () => {
    type RootProps = ComponentProps<typeof Pagination>

    expectTypeOf<RootProps>().toHaveProperty('pageCount')
    expectTypeOf<RootProps>().toHaveProperty('getHref')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof PaginationLink>>().toHaveProperty('page')
    expectTypeOf<ComponentProps<typeof PaginationLink>>().toHaveProperty('color')
    expectTypeOf<ComponentProps<typeof PaginationNext>>().toHaveProperty('icon')
  })
})
