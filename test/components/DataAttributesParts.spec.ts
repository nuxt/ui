import { describe, it, expect, afterEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { defineComponent, h, nextTick } from 'vue'
import { useTour } from '../../src/runtime/composables/useTour'
import UTabs from '../../src/runtime/components/Tabs.vue'
import USelect from '../../src/runtime/components/Select.vue'
import UMenu from '../../src/runtime/components/Menu.vue'
import UNavigationMenu from '../../src/runtime/components/NavigationMenu.vue'
import { Tabs, TabsList, TabsTab, TabsPanel } from '../../src/runtime/parts/tabs'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectInput, SelectList, SelectItem } from '../../src/runtime/parts/select'
import { Field, FieldLabel, FieldControl, FieldError } from '../../src/runtime/parts/field'
import { InputGroup, Input } from '../../src/runtime/parts/input'
import { Menu, MenuTrigger, MenuContent, MenuItem } from '../../src/runtime/parts/menu'
import { Card, CardHeader, CardTitle, CardBody } from '../../src/runtime/parts/card'
import { Slider, SliderControl, SliderTrack, SliderThumb } from '../../src/runtime/parts/slider'
import { Pagination, PaginationList, PaginationItem, PaginationLink } from '../../src/runtime/parts/pagination'

// Prototype for the GitHub requests asking for data attributes on inner elements
// (#5137, #6610, #6835, #2746, #5869, #6782): each part renders one element, and what an app
// sets on a part lands on that element. The `gaps` block pins what the assembled components drop.

const mounted: VueWrapper[] = []
async function mount(render: () => any, options: { body?: boolean } = {}) {
  const wrapper = await mountSuspended(defineComponent({ setup: () => render }), options.body ? { attachTo: document.body } : {})
  mounted.push(wrapper)
  await flushPromises()
  return wrapper
}
const find = (selector: string) => document.querySelector(selector) as HTMLElement | null

afterEach(() => {
  mounted.splice(0).forEach(wrapper => wrapper.unmount())
})

