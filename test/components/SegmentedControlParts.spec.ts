import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import USegmentedControl from '../../src/runtime/components/SegmentedControl.vue'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem, SegmentedControlIcon, SegmentedControlLabel, unstyled } from '../../src/runtime/parts/segmented-control'

describe('SegmentedControl parts', () => {
  const items = [{ value: 'list', label: 'List', icon: 'i-lucide-list' }, { value: 'grid', label: 'Grid', icon: 'i-lucide-grid' }]

  // The DOM `USegmentedControl` renders, arranged by the app
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(SegmentedControl, { 'defaultValue': 'list', 'aria-label': 'View', ...props.root }, () => [
      h(SegmentedControlIndicator),
      ...items.map(item => h(SegmentedControlItem, { value: item.value }, () => [
        h(SegmentedControlIcon, { name: item.icon }),
        h(SegmentedControlLabel, null, () => item.label)
      ]))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.findAll('[data-slot="segmented-control"] > [data-slot="segmented-control-item"]')).toHaveLength(2)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes USegmentedControl gives it', async () => {
    const parts = await mountSuspended(Composed)
    const control = await mountSuspended(USegmentedControl, { props: { items, defaultValue: 'list' } })

    for (const slot of ['segmented-control', 'segmented-control-indicator', 'segmented-control-item', 'segmented-control-icon', 'segmented-control-label']) {
      expect(classes(parts, slot), slot).toEqual(classes(control, slot))
    }
  })

  it('checks an item', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.findAll('[role="radio"]')[1]!.trigger('click')
    expect(wrapper.findAll('[role="radio"]')[1]!.attributes('aria-checked')).toBe('true')
  })

  it('takes `ui` and `class` on the root', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { class: 'w-full', ui: { item: 'grow-0' } } } })

    expect(wrapper.find('[data-slot="segmented-control"]').classes()).toContain('w-full')
    expect(wrapper.find('[data-slot="segmented-control-item"]').classes()).toContain('grow-0')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, { 'aria-label': 'View' }, () => [h(unstyled.Indicator), h(unstyled.Item, { value: 'a' }, () => 'A')])
    }))

    expect(wrapper.find('[data-slot="segmented-control-item"]').attributes('class')).toBeUndefined()
  })

  it('types the root with the options of UI SDK and the variants of the theme', () => {
    type RootProps = ComponentProps<typeof SegmentedControl>

    expectTypeOf<RootProps>().toHaveProperty('loop')
    expectTypeOf<RootProps>().toHaveProperty('size')
    expectTypeOf<RootProps>().toHaveProperty('square')
    expectTypeOf<RootProps>().toHaveProperty('ui')
  })
})
