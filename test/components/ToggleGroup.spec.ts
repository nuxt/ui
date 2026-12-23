import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ToggleGroup from '../../src/runtime/components/ToggleGroup.vue'
import type { ToggleGroupItem } from '../../src/runtime/components/ToggleGroup.vue'
import { createToggleGroupController } from '../../src/runtime/composables/controllers'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'

describe('ToggleGroup', () => {
  const items = [{
    'value': 'left',
    'icon': 'i-lucide-align-left',
    'aria-label': 'Align left'
  }, {
    'value': 'center',
    'icon': 'i-lucide-align-center',
    'aria-label': 'Align center'
  }, {
    'value': 'right',
    'icon': 'i-lucide-align-right',
    'aria-label': 'Align right',
    'disabled': true
  }]

  const props = { items }

  renderEach(ToggleGroup, [
    // Props
    ['with items', { props }],
    ['with labels', { props: { items: [{ label: 'Day' }, { label: 'Week' }, { label: 'Month' }] } }],
    ['with defaultValue', { props: { ...props, defaultValue: ['center'] } }],
    ['with modelValue', { props: { ...props, modelValue: ['center'] } }],
    ['with multiple', { props: { ...props, multiple: true, modelValue: ['left', 'center'] } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with orientation vertical', { props: { ...props, orientation: 'vertical' } }],
    ['with attached', { props: { ...props, attached: true, variant: 'outline' } }],
    ['with attached vertical', { props: { ...props, attached: true, variant: 'outline', orientation: 'vertical' } }],
    ['with color', { props: { ...props, color: 'primary' } }],
    ['with variant', { props: { ...props, variant: 'outline' } }],
    ['with activeColor', { props: { ...props, modelValue: ['center'], activeColor: 'neutral' } }],
    ['with activeVariant', { props: { ...props, modelValue: ['center'], activeVariant: 'solid' } }],
    ['with size', { props: { ...props, size: 'xl' } }],
    ['without values', { props: { items: [{ label: 'A' }, { label: 'B' }], modelValue: ['1'] } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'gap-2' } }],
    ['with ui', { props: { ...props, ui: { root: 'gap-2', toggle: 'rounded-full' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { props, slots: { trailing: () => 'Trailing slot' } }]
  ])

  it('presses a single item at a time', async () => {
    const wrapper = await mountSuspended(ToggleGroup, { props })
    const buttons = wrapper.findAll('button')

    await buttons[0]!.trigger('click')
    await buttons[1]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[['left']], [['center']]])
    expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'item-press' })
    expect(buttons.map(button => button.attributes('aria-pressed'))).toEqual(['false', 'true', 'false'])
  })

  it('unpresses the pressed item unless deselectable is false', async () => {
    const wrapper = await mountSuspended(ToggleGroup, { props: { ...props, defaultValue: ['left'] } })
    await wrapper.findAll('button')[0]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[[]]])

    const locked = await mountSuspended(ToggleGroup, { props: { ...props, defaultValue: ['left'], deselectable: false } })
    await locked.findAll('button')[0]!.trigger('click')
    expect(locked.emitted('update:modelValue')).toBeUndefined()
    expect(locked.findAll('button')[0]!.attributes('aria-pressed')).toBe('true')
  })

  it('skips a disabled item', async () => {
    const wrapper = await mountSuspended(ToggleGroup, { props })
    const disabled = wrapper.findAll('button')[2]!

    expect(disabled.attributes('aria-disabled')).toBe('true')
    await disabled.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('gives an item without a value its index', async () => {
    const wrapper = await mountSuspended(ToggleGroup, { props: { items: [{ label: 'A' }, { label: 'B' }] } })

    await wrapper.findAll('button')[1]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[['1']]])
  })

  it('keeps its value when the change is canceled', async () => {
    const wrapper = await mountSuspended(ToggleGroup, { props: { ...props, onValueChange: (_: string[], details: { cancel: () => void }) => details.cancel() } })

    await wrapper.findAll('button')[0]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.findAll('button')[0]!.attributes('aria-pressed')).toBe('false')
  })

  it('is changed from a controller', async () => {
    const controller = createToggleGroupController()
    const wrapper = await mountSuspended(ToggleGroup, { props: { ...props, multiple: true, controller } })

    controller.setValue(['left', 'center'])
    await flushPromises()
    expect(controller.getValue()).toEqual(['left', 'center'])
    expect(wrapper.emitted('update:modelValue')).toEqual([[['left', 'center']]])
    expect(wrapper.vm.controller).toBe(controller)
  })

  it('passes the pressed state to the slots', async () => {
    const wrapper = await mountSuspended(ToggleGroup, { props: { ...props, defaultValue: ['center'] }, slots: { default: ({ item, pressed }: any) => `${item.value}:${pressed}` } })

    expect(wrapper.findAll('button').map(button => button.text())).toEqual(['left:false', 'center:true', 'right:false'])
  })

  it('presses several items with multiple', async () => {
    const wrapper = await mountSuspended(ToggleGroup, { props: { ...props, multiple: true } })
    const buttons = wrapper.findAll('button')

    await buttons[0]!.trigger('click')
    await buttons[1]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[['left']], [['left', 'center']]])
    expect(buttons.map(button => button.attributes('aria-pressed'))).toEqual(['true', 'true', 'false'])
  })

  it('keeps the custom fields of an item off the element', async () => {
    const wrapper = await mountSuspended(ToggleGroup, { props: { items: [{ 'label': 'Bold', 'shortcut': 'B', 'aria-describedby': 'hint', 'data-id': '1' }] as ToggleGroupItem<{ shortcut: string }>[] } })
    const toggle = wrapper.find('[data-slot="toggle"]')

    expect(toggle.attributes('shortcut')).toBeUndefined()
    expect(toggle.attributes('aria-describedby')).toBe('hint')
    expect(toggle.attributes('data-id')).toBe('1')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ToggleGroup, { props: { ...props, defaultValue: ['center'] } })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value?.[0] !== 'center')
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotVars: { items },
        slotTemplate: `
        <UField name="value" label="Alignment">
          <UToggleGroup v-model="state.value" :items="items" />
        </UField>
        `
      })
      return { wrapper, buttons: wrapper.findAll('button') }
    }

    test('validate on change works', async () => {
      const { wrapper, buttons } = await createForm(['change'])

      await buttons[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')
      expect(wrapper.find('[role="group"]').attributes('aria-invalid')).toBe('true')

      await buttons[1]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input works', async () => {
      const { wrapper, buttons } = await createForm(['input'])

      await buttons[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await buttons[1]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('labels the group with the Field label', async () => {
      const { wrapper } = await createForm()
      const label = wrapper.find('label')

      expect(label.attributes('for')).toBeUndefined()
      expect(wrapper.find('[role="group"]').attributes('aria-labelledby')).toBe(label.attributes('id'))
    })
  })
})
