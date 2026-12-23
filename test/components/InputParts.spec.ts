import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import { flushPromises } from '@vue/test-utils'
import type { ComponentProps } from 'vue-component-type-helpers'
import UInput from '../../src/runtime/components/Input.vue'
import UTextarea from '../../src/runtime/components/Textarea.vue'
import { InputGroup, Input, InputClear, InputLeading, InputTrailing, unstyled } from '../../src/runtime/parts/input'
import { TextareaGroup, Textarea, unstyled as unstyledTextarea } from '../../src/runtime/parts/textarea'

describe('Input parts', () => {
  // A text prefix in the leading, which `UInput` only takes through a slot
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(InputGroup, { leading: true, trailing: true, clear: true, ...props.root }, () => [
      h(Input, { 'defaultValue': 'hollis', 'aria-label': 'Username' }),
      h(InputLeading, () => h('span', { 'data-prefix': '' }, '@')),
      h(InputTrailing, () => h(InputClear))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, selector: string) => wrapper.find(selector).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed, { attachTo: document.body })
    // The group finds its input once mounted, then shows the clear button of a filled input
    await flushPromises()

    expect(wrapper.find('[data-slot="input-group"] > [data-slot="input-leading"] > [data-prefix]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="input-group"] > input[data-slot="input"]').element).toHaveProperty('value', 'hollis')
    expect(wrapper.find('[data-slot="input-trailing"] > [data-slot="input-clear"]').attributes('aria-label')).toBe('Clear')
    expect(wrapper.html()).toMatchSnapshot()
    wrapper.unmount()
  })

  it('gives each part the classes UInput gives it', async () => {
    for (const root of [{}, { variant: 'soft', size: 'lg', color: 'error', highlight: true }]) {
      const parts = await mountSuspended(Composed, { props: { root } })
      const input = await mountSuspended(UInput, { props: { 'defaultValue': 'hollis', 'leadingIcon': 'i-lucide-at-sign', 'clear': true, 'aria-label': 'Username', ...root } as any })

      expect(classes(parts, '[data-slot="input-group"]')).toEqual(classes(input, '[data-slot="input-group"]'))
      expect(classes(parts, '[data-slot="input"]')).toEqual(classes(input, '[data-slot="input"]'))
    }
  })

  it('clears the input from the clear part', async () => {
    const wrapper = await mountSuspended(Composed, { attachTo: document.body })
    await flushPromises()

    await wrapper.find('[data-slot="input-trailing"] > [data-slot="input-clear"]').trigger('click')
    expect(wrapper.find('input').element).toHaveProperty('value', '')
    await flushPromises()
    expect(wrapper.find('[data-slot="input-trailing"] > [data-slot="input-clear"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(InputGroup, { class: 'w-96', ui: { root: 'font-mono' } }, () => h(Input, { 'class': 'px-6', 'aria-label': 'Code' }))
    }))

    expect(wrapper.find('[data-slot="input-group"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="input"]').classes()).toEqual(expect.arrayContaining(['font-mono', 'px-6']))
  })

  it('gives the input its type as an attribute and as a variant', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h('div', [
        h(InputGroup, () => h(Input, { 'type': 'search', 'aria-label': 'Search' })),
        h(InputGroup, () => h(Input, { 'type': 'file', 'aria-label': 'File' }))
      ])
    }))

    const [search, file] = wrapper.findAll('[data-slot="input"]')
    expect(search!.attributes('type')).toBe('search')
    expect(file!.attributes('type')).toBe('file')
    expect(file!.classes()).toContain('file:font-medium')
    expect(search!.classes()).not.toContain('file:font-medium')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Group, () => h(unstyled.Input, { 'aria-label': 'Code' }))
    }))

    expect(wrapper.find('[data-slot="input-group"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="input"]').attributes('class')).toBeUndefined()
  })

  it('types the root with the theme variants and the input with the options of UI SDK', () => {
    expectTypeOf<ComponentProps<typeof InputGroup>>().toHaveProperty('variant')
    expectTypeOf<ComponentProps<typeof InputGroup>>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof Input>>().toHaveProperty('defaultValue')
    expectTypeOf<ComponentProps<typeof InputClear>>().toHaveProperty('color')
  })
})

describe('Textarea parts', () => {
  it('gives each part the classes UTextarea gives it', async () => {
    for (const root of [{}, { variant: 'subtle', size: 'xl', autoResize: true }]) {
      const parts = await mountSuspended(defineComponent({
        setup: () => () => h(TextareaGroup, root as ComponentProps<typeof TextareaGroup>, () => h(Textarea, { 'aria-label': 'Message' }))
      }))
      const textarea = await mountSuspended(UTextarea, { props: { 'aria-label': 'Message', ...root } as any })

      expect(classes(parts, '[data-slot="input-group"]')).toEqual(classes(textarea, '[data-slot="input-group"]'))
      expect(classes(parts, '[data-slot="textarea"]')).toEqual(classes(textarea, '[data-slot="textarea"]'))
    }
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyledTextarea.Group, () => h(unstyledTextarea.Textarea, { 'aria-label': 'Message' }))
    }))

    expect(wrapper.find('[data-slot="textarea"]').attributes('class')).toBeUndefined()
  })

  function classes(wrapper: { find: (selector: string) => { classes: () => string[] } }, selector: string) {
    return wrapper.find(selector).classes().sort()
  }
})
