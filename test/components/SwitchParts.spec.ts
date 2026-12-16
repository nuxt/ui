import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import USwitch from '../../src/runtime/components/Switch.vue'
import { SwitchField, Switch, SwitchThumb, SwitchLabel, SwitchDescription, SwitchContainer, SwitchWrapper, SwitchIcon, unstyled } from '../../src/runtime/parts/switch'

describe('Switch parts', () => {
  // The label before the switch, which `USwitch` doesn't render
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(SwitchField, props.root, () => [
      h(SwitchWrapper, null, () => [
        h(SwitchLabel, null, () => 'Wi-Fi'),
        h(SwitchDescription, null, () => 'Join known networks.')
      ]),
      h(SwitchContainer, null, () => h(Switch, null, () => h(SwitchThumb, null, () => h(SwitchIcon, { name: 'i-lucide-wifi', checked: true }))))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="field"] > [data-slot="switch-wrapper"] + [data-slot="switch-container"] > [data-slot="switch"] > [data-slot="switch-thumb"] > [data-slot="switch-icon"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes USwitch gives it', async () => {
    const parts = await mountSuspended(Composed)
    const switchComponent = await mountSuspended(USwitch, { props: { label: 'Wi-Fi', description: 'Join known networks.', checkedIcon: 'i-lucide-wifi' } })

    for (const slot of ['field', 'switch-container', 'switch', 'switch-thumb', 'switch-icon', 'switch-wrapper', 'field-label', 'field-description']) {
      expect(classes(parts, slot), slot).toEqual(classes(switchComponent, slot))
    }
  })

  it('is named by its label and toggles', async () => {
    const wrapper = await mountSuspended(Composed)
    const control = wrapper.find('[data-slot="switch"]')

    expect(control.attributes('aria-labelledby')).toBe(wrapper.find('[data-slot="field-label"]').attributes('id'))
    await control.trigger('click')
    expect(control.attributes('aria-checked')).toBe('true')
  })

  it('takes the variants, `ui` and `class` on the root', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { variant: 'card', class: 'w-64', ui: { thumb: 'shadow-none' } } } })

    const field = wrapper.find('[data-slot="field"]')
    expect(field.classes()).toContain('w-64')
    expect(field.classes()).toContain('border')
    expect(wrapper.find('[data-slot="switch-thumb"]').classes()).toContain('shadow-none')
  })

  it('exports the unstyled parts', () => {
    expect(Object.keys(unstyled)).toEqual(['Field', 'Root', 'Thumb', 'Label', 'Description'])
  })
})
