import { describe, it, expect, expectTypeOf, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h, ref } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UToggleGroup from '../../src/runtime/components/ToggleGroup.vue'
import UToggle from '../../src/runtime/components/Toggle.vue'
import { ToggleGroup, Toggle, ToggleIcon, unstyled } from '../../src/runtime/parts/toggle'

describe('Toggle parts', () => {
  const values = ['left', 'center', 'right']

  // A separator between the toggles, which `UToggleGroup` can't render
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(ToggleGroup, { 'aria-label': 'Alignment', 'defaultValue': ['center'], ...props.root }, () => [
      h(Toggle, { 'value': 'left', 'icon': 'i-lucide-align-left', 'aria-label': 'Left' }),
      h('hr', { 'data-separator': '' }),
      h(Toggle, { 'value': 'center', 'icon': 'i-lucide-align-center', 'aria-label': 'Center' }),
      h(Toggle, { 'value': 'right', 'icon': 'i-lucide-align-right', 'aria-label': 'Right', 'color': 'primary' })
    ])
  })

  const items = values.map(value => ({ value, 'icon': `i-lucide-align-${value}`, 'aria-label': value }))
  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, selector: string) => wrapper.find(selector).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="toggle-group"][role="group"] > [data-separator]').exists()).toBe(true)
    expect(wrapper.findAll('button[data-slot="toggle"]').map(button => button.attributes('aria-pressed'))).toEqual(['false', 'true', 'false'])
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UToggleGroup gives it', async () => {
    for (const root of [{}, { attached: true, variant: 'outline' }]) {
      const parts = await mountSuspended(Composed, { props: { root: 'attached' in root ? { buttonGroup: 'horizontal' } : {} } })
      const group = await mountSuspended(UToggleGroup, { props: { items, defaultValue: ['center'], ...root } as any })

      expect(classes(parts, '[data-slot="toggle-group"]')).toEqual(classes(group, '[data-slot="toggle-group"]'))
      if (!('attached' in root)) {
        expect(classes(parts, '[aria-pressed="true"]')).toEqual(classes(group, '[aria-pressed="true"]'))
        expect(classes(parts, '[aria-pressed="false"]')).toEqual(classes(group, '[aria-pressed="false"]'))
      }
    }
  })

  it('presses a toggle and moves the value', async () => {
    const wrapper = await mountSuspended(Composed)
    const buttons = wrapper.findAll('button')

    await buttons[0]!.trigger('click')
    expect(buttons.map(button => button.attributes('aria-pressed'))).toEqual(['true', 'false', 'false'])
  })

  it('takes a UToggle as a toggle of the group', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(ToggleGroup, { 'aria-label': 'Marks', 'multiple': true }, () => values.map(value => h(UToggle, { value, label: value })))
    }))
    const buttons = wrapper.findAll('button')

    await buttons[0]!.trigger('click')
    await buttons[2]!.trigger('click')
    expect(buttons.map(button => button.attributes('aria-pressed'))).toEqual(['true', 'false', 'true'])
  })

  it('renders a toggle outside a group like UToggle, with its icon', async () => {
    const alone = await mountSuspended(defineComponent({
      setup: () => () => h(Toggle, { 'square': true, 'aria-label': 'Star' }, () => h(ToggleIcon, () => '*'))
    }))
    const toggle = await mountSuspended(UToggle, { props: { 'square': true, 'aria-label': 'Star' } as any })
    const button = alone.find('button[data-slot="toggle"]')

    expect(button.classes().sort()).toEqual(toggle.find('button').classes().sort())
    expect(alone.find('[data-slot="toggle-icon"]').classes()).toEqual(['inline-flex', 'shrink-0', 'size-(--ui-control-icon-size)', '*:size-full'])

    await button.trigger('click')
    expect(button.attributes('aria-pressed')).toBe('true')
  })

  it('passes `v-model:pressed` and `@pressed-change` of a toggle outside a group to UI SDK', async () => {
    const pressed = ref(false)
    const onPressedChange = vi.fn()
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Toggle, { 'pressed': pressed.value, 'onUpdate:pressed': (value: boolean) => { pressed.value = value }, onPressedChange, 'label': 'Bold' })
    }))

    await wrapper.find('button').trigger('click')
    expect(pressed.value).toBe(true)
    expect(onPressedChange).toHaveBeenCalledWith(true, expect.anything())
    expect(wrapper.find('button').attributes('aria-pressed')).toBe('true')
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(ToggleGroup, { 'class': 'w-96', 'ui': { toggle: 'rounded-full' }, 'aria-label': 'Marks' }, () => h(Toggle, { value: 'bold', label: 'Bold', class: 'px-6' }))
    }))

    expect(wrapper.find('[data-slot="toggle-group"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="toggle"]').classes()).toEqual(expect.arrayContaining(['rounded-full', 'px-6']))
  })

  it('renders the icon of UI SDK at the icon size of a Button, mirrored in RTL with mirror', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(ToggleGroup, { 'aria-label': 'Marks', 'defaultValue': ['bold'] }, () => h(Toggle, { 'value': 'bold', 'aria-label': 'Bold' }, () => h(ToggleIcon, { class: 'size-4', mirror: true }, () => 'B')))
    }))

    expect(wrapper.find('[data-slot="toggle-icon"]').attributes()).toMatchObject({ 'class': 'inline-flex shrink-0 *:size-full size-4', 'data-mirror': '' })
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, { 'aria-label': 'Marks' }, () => h(unstyled.Toggle, { value: 'bold' }, () => 'Bold'))
    }))

    expect(wrapper.find('[data-slot="toggle-group"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="toggle"]').attributes('class')).toBeUndefined()
  })

  it('types the root with the options of UI SDK, and a toggle with its UI SDK props and the props of the Button', () => {
    type RootProps = ComponentProps<typeof ToggleGroup>

    expectTypeOf<RootProps>().toHaveProperty('multiple')
    expectTypeOf<RootProps>().toHaveProperty('deselectable')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof Toggle>>().toHaveProperty('value')
    expectTypeOf<ComponentProps<typeof Toggle>>().toHaveProperty('activeVariant')
  })
})
