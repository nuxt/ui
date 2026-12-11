import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import UNavigationMenu from '../../src/runtime/components/NavigationMenu.vue'
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, NavigationMenuLinkLabel, NavigationMenuViewport, NavigationMenuChildList, NavigationMenuChildItem, NavigationMenuChildLinkWrapper, NavigationMenuChildLinkLabel, unstyled } from '../../src/runtime/parts/navigation-menu'

describe('NavigationMenu parts', () => {
  const children = [{ label: 'Introduction', to: '/docs' }, { label: 'Installation', to: '/docs/installation' }]
  const items = [{ label: 'Docs', value: 'docs', children }, { label: 'Blog', to: '/blog' }]

  // A bar with a brand between the list and the viewport. `UNavigationMenu` keeps them siblings.
  const Bar = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(NavigationMenu, { 'aria-label': 'Main', ...props.root }, () => [
      h(NavigationMenuList, () => [
        h(NavigationMenuItem, { value: 'docs' }, () => [
          h(NavigationMenuTrigger, () => h(NavigationMenuLinkLabel, () => 'Docs')),
          h(NavigationMenuContent, () => h(NavigationMenuChildList, () => children.map(child => h(NavigationMenuChildItem, () => h(NavigationMenuLink, { href: child.to, class: 'child' }, () => h(NavigationMenuChildLinkWrapper, () => h(NavigationMenuChildLinkLabel, () => child.label)))))))
        ]),
        h(NavigationMenuItem, () => h(NavigationMenuLink, { href: '/blog' }, () => h(NavigationMenuLinkLabel, () => 'Blog')))
      ]),
      h('span', { class: 'brand' }, 'Brand'),
      h(NavigationMenuViewport)
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, selector: string) => wrapper.find(selector).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Bar)

    expect(wrapper.find('nav[data-slot="navigation-menu"] > [data-slot="navigation-menu-list"]').exists()).toBe(true)
    expect(wrapper.find('nav > .brand + [data-slot="navigation-menu-viewport"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a variant and a color', { variant: 'link', color: 'neutral' }],
    ['a vertical orientation', { orientation: 'vertical' }]
  ])('gives each part the classes UNavigationMenu gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Bar, { props: { root: variants } })
    const menu = await mountSuspended(UNavigationMenu, { props: { items, ...variants } as any })

    for (const slot of ['navigation-menu', 'navigation-menu-list', 'navigation-menu-item', 'navigation-menu-trigger', 'navigation-menu-viewport']) {
      expect(classes(parts, `[data-slot="${slot}"]`), slot).toEqual(classes(menu, `[data-slot="${slot}"]`))
    }
  })

  it('opens the panel of a trigger on press', async () => {
    const wrapper = await mountSuspended(Bar)

    await wrapper.find('[data-slot="navigation-menu-trigger"]').trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-slot="navigation-menu-trigger"]').attributes('aria-expanded')).toBe('true')
  })

  it('exports UI SDK parts without a class', () => {
    expect(Object.keys(unstyled)).toEqual(['Root', 'List', 'Item', 'Trigger', 'Content', 'Link', 'LinkIcon', 'Indicator', 'Viewport'])
  })
})
