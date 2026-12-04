import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import Accordion from '../../src/runtime/components/Accordion.vue'
import { AccordionRoot, AccordionItem, AccordionHeader, AccordionTrigger, AccordionPanel, AccordionLabel, AccordionBody, AccordionTrailingIcon } from '../../src/runtime/parts/accordion'

describe('Accordion parts', () => {
  const items = [{ value: 'one', label: 'One', content: 'First' }, { value: 'two', label: 'Two', content: 'Second' }]

  // A list of sections: each item is an `li` holding a toolbar next to its heading
  const List = defineComponent({
    setup: () => () => h(AccordionRoot, { defaultValue: ['one'] }, () => h('ul', items.map(item => h('li', { key: item.value }, h(AccordionItem, { value: item.value }, () => [
      h('div', { class: 'toolbar' }, [
        h(AccordionHeader, () => h(AccordionTrigger, () => [h(AccordionLabel, () => item.label), h(AccordionTrailingIcon, { name: 'i-lucide-chevron-down' })])),
        h('button', { type: 'button' }, 'Edit')
      ]),
      h(AccordionPanel, () => h(AccordionBody, () => item.content))
    ])))))
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(List)

    expect(wrapper.find('[data-slot="accordion"] > ul > li > [data-slot="accordion-item"] > .toolbar > [data-slot="accordion-header"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UAccordion gives it', async () => {
    const parts = await mountSuspended(List)
    const accordion = await mountSuspended(Accordion, { props: { items, defaultValue: ['one'] } })

    for (const slot of ['accordion', 'accordion-item', 'accordion-header', 'accordion-trigger', 'accordion-label', 'accordion-trailing-icon', 'accordion-panel', 'accordion-body']) {
      expect(classes(parts, slot), slot).toEqual(classes(accordion, slot))
    }
  })

  it('opens an item', async () => {
    const wrapper = await mountSuspended(List)
    const trigger = wrapper.findAll('[data-slot="accordion-trigger"]')[1]!

    await trigger.trigger('click')
    await flushPromises()

    expect(trigger.attributes('aria-expanded')).toBe('true')
  })
})
