import { describe, it, expect, afterEach, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { defineComponent, h, nextTick } from 'vue'
import { createTriggerMenuController } from '@ui-sdk/vue/trigger-menu'
import { useTour } from '../../src/runtime/composables/useTour'
import type { MenuItem as MenuItemData, MenuActionItem, MenuProps } from '../../src/runtime/components/Menu.vue'
import type { TabsItem, TabsProps } from '../../src/runtime/components/Tabs.vue'
import type { ToolbarItem, ToolbarButtonItem, ToolbarProps } from '../../src/runtime/components/Toolbar.vue'
import type { TimelineItem, TimelineProps } from '../../src/runtime/components/Timeline.vue'
import type { AccordionItem, AccordionProps } from '../../src/runtime/components/Accordion.vue'
import type { AutocompleteItem, AutocompleteItemObject, AutocompleteProps } from '../../src/runtime/components/Autocomplete.vue'
import type { BreadcrumbItem, BreadcrumbProps } from '../../src/runtime/components/Breadcrumb.vue'
import type { CheckboxGroupItem, CheckboxGroupProps } from '../../src/runtime/components/CheckboxGroup.vue'
import type { ComboboxItem, ComboboxItemObject, ComboboxProps } from '../../src/runtime/components/Combobox.vue'
import type { CommandItem, CommandActionItem, CommandProps } from '../../src/runtime/components/Command.vue'
import type { EditorToolbarItem, EditorToolbarMenuItem, EditorToolbarProps } from '../../src/runtime/components/EditorToolbar.vue'
import type { ListboxItem, ListboxItemObject, ListboxProps } from '../../src/runtime/components/Listbox.vue'
import type { NavigationMenuItem, NavigationMenuLinkItem, NavigationMenuProps } from '../../src/runtime/components/NavigationMenu.vue'
import type { RadioGroupItem, RadioGroupProps } from '../../src/runtime/components/RadioGroup.vue'
import type { SegmentedControlItem, SegmentedControlProps } from '../../src/runtime/components/SegmentedControl.vue'
import type { ToggleGroupItem, ToggleGroupProps } from '../../src/runtime/components/ToggleGroup.vue'
import type { TreeItem, TreeProps } from '../../src/runtime/components/Tree.vue'
import type { TriggerMenuItem, TriggerMenuItemObject, TriggerMenuTrigger } from '../../src/runtime/components/TriggerMenu.vue'
import type { SelectItem as SelectItemData, SelectItemObject, SelectInputProps, SelectProps } from '../../src/runtime/components/Select.vue'
import UTabs from '../../src/runtime/components/Tabs.vue'
import USelect from '../../src/runtime/components/Select.vue'
import UMenu from '../../src/runtime/components/Menu.vue'
import UNavigationMenu from '../../src/runtime/components/NavigationMenu.vue'
import UCombobox from '../../src/runtime/components/Combobox.vue'
import UListbox from '../../src/runtime/components/Listbox.vue'
import UAutocomplete from '../../src/runtime/components/Autocomplete.vue'
import URadioGroup from '../../src/runtime/components/RadioGroup.vue'
import UCheckboxGroup from '../../src/runtime/components/CheckboxGroup.vue'
import UAccordion from '../../src/runtime/components/Accordion.vue'
import UTree from '../../src/runtime/components/Tree.vue'
import UNavigationAccordion from '../../src/runtime/components/NavigationAccordion.vue'
import UBreadcrumb from '../../src/runtime/components/Breadcrumb.vue'
import UCommand from '../../src/runtime/components/Command.vue'
import UTriggerMenu from '../../src/runtime/components/TriggerMenu.vue'
import UToggleGroup from '../../src/runtime/components/ToggleGroup.vue'
import USegmentedControl from '../../src/runtime/components/SegmentedControl.vue'
import UToolbar from '../../src/runtime/components/Toolbar.vue'
import UTimeline from '../../src/runtime/components/Timeline.vue'
import UCarousel from '../../src/runtime/components/Carousel.vue'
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
// sets on a part lands on that element. The assembled components take them from their items.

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

// The `aria-*` and `data-*` of an item go to the element its `class` goes to, on every component with items.
describe('item attributes', () => {
  const plain = { 'label': 'Plain', 'value': 'plain', 'data-track': 'plain', 'aria-keyshortcuts': 'P' }
  const link = { 'label': 'Link', 'value': 'link', 'to': '/link', 'data-track': 'link' }
  const parent = { 'label': 'Parent', 'value': 'parent', 'data-track': 'parent', 'children': [{ label: 'Child', value: 'child', to: '/child' }] }
  const slot = (selector: string) => [...document.querySelectorAll<HTMLElement>('[data-track]')].map(element => [element.dataset.track, element.dataset.slot]).filter(([, slot]) => !selector || slot?.startsWith(selector))

  it.each([
    ['UTabs', UTabs, { items: [plain, link] }, [['plain', 'tabs-tab'], ['link', 'tabs-tab']]],
    ['USelect', USelect, { defaultOpen: true, items: [plain, { 'label': 'Other', 'value': 'other', 'data-track': 'other' }] }, [['plain', 'select-item'], ['other', 'select-item']]],
    ['UCombobox', UCombobox, { defaultOpen: true, items: [plain] }, [['plain', 'combobox-item']]],
    ['UListbox', UListbox, { items: [plain] }, [['plain', 'listbox-item']]],
    ['UAutocomplete', UAutocomplete, { defaultOpen: true, defaultValue: '', items: [plain, link] }, [['plain', 'autocomplete-item'], ['link', 'autocomplete-item']]],
    ['UAccordion', UAccordion, { items: [plain] }, [['plain', 'accordion-item']]],
    ['UNavigationMenu', UNavigationMenu, { items: [plain, link, parent] }, [['plain', 'navigation-menu-link'], ['link', 'navigation-menu-link'], ['parent', 'navigation-menu-trigger']]],
    ['UNavigationAccordion', UNavigationAccordion, { items: [plain, link, parent] }, [['plain', 'navigation-accordion-link'], ['link', 'navigation-accordion-link'], ['parent', 'accordion-trigger']]],
    ['UBreadcrumb', UBreadcrumb, { items: [plain, link] }, [['plain', 'breadcrumb-link'], ['link', 'breadcrumb-link']]],
    ['UCommand', UCommand, { items: [plain, link] }, [['plain', 'command-item'], ['link', 'command-item']]],
    ['UToggleGroup', UToggleGroup, { items: [plain] }, [['plain', 'toggle']]],
    ['USegmentedControl', USegmentedControl, { items: [plain] }, [['plain', 'segmented-control-item']]],
    ['UTimeline', UTimeline, { items: [plain] }, [['plain', 'timeline-item']]],
    ['UCarousel', UCarousel, { items: [plain] }, [['plain', 'carousel-item']]]
  ])('%s', async (_, component: any, props: any, expected) => {
    await mount(() => h(component, props), { body: true })
    expect(slot('')).toEqual(expected)
    expect(find('[data-track="plain"]')?.getAttribute('aria-keyshortcuts')).toBe('P')
  })

  // A radio or a checkbox is the control of its row: its `aria-*` name and describe it, its `data-*` stay on the row
  it.each([
    ['URadioGroup', URadioGroup, 'radio'],
    ['UCheckboxGroup', UCheckboxGroup, 'checkbox']
  ])('%s puts data-* on the row and aria-* on the control', async (_, component: any, role) => {
    await mount(() => h(component, { items: [{ ...plain, 'aria-label': 'Plain option' }] }), { body: true })
    const row = find('[data-track="plain"]')!
    expect(row.dataset.slot).toBe('field')
    expect(row.getAttribute('aria-keyshortcuts')).toBeNull()
    expect(row.getAttribute('aria-label')).toBeNull()
    const control = row.querySelector(`[role="${role}"]`)!
    expect(control.getAttribute('aria-keyshortcuts')).toBe('P')
    expect(control.getAttribute('aria-label')).toBe('Plain option')
    expect(control.getAttribute('data-track')).toBeNull()
  })

  // A tree item's label is inside its treeitem, which takes the focus: its `aria-*` go there, its `data-*` and `class` stay on the label
  // `aria-label` stays on the label, which names the treeitem through its `aria-labelledby`
  it('UTree puts data-* on the label and aria-* on the treeitem', async () => {
    await mount(() => h(UTree, { items: [{ ...plain, 'aria-label': 'Plain item' }, link] }), { body: true })
    expect(slot('')).toEqual([['plain', 'tree-label'], ['link', 'tree-label']])
    const label = find('[data-track="plain"]')!
    expect(label.getAttribute('aria-keyshortcuts')).toBeNull()
    expect(label.getAttribute('aria-label')).toBe('Plain item')
    const treeitem = label.closest('[role="treeitem"]')!
    expect(treeitem.getAttribute('aria-keyshortcuts')).toBe('P')
    expect(treeitem.getAttribute('aria-labelledby')).toBe(label.id)
    expect(treeitem.getAttribute('data-track')).toBeNull()
  })

  it('UToolbar', async () => {
    const items = [
      plain,
      { ...plain, 'data-track': 'toggle', 'type': 'toggle' },
      { ...plain, 'data-track': 'link', 'to': '/link' },
      { 'type': 'group', 'label': 'Group', 'data-track': 'group', 'items': [{ ...plain, 'data-track': 'inner' }] },
      { 'type': 'separator', 'data-track': 'separator' },
      { ...plain, 'data-track': 'slotted', 'slot': 'custom' }
    ]
    await mount(() => h(UToolbar, { 'aria-label': 'Format', items } as any, { custom: () => h('button', 'Custom') }), { body: true })
    expect(slot('')).toEqual([['plain', 'toolbar-button'], ['toggle', 'toggle'], ['link', 'toolbar-link'], ['group', 'toolbar-group'], ['inner', 'toolbar-button'], ['separator', 'toolbar-separator'], ['slotted', 'toolbar-button']])
    expect(find('[data-track="slotted"]')?.getAttribute('aria-keyshortcuts')).toBe('P')
  })

  it('UMenu', async () => {
    await mount(() => h(UMenu, { defaultOpen: true, items: [plain, link] as any }, () => h('button', 'Open')), { body: true })
    expect(slot('')).toEqual([['plain', 'menu-item'], ['link', 'menu-item']])
  })

  it('UTriggerMenu', async () => {
    const controller = createTriggerMenuController()
    await mount(() => h(UTriggerMenu, { 'controller': controller, 'triggers': [{ char: '/', items: [plain] }], 'aria-label': 'Message' } as any), { body: true })
    controller.focus()
    controller.open({ trigger: '/' })
    await vi.waitFor(() => expect(find('[data-track="plain"]')).not.toBeNull())
    expect(slot('')).toEqual([['plain', 'trigger-menu-item']])
  })
})

it('types aria-* and data-* on items and search fields', () => {
  const menu: MenuItemData[] = [{ 'label': 'Export', 'data-track': 'export', 'aria-keyshortcuts': 'E' }]
  const tabs: TabsItem[] = [{ 'label': 'Settings', 'data-tour': 'settings' }]
  const toolbar: ToolbarItem[] = [{ 'type': 'group', 'data-track': 'format', 'items': [{ 'icon': 'i-lucide-bold', 'data-track': 'bold' }] }, { 'type': 'separator', 'data-track': 'separator' }]
  const timeline: TimelineItem[] = [{ 'title': 'Shipped', 'data-track': 'shipped' }]
  const select: SelectItemData[] = [{ 'label': 'France', 'value': 'fr', 'data-testid': 'country-fr' }]
  const input: SelectInputProps = { 'placeholder': 'Search', 'data-testid': 'search', 'enterKeyHint': 'search' }
  expect([menu, tabs, toolbar, timeline, select, input]).toHaveLength(6)
})

// An `interface` has no index signature: items typed by one still fit, and a typo is still refused
it('takes items typed by an interface', () => {
  interface Row { label: string, value: string, class?: string }
  const rows: Row[] = [{ label: 'One', value: 'one' }]
  const fits = <T>(items: T[]) => items
  // The union item types take them as they are
  const lists = [
    fits<AutocompleteItem>(rows), fits<CheckboxGroupItem>(rows), fits<ComboboxItem>(rows), fits<CommandItem>(rows),
    fits<EditorToolbarItem>(rows), fits<ListboxItem>(rows), fits<MenuItemData>(rows), fits<NavigationMenuItem>(rows),
    fits<RadioGroupItem>(rows), fits<SegmentedControlItem>(rows), fits<SelectItemData>(rows), fits<ToolbarItem>(rows),
    fits<TriggerMenuItem>(rows)
  ]
  // Every component takes them in its `items`
  const props: [
    AccordionProps<Row>, AutocompleteProps<Row[]>, BreadcrumbProps<Row>, CheckboxGroupProps<Row>, ComboboxProps<Row[]>,
    CommandProps<Row[]>, EditorToolbarProps<Row[]>, ListboxProps<Row[]>, MenuProps<Row[]>, NavigationMenuProps<Row>,
    RadioGroupProps<Row>, SegmentedControlProps<Row>, SelectProps<Row[]>, TabsProps<Row>, TimelineProps<Row>,
    ToggleGroupProps<Row>, ToolbarProps<Row[]>, TreeProps<Row>, TriggerMenuTrigger
  ] = [
    { items: rows }, { items: rows }, { items: rows }, { items: rows }, { items: rows },
    { items: rows }, { items: rows, editor: {} as EditorToolbarProps['editor'] }, { items: rows }, { items: rows }, { items: rows },
    { items: rows }, { items: rows }, { items: rows }, { items: rows }, { items: rows },
    { items: rows }, { items: rows }, { items: rows }, { char: '/', items: rows }
  ]
  // @ts-expect-error a typo in an item is refused
  const typo: TabsItem[] = [{ lable: 'One' }]
  expect([lists, props, typo]).toHaveLength(3)
})

// The item types stay extendable by an `interface`, and the extended items fit too
it('keeps item types extendable', () => {
  interface MyAccordion extends AccordionItem { extra?: string }
  interface MyAutocomplete extends AutocompleteItemObject { extra?: string }
  interface MyBreadcrumb extends BreadcrumbItem { extra?: string }
  interface MyCombobox extends ComboboxItemObject { extra?: string }
  interface MyCommand extends CommandActionItem { extra?: string }
  interface MyEditorToolbar extends EditorToolbarMenuItem { extra?: string }
  interface MyListbox extends ListboxItemObject { extra?: string }
  interface MyMenu extends MenuActionItem { extra?: string }
  interface MyNavigationMenu extends NavigationMenuLinkItem { extra?: string }
  interface MySelect extends SelectItemObject { extra?: string }
  interface MyTab extends TabsItem { extra?: string }
  interface MyTimeline extends TimelineItem { extra?: string }
  interface MyToggle extends ToggleGroupItem { extra?: string }
  interface MyToolbar extends ToolbarButtonItem { extra?: string }
  interface MyTree extends TreeItem { extra?: string }
  interface MyTrigger extends TriggerMenuItemObject { extra?: string }
  const fits = <T>(items: T[]) => items
  const lists = [
    fits<AccordionItem>([] as MyAccordion[]), fits<AutocompleteItem>([] as MyAutocomplete[]), fits<BreadcrumbItem>([] as MyBreadcrumb[]),
    fits<ComboboxItem>([] as MyCombobox[]), fits<CommandItem>([] as MyCommand[]), fits<EditorToolbarItem>([] as MyEditorToolbar[]),
    fits<ListboxItem>([] as MyListbox[]), fits<MenuItemData>([] as MyMenu[]), fits<NavigationMenuItem>([] as MyNavigationMenu[]),
    fits<SelectItemData>([] as MySelect[]), fits<TabsItem>([] as MyTab[]), fits<TimelineItem>([] as MyTimeline[]),
    fits<ToggleGroupItem>([] as MyToggle[]), fits<ToolbarItem>([] as MyToolbar[]), fits<TreeItem>([] as MyTree[]),
    fits<TriggerMenuItem>([] as MyTrigger[])
  ]
  expect(lists).toHaveLength(16)
})

describe('search field attributes', () => {
  it.each([
    ['USelect', USelect, { defaultOpen: true, input: { 'data-testid': 'search', 'enterKeyHint': 'search' }, items: ['fr'] }],
    ['UCombobox', UCombobox, { defaultOpen: true, inputInContent: { 'data-testid': 'search', 'enterKeyHint': 'search' }, items: ['fr'] }],
    ['UCommand', UCommand, { input: { 'data-testid': 'search', 'enterKeyHint': 'search' }, items: ['fr'] }]
  ])('%s passes them to its search field', async (_, component: any, props: any) => {
    await mount(() => h(component, props), { body: true })
    const input = find('[data-testid="search"]')!
    expect(input.tagName).toBe('INPUT')
    expect(input.getAttribute('enterkeyhint')).toBe('search')
    expect(input.getAttribute('icon')).toBeNull()
  })
})
