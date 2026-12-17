import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UBreadcrumb from '../../src/runtime/components/Breadcrumb.vue'
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbLinkLeadingIcon, BreadcrumbLinkLabel, BreadcrumbSeparator, BreadcrumbSeparatorIcon } from '../../src/runtime/parts/breadcrumb'

describe('Breadcrumb parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Breadcrumb, { 'aria-label': 'Breadcrumb', ...props.root }, () => h(BreadcrumbList, () => [
      h(BreadcrumbItem, () => h(BreadcrumbLink, { to: '/docs', active: false }, () => [h(BreadcrumbLinkLeadingIcon, { name: 'i-lucide-book' }), h(BreadcrumbLinkLabel, () => 'Docs')])),
      h(BreadcrumbSeparator, () => h(BreadcrumbSeparatorIcon, { name: 'i-lucide-chevron-right' })),
      h(BreadcrumbItem, () => h(BreadcrumbLink, { active: true }, () => h(BreadcrumbLinkLabel, () => 'Breadcrumb')))
    ]))
  })

  const classes = (wrapper: { findAll: (selector: string) => { classes: () => string[] }[] }, slot: string) => wrapper.findAll(`[data-slot="${slot}"]`).map(element => element.classes().sort())

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)
    const links = wrapper.findAll('[data-slot="breadcrumb-link"]')

    expect(wrapper.find('nav[data-slot="breadcrumb"] > ol > li > [data-slot="breadcrumb-link"]').exists()).toBe(true)
    expect(links[0]!.element.tagName).toBe('A')
    expect(links[0]!.attributes('aria-current')).toBeUndefined()
    expect(links[1]!.element.tagName).toBe('SPAN')
    expect(links[1]!.attributes('aria-current')).toBe('page')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('marks the current page from a bare `active`', async () => {
    // What a template passes for `<BreadcrumbLink active>`, which the `active` type doesn't take
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Breadcrumb, () => h(BreadcrumbList, () => h(BreadcrumbItem, () => h(BreadcrumbLink, { active: '' } as Record<string, unknown>, () => 'Current'))))
    }))

    expect(wrapper.find('[data-slot="breadcrumb-link"]').attributes('aria-current')).toBe('page')
  })

  it('keeps a separator out of the list\'s items, like UBreadcrumb, unless the app says otherwise', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Breadcrumb, () => h(BreadcrumbList, () => [h(BreadcrumbSeparator), h(BreadcrumbSeparator, { role: 'none' })]))
    }))
    const separators = wrapper.findAll('[data-slot="breadcrumb-separator"]')

    expect(separators[0]!.attributes()).toMatchObject({ 'role': 'presentation', 'aria-hidden': 'true' })
    expect(separators[1]!.attributes('role')).toBe('none')
  })

  it('gives each part the classes UBreadcrumb gives it', async () => {
    const parts = await mountSuspended(Composed)
    const breadcrumb = await mountSuspended(UBreadcrumb, { props: { items: [{ label: 'Docs', icon: 'i-lucide-book', to: '/docs' }, { label: 'Breadcrumb' }] } })

    for (const slot of ['breadcrumb', 'breadcrumb-list', 'breadcrumb-item', 'breadcrumb-link', 'breadcrumb-link-leading-icon', 'breadcrumb-link-label', 'breadcrumb-separator', 'breadcrumb-separator-icon']) {
      expect(classes(parts, slot), slot).toEqual(classes(breadcrumb, slot))
    }
  })
})
