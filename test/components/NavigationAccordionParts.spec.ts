import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import UNavigationAccordion from '../../src/runtime/components/NavigationAccordion.vue'
import { NavigationAccordion, NavigationAccordionItem, NavigationAccordionHeader, NavigationAccordionTrigger, NavigationAccordionPanel, NavigationAccordionLink, NavigationAccordionLinkLabel, NavigationAccordionChildList, NavigationAccordionChildItem, unstyled } from '../../src/runtime/parts/navigation-accordion'

describe('NavigationAccordion parts', () => {
  const children = [{ label: 'Introduction', to: '/docs' }, { label: 'Installation', to: '/docs/installation' }]
  const items = [{ label: 'Docs', value: 'docs', children }]

  const Sidebar = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h('nav', { 'aria-label': 'Docs' }, h(NavigationAccordion, { as: 'ul', ...props.root }, () => [
      h(NavigationAccordionItem, { value: 'docs', as: 'li' }, () => [
        h(NavigationAccordionHeader, { as: 'div' }, () => h(NavigationAccordionTrigger, () => h(NavigationAccordionLinkLabel, () => 'Docs'))),
        h(NavigationAccordionPanel, () => h(NavigationAccordionChildList, () => children.map(child => h(NavigationAccordionChildItem, () => h(NavigationAccordionLink, { href: child.to }, () => h(NavigationAccordionLinkLabel, () => child.label))))))
      ])
    ]))
  })

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Sidebar)

    expect(wrapper.find('nav > ul[data-slot="accordion"] > li[data-slot="accordion-item"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives the trigger and the label the classes UNavigationAccordion gives them', async () => {
    const parts = await mountSuspended(Sidebar)
    const accordion = await mountSuspended(UNavigationAccordion, { props: { items } })
    const classes = (wrapper: typeof parts, selector: string) => wrapper.find(selector).classes().sort()

    for (const selector of ['[data-slot="accordion-trigger"]', '[data-slot="accordion-trigger"] [data-slot="navigation-accordion-link-label"]']) {
      expect(classes(parts, selector), selector).toEqual(classes(accordion as any, selector))
    }
  })

  it('opens a section on press', async () => {
    const wrapper = await mountSuspended(Sidebar)

    await wrapper.find('[data-slot="accordion-trigger"]').trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-slot="accordion-trigger"]').attributes('aria-expanded')).toBe('true')
  })

  it('exports UI SDK parts without a class', () => {
    expect(Object.keys(unstyled)).toEqual(['Root', 'Item', 'Header', 'Trigger', 'Panel'])
  })
})
