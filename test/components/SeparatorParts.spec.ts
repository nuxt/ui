import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import USeparator from '../../src/runtime/components/Separator.vue'
import { Separator, SeparatorBorder, SeparatorContainer, SeparatorLabel, unstyled } from '../../src/runtime/parts/separator'

describe('Separator parts', () => {
  // A divider with a label and a count, which `USeparator` can't hold
  const Divider = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Separator, props.root, () => [
      h(SeparatorBorder),
      h(SeparatorContainer, () => [h(SeparatorLabel, () => 'Today'), h('span', '3')]),
      h(SeparatorBorder)
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Divider)

    expect(wrapper.find('[data-slot="separator"] > [data-slot="separator-container"] > [data-slot="separator-label"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="separator"]').attributes('role')).toBe('separator')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a size, a type and a color', { size: 'lg', type: 'dashed', color: 'primary' }],
    ['a vertical orientation', { orientation: 'vertical' }]
  ])('gives each part the classes USeparator gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Divider, { props: { root: variants } })
    const separator = await mountSuspended(USeparator, { props: { label: 'Today', ...variants } as any })

    for (const slot of ['separator', 'separator-border', 'separator-container', 'separator-label']) {
      expect(classes(parts, slot), slot).toEqual(classes(separator, slot))
    }
  })

  it('takes `ui`, `class` and `as` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Separator, { as: 'li', decorative: true, class: 'my-4', ui: { border: 'border-dashed' } }, () => h(SeparatorBorder, { class: 'opacity-50' }))
    }))

    const root = wrapper.find('[data-slot="separator"]')
    expect(root.element.tagName).toBe('LI')
    expect(root.attributes('role')).toBe('none')
    expect(root.classes()).toContain('my-4')
    expect(wrapper.find('[data-slot="separator-border"]').classes()).toEqual(expect.arrayContaining(['border-dashed', 'opacity-50']))
  })

  it('refuses a part outside its root', async () => {
    await expect(mountSuspended(defineComponent({ setup: () => () => h(SeparatorLabel, () => 'Today') }))).rejects.toThrow('<SeparatorLabel> must be used inside <Separator>.')
  })

  it('exports the part without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({ setup: () => () => h(unstyled.Root, { orientation: 'vertical' }) }))

    expect(wrapper.find('[data-slot="separator"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="separator"]').attributes('aria-orientation')).toBe('vertical')
  })

  it('types the root with the variants and the options of UI SDK', () => {
    type RootProps = ComponentProps<typeof Separator>

    expectTypeOf<RootProps['type']>().toEqualTypeOf<'solid' | 'dashed' | 'dotted' | undefined>()
    expectTypeOf<RootProps>().toHaveProperty('decorative')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<RootProps>().toHaveProperty('as')
  })
})
