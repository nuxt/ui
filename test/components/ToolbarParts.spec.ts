import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UToolbar from '../../src/runtime/components/Toolbar.vue'
import UToggle from '../../src/runtime/components/Toggle.vue'
import { Toolbar, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarGroup, ToolbarSeparator, unstyled } from '../../src/runtime/parts/toolbar'
import { expectSameClasses } from '../utils/parts'

describe('Toolbar parts', () => {
  // An input between the buttons, which `UToolbar` can't render
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Toolbar, { 'aria-label': 'Formatting', ...props.root }, () => [
      h(ToolbarButton, { 'icon': 'i-lucide-undo', 'aria-label': 'Undo' }),
      h(ToolbarSeparator),
      h(ToolbarGroup, { 'aria-label': 'Marks' }, () => [
        h(UToggle, { 'icon': 'i-lucide-bold', 'aria-label': 'Bold', 'defaultPressed': true })
      ]),
      h(ToolbarSeparator),
      h(ToolbarInput, null, { render: ({ props: part }: any) => h('input', { ...part, 'aria-label': 'Font size', 'value': '14' }) }),
      h(ToolbarLink, { href: 'https://ui.nuxt.com', label: 'Docs' })
    ])
  })

  const items = [
    { 'icon': 'i-lucide-undo', 'aria-label': 'Undo' },
    { type: 'separator' as const },
    { type: 'group' as const, label: 'Marks', items: [{ 'type': 'toggle' as const, 'icon': 'i-lucide-bold', 'aria-label': 'Bold', 'defaultPressed': true }] },
    { label: 'Docs', href: 'https://ui.nuxt.com' }
  ]

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="toolbar"][role="toolbar"] > input[data-slot="toolbar-input"]').exists()).toBe(true)
    // One tab stop for the buttons, the toggle, the input and the link
    expect(wrapper.findAll('[tabindex="0"]')).toHaveLength(1)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a vertical orientation', { orientation: 'vertical' }]
  ])('gives each part the classes UToolbar gives it, with %s', async (_name, root) => {
    const parts = await mountSuspended(Composed, { props: { root } })
    const toolbar = await mountSuspended(UToolbar, { props: { items, 'aria-label': 'Formatting', ...root } as any })

    expectSameClasses(parts, toolbar, ['toolbar', 'toolbar-button', 'toolbar-separator', 'toolbar-group', 'toggle', 'toolbar-link'])
  })

  it('calls the slots of a button part with the state of the part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Toolbar, { 'aria-label': 'Formatting', 'orientation': 'vertical' }, () => h(ToolbarGroup, { 'aria-label': 'Marks', 'disabled': true }, () => h(ToolbarButton, null, {
        default: ({ state }: { state: { disabled: boolean, orientation: string } }) => `${state.disabled} ${state.orientation}`
      })))
    }))

    expect(wrapper.find('[data-slot="toolbar-button"]').text()).toBe('true vertical')
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Toolbar, { 'class': 'w-96', 'ui': { separator: 'bg-accented' }, 'aria-label': 'Formatting' }, () => [
        h(ToolbarButton, { label: 'Undo', class: 'px-6' }),
        h(ToolbarSeparator)
      ])
    }))

    expect(wrapper.find('[data-slot="toolbar"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="toolbar-button"]').classes()).toContain('px-6')
    expect(wrapper.find('[data-slot="toolbar-separator"]').classes()).toContain('bg-accented')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, { 'aria-label': 'Formatting' }, () => h(unstyled.Button, null, () => 'Undo'))
    }))

    expect(wrapper.find('[data-slot="toolbar"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="toolbar-button"]').attributes('class')).toBeUndefined()
  })

  it('types the root with the options of UI SDK, and a button with its UI SDK props and the props of the Button', () => {
    type RootProps = ComponentProps<typeof Toolbar>

    expectTypeOf<RootProps>().toHaveProperty('orientation')
    expectTypeOf<RootProps>().toHaveProperty('loop')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof ToolbarButton>>().toHaveProperty('focusableWhenDisabled')
    expectTypeOf<ComponentProps<typeof ToolbarButton>>().toHaveProperty('icon')
  })
})
