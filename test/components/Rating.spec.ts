import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import Rating from '../../src/runtime/components/Rating.vue'
import { createRatingController } from '../../src/runtime/composables/controllers'
import type { RatingProps, RatingSlots } from '../../src/runtime/components/Rating.vue'
import type { FormInputEvents } from '../../src/module'
import ComponentRender from '../component-render'
import { renderForm } from '../utils/form'

describe('Rating', () => {
  it.each([
    // Props
    ['with modelValue', { props: { modelValue: 3 } }],
    ['with defaultValue', { props: { defaultValue: 3 } }],
    ['with max', { props: { max: 10, modelValue: 7 } }],
    ['with step', { props: { step: 0.5, modelValue: 3.5 } }],
    ['with readOnly', { props: { readOnly: true, modelValue: 4.2 } }],
    ['with disabled', { props: { disabled: true, modelValue: 3 } }],
    ['with deselectable', { props: { deselectable: true, modelValue: 3 } }],
    ['with icon', { props: { icon: 'i-lucide-heart', modelValue: 4 } }],
    ['with emptyIcon', { props: { emptyIcon: 'i-lucide-star-off', modelValue: 3 } }],
    ['with id', { props: { id: 'rating-id', modelValue: 3 } }],
    ['with name', { props: { name: 'rating-name', modelValue: 3 } }],
    ['with required', { props: { required: true, modelValue: 3 } }],
    ['with getValueLabel', { props: { modelValue: 3, getValueLabel: (value: number, max: number) => `${value} of ${max}` } }],
    ['with orientation vertical', { props: { orientation: 'vertical', modelValue: 3 } }],
    ['with ariaLabel', { props: { modelValue: 3 }, attrs: { 'aria-label': 'Rate your stay' } }],
    ['with class', { props: { class: 'inline-flex', modelValue: 3 } }],
    ['with ui', { props: { ui: { root: 'gap-1', item: 'size-8', indicator: 'text-warning' }, modelValue: 3 } }],
    // Slots
    ['with item slot', { slots: { item: () => '⭐' }, props: { modelValue: 3 } }]
  ] as any[])('renders %s correctly', async (nameOrHtml: string, options: { props?: RatingProps, slots?: Partial<RatingSlots>, attrs?: Record<string, unknown> }) => {
    const html = await ComponentRender(nameOrHtml, options, Rating)
    expect(html).toMatchSnapshot()
  })

  const radio = (wrapper: { findAll: (selector: string) => any[] }, index: number) => wrapper.findAll('[role="radio"]')[index]

  it('renders one item per star, with a radio per score it can pick', async () => {
    const wrapper = await mountSuspended(Rating, { props: { step: 0.5, modelValue: 2.5 } })

    expect(wrapper.findAll('[data-slot="rating-item"]')).toHaveLength(5)
    expect(wrapper.findAll('[role="radio"]')).toHaveLength(10)
    expect(wrapper.findAll('[data-slot="rating-item"]').map(item => item.attributes('style'))).toEqual([
      'position: relative; --rating-fill: 1;',
      'position: relative; --rating-fill: 1;',
      'position: relative; --rating-fill: 0.5;',
      'position: relative; --rating-fill: 0;',
      'position: relative; --rating-fill: 0;'
    ])
    expect(radio(wrapper, 4)!.attributes('aria-label')).toBe('Rate 2.5 out of 5')
  })

  it('shows a read-only score as one image', async () => {
    const wrapper = await mountSuspended(Rating, { props: { readOnly: true, modelValue: 4.2 } })

    const root = wrapper.get('[data-slot="rating"]')
    expect(root.attributes('role')).toBe('img')
    expect(root.attributes('aria-label')).toBe('Rated 4.2 out of 5')
    expect(wrapper.findAll('[data-slot="rating-item"]')[4]!.attributes('style')).toContain('--rating-fill: 0.2')
  })

  it('passes the state of each star to the item slot', async () => {
    const wrapper = await mountSuspended(Rating, {
      props: { step: 0.5, modelValue: 2.5, max: 3 },
      slots: { item: ({ index, fill, checked, highlighted, disabled, readOnly, filled }: any) => filled ? '' : `${index}:${fill}:${checked}:${highlighted}:${disabled}:${readOnly}` }
    })

    expect(wrapper.findAll('[data-slot="rating-item"]').map(item => item.text())).toEqual(['1:1:false:false:false:false', '2:1:false:false:false:false', '3:0.5:true:false:false:false'])
  })

  it('steps with the arrow keys', async () => {
    const wrapper = await mountSuspended(Rating, { props: { defaultValue: 3 }, attachTo: document.body })

    ;(radio(wrapper, 2)!.element as HTMLElement).focus()
    await radio(wrapper, 2)!.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[4]])
    expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'list-navigation' })

    wrapper.unmount()
  })

  it('clears the score on the checked star when deselectable', async () => {
    const wrapper = await mountSuspended(Rating, { props: { defaultValue: 3, deselectable: true } })

    await radio(wrapper, 2)!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[null]])
  })

  it('keeps its score when the change is canceled', async () => {
    const wrapper = await mountSuspended(Rating, {
      props: { defaultValue: 3, onValueChange: (_value: number | null, details: { cancel: () => void }) => details.cancel() }
    })

    await radio(wrapper, 4)!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(radio(wrapper, 2)!.attributes('aria-checked')).toBe('true')
  })

  it('is set from a controller', async () => {
    const controller = createRatingController()
    const wrapper = await mountSuspended(Rating, { props: { defaultValue: 1, controller } })

    controller.setValue(4)
    await flushPromises()
    expect(controller.getValue()).toBe(4)
    expect(wrapper.emitted('update:modelValue')).toEqual([[4]])
    expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'imperative' })
    expect(wrapper.vm.controller).toBe(controller)
  })

  it('submits its score under its name', async () => {
    const wrapper = await mountSuspended(Rating, { props: { defaultValue: 3, name: 'stay' } })

    const checked = wrapper.findAll('input[type="radio"]').filter(input => (input.element as HTMLInputElement).checked)
    expect(checked.map(input => [input.attributes('name'), input.attributes('value')])).toEqual([['stay', '3']])
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Rating, {
      props: {
        modelValue: 3
      },
      attrs: {
        'aria-label': 'Rating'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('emits', () => {
    test('update:modelValue event on click', async () => {
      const wrapper = await mountSuspended(Rating, { props: { modelValue: null } })

      await radio(wrapper, 2)!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[3]])
      expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'item-press' })
    })

    test('change event on click', async () => {
      const wrapper = await mountSuspended(Rating, { props: { modelValue: null } })

      await radio(wrapper, 3)!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })

    test('half star with step', async () => {
      const wrapper = await mountSuspended(Rating, { props: { step: 0.5, modelValue: null } })

      await radio(wrapper, 0)!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[0.5]])
    })
  })

  describe('read-only behavior', () => {
    test('does not emit events when read-only', async () => {
      const wrapper = await mountSuspended(Rating, { props: { readOnly: true, modelValue: 3 } })

      await radio(wrapper, 4)!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
  })

  describe('disabled behavior', () => {
    test('does not emit events when disabled', async () => {
      const wrapper = await mountSuspended(Rating, { props: { disabled: true, modelValue: 2 } })

      await radio(wrapper, 4)!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.rating < 3)
              return [{ name: 'rating', message: 'Rating must be at least 3' }]
            return []
          }
        },
        slotTemplate: `
        <UField name="rating">
          <URating v-model="state.rating" />
        </UField>
        `
      })
      const rating = wrapper.findComponent(Rating)
      return {
        wrapper,
        rating
      }
    }

    test('validate on change works', async () => {
      const { rating, wrapper } = await createForm(['change'])

      if (!rating.exists()) {
        throw new Error('Rating component not found')
      }

      // Set rating to 2 (should fail validation) by clicking second star
      const item2 = rating.findAll('[role="radio"]')[1]!
      await item2.trigger('click')
      await flushPromises()

      expect(wrapper.text()).toContain('Rating must be at least 3')

      // Set rating to 4 (should pass validation) by clicking fourth star
      const item4 = rating.findAll('[role="radio"]')[3]!
      await item4.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Rating must be at least 3')
    })

    test('validate on input works', async () => {
      const { rating, wrapper } = await createForm(['input'])

      if (!rating.exists()) {
        throw new Error('Rating component not found')
      }

      // Set rating to 2 (should fail validation) by clicking second star
      const item2 = rating.findAll('[role="radio"]')[1]!
      await item2.trigger('click')
      await flushPromises()

      expect(wrapper.text()).toContain('Rating must be at least 3')

      // Set rating to 4 (should pass validation) by clicking fourth star
      const item4 = rating.findAll('[role="radio"]')[3]!
      await item4.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Rating must be at least 3')
    })
  })
})