describe('data attributes on parts', () => {
  it('e2e: a test id on the search field and an option of a select (#5137, #6835)', async () => {
    await mount(() => h(Select, { defaultOpen: true }, () => [
      h(SelectTrigger, { 'data-testid': 'country' }, () => h(SelectValue)),
      h(SelectContent, () => [
        h(SelectInput, { 'data-testid': 'country-search' }),
        h(SelectList, () => ['fr', 'de'].map(code => h(SelectItem, { 'key': code, 'value': code, 'id': `country-${code}`, 'data-testid': `country-${code}` }, () => code)))
      ])
    ]), { body: true })

    expect(find('[data-testid="country"]')?.getAttribute('role')).toBe('combobox')
    expect(find('[data-testid="country-search"]')?.tagName).toBe('INPUT')
    const option = find('[data-testid="country-fr"]')!
    expect(option.getAttribute('role')).toBe('option')
    expect(option.dataset.slot).toBe('select-item')
    // An id of the app replaces UI SDK's
    expect(option.id).toBe('country-fr')
  })

  it('e2e: a test id on the error of a field (#2746)', async () => {
    const wrapper = await mount(() => h(Field, { invalid: true }, () => [
      h(FieldLabel, () => 'Email'),
      h(FieldControl, { 'data-testid': 'email' }, { render: ({ props }: any) => h('input', props) }),
      h(FieldError, { 'data-testid': 'email-error', 'match': true }, () => 'Required')
    ]))

    const error = wrapper.find('[data-testid="email-error"]')
    expect(error.attributes('data-slot')).toBe('field-error')
    expect(error.text()).toBe('Required')
    // The control stays described by the error, with the error's own id
    expect(wrapper.find('[data-testid="email"]').attributes('aria-describedby')).toBe(error.attributes('id'))
  })

  it('tour: a step targets a tab by its data-tour', async () => {
    const tour = useTour([{ target: '[data-tour="settings"]' }])
    await mount(() => h(Tabs, { defaultValue: 'general' }, () => [
      h(TabsList, () => [
        h(TabsTab, { value: 'general' }, () => 'General'),
        h(TabsTab, { 'value': 'settings', 'data-tour': 'settings' }, () => 'Settings')
      ])
    ]), { body: true })

    tour.start()
    await nextTick()
    expect(tour.reference.value).toBe(find('[data-tour="settings"]'))
    expect((tour.reference.value as HTMLElement).getAttribute('role')).toBe('tab')
  })

  it('session replay: Sentry masks the input element, not its wrapper', async () => {
    const wrapper = await mount(() => h(InputGroup, () => h(Input, { 'data-sentry-mask': '', 'placeholder': 'Card number' })))

    expect(wrapper.find('input').attributes()).toHaveProperty('data-sentry-mask')
    expect(wrapper.find('[data-slot="input-group"]').attributes()).not.toHaveProperty('data-sentry-mask')
  })

  it('analytics: a tracking attribute on a menu item', async () => {
    await mount(() => h(Menu, { defaultOpen: true }, () => [
      h(MenuTrigger, () => 'Actions'),
      h(MenuContent, () => [
        h(MenuItem, { 'data-track': 'export-csv' }, () => 'Export CSV')
      ])
    ]), { body: true })

    const item = find('[data-track="export-csv"]')!
    expect(item.getAttribute('role')).toBe('menuitem')
    expect(item.dataset.slot).toBe('menu-item')
  })

  it('visual builder: an id of the builder on each element of a card', async () => {
    const wrapper = await mount(() => h(Card, { 'data-builder-id': 'card-1' }, () => [
      h(CardHeader, { 'data-builder-id': 'card-1.header' }, () => h(CardTitle, { 'data-builder-id': 'card-1.title' }, () => 'Plan')),
      h(CardBody, { 'data-builder-id': 'card-1.body' }, () => 'Body')
    ]))

    const ids = wrapper.findAll('[data-builder-id]').map(element => [element.attributes('data-builder-id'), element.attributes('data-slot')])
    expect(ids).toEqual([['card-1', 'card'], ['card-1.header', 'card-header'], ['card-1.title', 'card-title'], ['card-1.body', 'card-body']])
  })

  it('aria and ids: a tab id of the app, with its panel labelled by it', async () => {
    const wrapper = await mount(() => h(Tabs, { defaultValue: 'a' }, () => [
      h(TabsList, () => h(TabsTab, { value: 'a', id: 'billing-tab' }, () => 'Billing')),
      h(TabsPanel, { value: 'a' }, () => 'Panel')
    ]))

    expect(wrapper.find('[role="tab"]').attributes('id')).toBe('billing-tab')
    expect(wrapper.find('[role="tabpanel"]').attributes('aria-labelledby')).toBe('billing-tab')
  })

  it('aria: a slider thumb named by the app (#6782)', async () => {
    const wrapper = await mount(() => h(Slider, { defaultValue: 20 }, () => h(SliderControl, () => [h(SliderTrack), h(SliderThumb, { 'aria-label': 'Volume', 'data-testid': 'volume' })])))

    expect(wrapper.find('[data-testid="volume"]').attributes('data-slot')).toBe('slider-thumb')
    expect(wrapper.find('input[type="range"]').attributes('aria-label')).toBe('Volume')
  })

  it('links: rel on a pagination link (#5869)', async () => {
    const wrapper = await mount(() => h(Pagination, { total: 50, defaultPage: 1 }, () => h(PaginationList, () => h(PaginationItem, () => h(PaginationLink, { page: 2, href: '/page/2', rel: 'nofollow' }, () => '2')))))

    expect(wrapper.find('a[href="/page/2"]').attributes('rel')).toBe('nofollow')
  })

  it('assembled: a menu item and a navigation link take data-* from their item', async () => {
    await mount(() => h(UMenu, { defaultOpen: true, items: [{ 'label': 'Export', 'data-track': 'export' }] as any }, () => h('button', 'Open')), { body: true })
    expect(find('[data-track="export"]')?.getAttribute('role')).toBe('menuitem')

    const nav = await mount(() => h(UNavigationMenu, { 'aria-label': 'Footer', 'items': [{ 'label': 'Docs', 'to': '/docs', 'data-track': 'docs' }] as any }))
    expect(nav.find('nav').attributes('aria-label')).toBe('Footer')
    expect(nav.find('[data-track="docs"]').attributes('href')).toBe('/docs')
  })
})

// What the assembled components drop today. Each fails on purpose: once one passes, turn it into `it`.
describe('gaps', () => {
  it.fails('UTabs passes data-* from an item to its tab', async () => {
    const wrapper = await mount(() => h(UTabs, { items: [{ 'label': 'Settings', 'value': 'settings', 'data-tour': 'settings' }] as any }))
    expect(wrapper.find('[data-tour="settings"]').exists()).toBe(true)
  })

  it.fails('USelect passes data-* from an item to its option', async () => {
    await mount(() => h(USelect, { defaultOpen: true, items: [{ 'label': 'France', 'value': 'fr', 'data-testid': 'country-fr' }] as any }), { body: true })
    expect(find('[data-testid="country-fr"]')).not.toBeNull()
  })

  it.fails('USelect passes attributes from `input` to its search field', async () => {
    await mount(() => h(USelect, { defaultOpen: true, input: { 'data-testid': 'country-search' } as any, items: ['fr'] }), { body: true })
    expect(find('[data-testid="country-search"]')).not.toBeNull()
  })
})
