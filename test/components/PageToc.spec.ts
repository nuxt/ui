import { describe, it, expect, vi } from 'vitest'
import { nextTick, reactive } from 'vue'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import PageToc from '../../src/runtime/components/PageToc.vue'
import { renderEach } from '../component-render'
import theme from '#build/ui/page-toc'

const updateHeadings = vi.hoisted(() => vi.fn())

vi.mock('../../src/runtime/composables/useScrollspy', () => ({
  useScrollspy: () => ({
    activeHeadings: ['installation'],
    updateHeadings
  })
}))

describe('PageToc', () => {
  const links = [{
    id: 'installation',
    depth: 2,
    text: 'Installation'
  }, {
    id: 'components',
    depth: 2,
    text: 'Components'
  }, {
    id: 'typography',
    depth: 2,
    text: 'Typography'
  }, {
    id: 'utils',
    depth: 2,
    text: 'Utils',
    children: [{
      id: 'mapcontentnavigation',
      depth: 3,
      text: 'mapContentNavigation'
    }, {
      id: 'findpageheadline',
      depth: 3,
      text: 'findPageHeadline'
    }, {
      id: 'findpagebreadcrumb',
      depth: 3,
      text: 'findPageBreadcrumb'
    }]
  }]

  const highlightVariants = Object.keys(theme.variants.highlightVariant) as any

  const props = { links }

  renderEach(PageToc, [
    // Props
    ['with links', { props }],
    ['with title', { props: { ...props, title: 'On this page' } }],
    ['with neutral color', { props: { ...props, color: 'neutral' as const } }],
    ['with highlight', { props: { ...props, highlight: true } }],
    ['with highlight neutral color', { props: { ...props, highlight: true, highlightColor: 'neutral' as const } }],
    ...highlightVariants.map((highlightVariant: string) => [`with highlight ${highlightVariant} variant`, { props: { ...props, highlight: true, highlightVariant } }]),
    ...highlightVariants.map((highlightVariant: string) => [`with highlight ${highlightVariant} variant neutral color`, { props: { ...props, highlight: true, highlightVariant, highlightColor: 'neutral' as const } }]),
    ['with trailingIcon', { props: { ...props, trailingIcon: 'i-lucide-plus' } }],
    ['with as', { props: { ...props, as: 'div' } }],
    ['with class', { props: { ...props, class: 'lg:px-8' } }],
    ['with ui', { props: { ...props, ui: { trailingIcon: 'size-6' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { props, slots: { trailing: () => 'Trailing slot' } }],
    ['with content slot', { props, slots: { content: () => 'Content slot' } }],
    ['with link slot', { props, slots: { link: () => 'Link slot' } }],
    ['with top slot', { props, slots: { top: () => 'Top slot' } }],
    ['with bottom slot', { props, slots: { bottom: () => 'Bottom slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(PageToc, { props: { ...props, defaultOpen: true } })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('opens and closes the list on a press', async () => {
    const wrapper = await mountSuspended(PageToc, { props })
    const trigger = wrapper.find('[data-slot="collapsible-trigger"]')

    expect(wrapper.find('[data-slot="collapsible-panel"]').exists()).toBe(false)

    await trigger.trigger('click')
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('[data-slot="collapsible-panel"]').findAll('a[data-slot="page-toc-link"]')).toHaveLength(7)

    await trigger.trigger('click')
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('reports a change with its reason, then `update:open`', async () => {
    const wrapper = await mountSuspended(PageToc, { props })

    await wrapper.find('[data-slot="collapsible-trigger"]').trigger('click')
    await flushPromises()

    const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
    expect(open).toBe(true)
    expect(details.reason).toBe('trigger-press')
    expect(wrapper.emitted('update:open')).toEqual([[true]])
  })

  it('follows a controlled `open`', async () => {
    const wrapper = await mountSuspended(PageToc, { props: { ...props, open: true } })

    expect(wrapper.find('[data-slot="collapsible-panel"]').exists()).toBe(true)

    await wrapper.setProps({ open: false })
    await flushPromises()
    expect(wrapper.find('[data-slot="collapsible-trigger"]').attributes('aria-expanded')).toBe('false')
  })

  it('gives the trigger slots the open state', async () => {
    const wrapper = await mountSuspended(PageToc, { props: { ...props, defaultOpen: true }, slots: { default: ({ open }: { open: boolean }) => open ? 'Open' : 'Closed' } })

    expect(wrapper.find('[data-slot="collapsible-trigger"]').text()).toBe('Open')
  })

  it('observes a heading pushed to the links', async () => {
    const heading = document.createElement('h2')
    heading.id = 'pushed'
    document.body.appendChild(heading)
    const reactiveProps = reactive({ links: [{ id: 'installation', depth: 2, text: 'Installation' }] })
    const wrapper = await mountSuspended(PageToc, { props: reactiveProps })

    updateHeadings.mockClear()
    reactiveProps.links.push({ id: 'pushed', depth: 2, text: 'Pushed' })
    await nextTick()
    expect(updateHeadings).toHaveBeenLastCalledWith([heading])

    wrapper.unmount()
    heading.remove()
  })

  it('follows headings that land or change after mount', async () => {
    const wrapper = await mountSuspended(PageToc, { props: { links: [{ id: 'late', depth: 2, text: 'Late' }] } })
    updateHeadings.mockClear()

    // A lazy page renders its headings later
    const heading = document.createElement('h2')
    heading.id = 'late'
    document.body.appendChild(heading)
    await new Promise(resolve => setTimeout(resolve))
    expect(updateHeadings).toHaveBeenLastCalledWith([heading])

    // A page transition swaps it for the next page's heading with the same id
    const next = document.createElement('h2')
    next.id = 'late'
    heading.replaceWith(next)
    await new Promise(resolve => setTimeout(resolve))
    expect(updateHeadings).toHaveBeenLastCalledWith([next])

    wrapper.unmount()
    next.remove()
  })
})
