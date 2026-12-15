import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises, mount } from '@vue/test-utils'
import { createSSRApp, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createSegmentedControlController } from '@ui-sdk/vue/segmented-control'
import { renderEach } from '../component-render'
import SegmentedControl from '../../src/runtime/components/SegmentedControl.vue'
import type { SegmentedControlItem } from '../../src/runtime/components/SegmentedControl.vue'
import { UForm, UField, USegmentedControl } from '#components'

describe('SegmentedControl', () => {
  const items = [
    { value: 'list', label: 'List' },
    { value: 'grid', label: 'Grid' },
    { value: 'board', label: 'Board' }
  ]

  const props = { items, defaultValue: 'list' }

  renderEach(SegmentedControl, [
    ['with items', { props }],
    ['with string items', { props: { items: ['Day', 'Week', 'Month'] } }],
    ['with items without value', { props: { items: [{ label: 'One' }, { label: 'Two' }], defaultValue: '1' } }],
    ['with modelValue', { props: { items, modelValue: 'grid' } }],
    ['with icon', { props: { ...props, items: items.map(item => ({ ...item, icon: 'i-lucide-rocket' })) } }],
    ['with icon only', { props: { ...props, square: true, items: items.map(({ value, label }) => ({ 'value': value, 'icon': 'i-lucide-rocket', 'aria-label': label })) } }],
    ['with name', { props: { ...props, name: 'view' } }],
    ['with required', { props: { ...props, required: true } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with disabled item', { props: { ...props, items: [items[0]!, { ...items[1]!, disabled: true }, items[2]!] } }],
    ['with readOnly', { props: { ...props, readOnly: true } }],
    ['with orientation vertical', { props: { ...props, orientation: 'vertical' } }],
    ['with ariaLabel', { props, attrs: { 'aria-label': 'View' } }],
    ['with class', { props: { ...props, class: 'w-full' } }],
    ['with ui', { props: { ...props, ui: { indicator: 'shadow-none' } } }],
    ['with item class and ui', { props: { ...props, items: [{ ...items[0], class: 'grow-0', ui: { label: 'font-bold' } }] } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { props, slots: { trailing: () => 'Trailing slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(SegmentedControl, { props, attrs: { 'aria-label': 'View' } })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('renders a radio group with one radio per item', async () => {
    const wrapper = await mountSuspended(SegmentedControl, { props })

    expect(wrapper.find('[data-slot="segmented-control"]').attributes('role')).toBe('radiogroup')
    expect(wrapper.findAll('[role="radio"]')).toHaveLength(3)
    expect(wrapper.find('[role="radio"][data-checked]').text()).toBe('List')
  })

  it('names an icon only item with its aria-label', async () => {
    const wrapper = await mountSuspended(SegmentedControl, { props: { items: [{ 'value': 'list', 'icon': 'i-lucide-list', 'aria-label': 'List' }] } })

    expect(wrapper.find('[role="radio"]').attributes('aria-label')).toBe('List')
  })

  it('renders the indicator once on the server', async () => {
    const html = await renderToString(createSSRApp({ render: () => h(SegmentedControl, props) }))

    expect(html.match(/data-slot="segmented-control-indicator"/g)).toHaveLength(1)
  })

  it('passes the item and its state to the slots', async () => {
    const wrapper = await mountSuspended(SegmentedControl, {
      props: { items: [{ value: 'a', label: 'A', count: 3 }] as SegmentedControlItem<{ count: number }>[], defaultValue: 'a' },
      slots: { default: ({ item, index, checked }: any) => `${item.label} ${item.count} ${index} ${checked}` }
    })

    expect(wrapper.find('[data-slot="segmented-control-label"]').text()).toBe('A 3 0 true')
  })

  it('passes the item state to the slots', async () => {
    const wrapper = await mountSuspended(SegmentedControl, {
      props: { items: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B', disabled: true }], readOnly: true },
      slots: { default: ({ item, disabled, readOnly }: any) => `${item.label}:${disabled}:${readOnly}` }
    })

    expect(wrapper.findAll('[data-slot="segmented-control-label"]').map(label => label.text())).toEqual(['A:false:true', 'B:true:true'])
  })

  describe('emits', () => {
    test('update:modelValue, valueChange and change on click', async () => {
      const wrapper = mount(SegmentedControl, { props: { items: ['a', 'b'] } })
      await wrapper.findAll('[role="radio"]')[1]!.trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([['b']])
      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'item-press' })
      expect(wrapper.emitted('change')).toMatchObject([[{ type: 'change' }]])
    })

    test('arrow keys check the next item and loop', async () => {
      const wrapper = mount(SegmentedControl, { props: { items: ['a', 'b', 'c'], modelValue: 'c' }, attachTo: document.body })
      const radios = wrapper.findAll('[role="radio"]')

      ;(radios[2]!.element as HTMLElement).focus()
      await radios[2]!.trigger('keydown', { key: 'ArrowRight' })
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['a'])
      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'list-navigation' })
      wrapper.unmount()
    })

    test('a canceled change keeps the value', async () => {
      const wrapper = mount(SegmentedControl, {
        props: { items: ['a', 'b'], onValueChange: (_value: string | null, details: any) => details.cancel() }
      })
      await wrapper.findAll('[role="radio"]')[1]!.trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    test('a disabled item does not change', async () => {
      const wrapper = mount(SegmentedControl, { props: { items: [{ label: 'a', value: 'a', disabled: true }] } })
      await wrapper.find('[role="radio"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    test('readOnly keeps the value', async () => {
      const wrapper = mount(SegmentedControl, { props: { items: ['a', 'b'], readOnly: true } })
      await wrapper.find('[role="radio"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
  })

  describe('controller', () => {
    test('exposes its own controller', async () => {
      const wrapper = mount(SegmentedControl, { props: { items: ['a', 'b'] } })
      ;(wrapper.vm as any).controller.setValue('b')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['b']])
    })

    test('uses the controller it is given', async () => {
      const controller = createSegmentedControlController()
      const wrapper = mount(SegmentedControl, { props: { items: ['a', 'b'], controller } })
      controller.setValue('a')
      await flushPromises()

      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'imperative' })
      expect(controller.getValue()).toBe('a')
    })

    test('follows a controller passed after the mount', async () => {
      const wrapper = mount(SegmentedControl, { props: { items: ['a', 'b'] } })
      const controller = createSegmentedControlController()
      await wrapper.setProps({ controller })
      await flushPromises()

      controller.setValue('b')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['b']])
    })
  })

  describe('native form', () => {
    test('submits the checked value under its name', async () => {
      const wrapper = mount({
        components: { SegmentedControl },
        template: `<form><SegmentedControl name="view" :items="['list', 'grid']" default-value="grid" /></form>`
      }, { attachTo: document.body })

      expect([...new FormData(wrapper.find('form').element).entries()]).toEqual([['view', 'grid']])
      wrapper.unmount()
    })
  })

  describe('form integration', async () => {
    async function createForm() {
      const state = reactive<{ value?: string }>({})
      const wrapper = await mountSuspended(UForm, {
        props: {
          state,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value !== 'b')
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slots: {
          default: {
            // @ts-expect-error - Object literal may only specify known properties, and setup does not exist in type
            setup: () => ({ state }),
            components: { UField, USegmentedControl },
            template: `
              <UField name="value" label="View">
                <USegmentedControl v-model="state.value" :items="['a', 'b']" />
              </UField>
            `
          }
        }
      })

      return { wrapper, radios: wrapper.findAll('[role="radio"]') }
    }

    test('validates on change', async () => {
      const { radios, wrapper } = await createForm()

      await radios[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await radios[1]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('the control is named by the field label', async () => {
      const { wrapper } = await createForm()
      const fieldLabel = wrapper.findAll('label').find(label => label.text() === 'View')!

      expect(wrapper.find('[data-slot="segmented-control"]').attributes('aria-labelledby')).toBe(fieldLabel.attributes('id'))
    })
  })
})
