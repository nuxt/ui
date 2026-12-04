import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { DOMWrapper } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createAccordionController } from '@ui-sdk/vue/accordion'
import { renderEach } from '../component-render'
import Accordion from '../../src/runtime/components/Accordion.vue'
import type { AccordionItem } from '../../src/runtime/components/Accordion.vue'

describe('Accordion', () => {
  const content = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed neque elit, tristique placerat feugiat ac, facilisis vitae arcu. Proin eget egestas augue. Praesent ut sem nec arcu pellentesque aliquet. Duis dapibus diam vel metus tempus vulputate.'

  const items = [{
    label: 'Getting Started',
    icon: 'i-lucide-info',
    content
  }, {
    label: 'Installation',
    icon: 'i-lucide-download',
    disabled: true,
    content
  }, {
    label: 'Theming',
    icon: 'i-lucide-pipette',
    content
  }, {
    label: 'Layouts',
    icon: 'i-lucide-layout-dashboard',
    content
  }, {
    label: 'Components',
    icon: 'i-lucide-layers-3',
    content
  }, {
    label: 'Utilities',
    icon: 'i-lucide-wrench',
    trailingIcon: 'i-lucide-sun',
    content,
    slot: 'custom' as const
  }]

  const props = { items }

  renderEach(Accordion<typeof items[number]>, [
    // Props
    ['with items', { props }],
    ['with modelValue', { props: { ...props, modelValue: ['2'] } }],
    ['with value', { props: { ...props, value: ['2'] } }],
    ['with defaultValue', { props: { ...props, defaultValue: ['2'] } }],
    ['with item value', { props: { items: items.map(item => ({ ...item, value: item.label.toLowerCase() })), defaultValue: ['theming'] } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with as header', { props: { ...props, as: { header: 'h4' } } }],
    ['with multiple', { props: { ...props, multiple: true, defaultValue: ['0', '2'] } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['without collapsible', { props: { ...props, collapsible: false, defaultValue: ['0'] } }],
    ['with keepMounted', { props: { ...props, keepMounted: true } }],
    ['with hiddenUntilFound', { props: { ...props, hiddenUntilFound: true } }],
    ['with trailingIcon', { props: { ...props, trailingIcon: 'i-lucide-plus' } }],
    ['with class', { props: { ...props, class: 'w-96' } }],
    ['with ui', { props: { ...props, ui: { item: 'border-strong' } } }],
    // Slots
    ['with leading slot', { props: { ...props, modelValue: ['2'] }, slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { props: { ...props, modelValue: ['2'] }, slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { props: { ...props, modelValue: ['2'] }, slots: { trailing: () => 'Trailing slot' } }],
    ['with panel slot', { props: { ...props, modelValue: ['2'] }, slots: { panel: () => 'Panel slot' } }],
    ['with body slot', { props: { ...props, modelValue: ['2'] }, slots: { body: () => 'Body slot' } }],
    ['with custom slot', { props: { ...props, modelValue: ['5'] }, slots: { custom: () => 'Custom slot' } }],
    ['with custom body slot', { props: { ...props, modelValue: ['5'] }, slots: { 'custom-body': () => 'Custom body slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Accordion, {
      props: { items, modelValue: ['2'] }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  type Wrapper = { findAll: (selector: string) => DOMWrapper<Element>[] }
  const triggers = (wrapper: Wrapper) => wrapper.findAll('[data-slot="accordion-trigger"]')
  const panels = (wrapper: Wrapper) => wrapper.findAll('[data-slot="accordion-panel"]')

  describe('data-slot', () => {
    it('follows the UI SDK parts, with our own elements under the accordion namespace', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { items: items.slice(0, 1), defaultValue: ['0'] } })

      expect(wrapper.findAll('[data-slot]').map(el => el.attributes('data-slot'))).toEqual([
        'accordion',
        'accordion-item',
        'accordion-header',
        'accordion-trigger',
        'accordion-leading-icon',
        'accordion-label',
        'accordion-trailing-icon',
        'accordion-panel',
        'accordion-body'
      ])
    })
  })

  describe('structure', () => {
    it('puts each trigger in a heading, which `as.header` changes', async () => {
      const wrapper = await mountSuspended(Accordion, { props })
      expect(wrapper.find('[data-slot="accordion-header"]').element.tagName).toBe('H3')

      await wrapper.setProps({ as: { header: 'h4' } })
      expect(wrapper.find('[data-slot="accordion-header"]').element.tagName).toBe('H4')
      expect(wrapper.find('h4 > [data-slot="accordion-trigger"]').exists()).toBe(true)
    })

    it('renders the root as another element, and the items still open', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, as: { root: 'section', header: 'h2' } } })

      expect(wrapper.find('[data-slot="accordion"]').element.tagName).toBe('SECTION')
      expect(wrapper.find('[data-slot="accordion-header"]').element.tagName).toBe('H2')

      await triggers(wrapper)[0]!.trigger('click')

      expect(triggers(wrapper)[0]!.attributes('aria-expanded')).toBe('true')
    })

    it('renders a list of items, with `as` for the root and the items', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, as: { root: 'ul', item: 'li', panel: 'section' } } })

      expect(wrapper.find('ul[data-slot="accordion"] > li[data-slot="accordion-item"]').exists()).toBe(true)

      await triggers(wrapper)[0]!.trigger('click')

      expect(triggers(wrapper)[0]!.attributes('aria-expanded')).toBe('true')
      expect(wrapper.find('li > section[data-slot="accordion-panel"]').exists()).toBe(true)
    })

    it('keeps the default elements for one that runs or loads code', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, as: { root: 'iframe', header: 'script' } as any } })

      expect(wrapper.find('[data-slot="accordion"]').element.tagName).toBe('DIV')
      expect(wrapper.find('[data-slot="accordion-header"]').element.tagName).toBe('H3')
    })

    it('links a trigger and its panel', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, defaultValue: ['0'] } })
      const trigger = triggers(wrapper)[0]!
      const panel = panels(wrapper)[0]!

      expect(panel.attributes('role')).toBe('region')
      expect(trigger.attributes('aria-controls')).toBe(panel.attributes('id'))
      expect(panel.attributes('aria-labelledby')).toBe(trigger.attributes('id'))
    })

    it('renders no panel for an item with nothing to show', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { items: [{ label: 'Empty' }], defaultValue: ['0'] } })

      expect(panels(wrapper)).toHaveLength(0)
    })

    it('passes the attributes to the root', async () => {
      const wrapper = await mountSuspended(Accordion, { props, attrs: { 'id': 'faq', 'aria-label': 'Questions' } })

      expect(wrapper.attributes('id')).toBe('faq')
      expect(wrapper.attributes('aria-label')).toBe('Questions')
    })
  })

  describe('value', () => {
    it('opens one item at a time by default', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, defaultValue: ['0'] } })

      await triggers(wrapper)[2]!.trigger('click')
      await flushPromises()

      expect(triggers(wrapper).map(trigger => trigger.attributes('aria-expanded'))).toEqual(['false', 'false', 'true', 'false', 'false', 'false'])
      expect(wrapper.emitted('update:modelValue')).toEqual([[['2']]])
    })

    it('keeps several items open with `multiple`', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, multiple: true, defaultValue: ['0'] } })

      await triggers(wrapper)[2]!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[['0', '2']]])
    })

    it('closes the open item when pressed again', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, defaultValue: ['0'] } })

      await triggers(wrapper)[0]!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[[]]])
    })

    it('keeps the open item open without `collapsible`', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, collapsible: false, defaultValue: ['0'] } })

      expect(triggers(wrapper)[0]!.attributes('aria-disabled')).toBe('true')
      expect(triggers(wrapper)[0]!.attributes('data-disabled')).toBeUndefined()

      await triggers(wrapper)[0]!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(triggers(wrapper)[0]!.attributes('aria-expanded')).toBe('true')
    })

    it('uses the `value` of an item', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { items: [{ label: 'One', value: 'one', content }, { label: 'Two', value: 'two', content }] } })

      await triggers(wrapper)[1]!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[['two']]])
    })

    it('follows a controlled value', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, modelValue: ['0'] } })

      await triggers(wrapper)[2]!.trigger('click')
      await flushPromises()
      expect(triggers(wrapper)[0]!.attributes('aria-expanded')).toBe('true')

      await wrapper.setProps({ modelValue: ['2'] })
      expect(triggers(wrapper)[2]!.attributes('aria-expanded')).toBe('true')
      expect(triggers(wrapper)[0]!.attributes('aria-expanded')).toBe('false')
    })
  })

  describe('emits', () => {
    it('reports a change with its reason, on `v-model` and on `v-model:value`', async () => {
      const wrapper = await mountSuspended(Accordion, { props })

      await triggers(wrapper)[0]!.trigger('click')
      await flushPromises()

      const [value, details] = wrapper.emitted('valueChange')![0] as [string[], { reason: string }]
      expect(value).toEqual(['0'])
      expect(details.reason).toBe('trigger-press')
      expect(wrapper.emitted('update:modelValue')).toEqual([[['0']]])
      expect(wrapper.emitted('update:value')).toEqual([[['0']]])
    })

    it('reports each item that opens or closes, on the item and on the accordion', async () => {
      const onOpenChange = vi.fn()
      const list: AccordionItem[] = [{ label: 'One', content, onOpenChange }, { label: 'Two', content }]
      const wrapper = await mountSuspended(Accordion, { props: { items: list, defaultValue: ['0'] } })

      await triggers(wrapper)[1]!.trigger('click')
      await flushPromises()

      // The item that closes is asked too, before `valueChange`
      expect(onOpenChange).toHaveBeenCalledTimes(1)
      expect(onOpenChange.mock.calls[0]![0]).toBe(false)
      const changes = (wrapper.emitted('openChange') as [boolean, { reason: string }, AccordionItem][]).map(([open, details, item]) => [open, details.reason, item.label])
      expect(changes).toHaveLength(2)
      expect(changes).toContainEqual([false, 'trigger-press', 'One'])
      expect(changes).toContainEqual([true, 'trigger-press', 'Two'])
    })

    it('reports an item once its panel has finished opening', async () => {
      const onOpenChangeComplete = vi.fn()
      const list: AccordionItem[] = [{ label: 'One', content, onOpenChangeComplete }]
      const wrapper = await mountSuspended(Accordion, { props: { items: list } })

      await triggers(wrapper)[0]!.trigger('click')
      await vi.waitFor(() => expect(wrapper.emitted('openChangeComplete')).toHaveLength(1))

      expect(onOpenChangeComplete).toHaveBeenCalledWith(true)
      const [open, item] = wrapper.emitted('openChangeComplete')![0] as [boolean, AccordionItem]
      expect(open).toBe(true)
      expect(item.label).toBe('One')
    })

    it('does not update when an item cancels the change', async () => {
      const list: AccordionItem[] = [{ label: 'One', content, onOpenChange: (_open, details) => details.cancel() }]
      const wrapper = await mountSuspended(Accordion, { props: { items: list } })

      await triggers(wrapper)[0]!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('openChange')).toHaveLength(1)
      expect(wrapper.emitted('valueChange')).toBeUndefined()
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(triggers(wrapper)[0]!.attributes('aria-expanded')).toBe('false')
    })

    it('does not update when `valueChange` is canceled', async () => {
      const wrapper = await mountSuspended(Accordion, {
        props: { ...props, onValueChange: (_value: string[], details: { cancel: () => void }) => details.cancel() }
      })

      await triggers(wrapper)[0]!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('valueChange')).toHaveLength(1)
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
  })

  describe('disabled', () => {
    it('keeps a disabled trigger focusable and closed', async () => {
      const wrapper = await mountSuspended(Accordion, { props })
      const trigger = triggers(wrapper)[1]!

      expect(trigger.attributes('aria-disabled')).toBe('true')
      expect(trigger.attributes('data-disabled')).toBe('')
      expect(trigger.attributes('disabled')).toBeUndefined()

      await trigger.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('disables every item with `disabled`', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, disabled: true } })

      expect(wrapper.attributes('data-disabled')).toBe('')
      expect(triggers(wrapper).every(trigger => trigger.attributes('aria-disabled') === 'true')).toBe(true)
    })

    it('stops presses on one trigger with `trigger.disabled`, not the controller', async () => {
      const controller = createAccordionController()
      const list: AccordionItem[] = [{ label: 'One', content, trigger: { disabled: true } }]
      const wrapper = await mountSuspended(Accordion, { props: { items: list, controller } })

      await triggers(wrapper)[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()

      expect(controller.open('0')).toBe(true)
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')).toEqual([[['0']]])
    })
  })

  describe('controller', () => {
    it('opens, closes and reads the items from outside', async () => {
      const controller = createAccordionController()
      const wrapper = await mountSuspended(Accordion, { props: { ...props, multiple: true, controller } })

      controller.openAll()
      await flushPromises()

      // Every enabled item
      expect(controller.getValue()).toEqual(['0', '2', '3', '4', '5'])
      const [, details] = wrapper.emitted('valueChange')![0] as [string[], { reason: string }]
      expect(details.reason).toBe('imperative')

      controller.closeAll()
      await flushPromises()
      expect(controller.isOpen('0')).toBe(false)
    })
  })

  describe('mounting', () => {
    it('unmounts closed panels by default', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, defaultValue: ['0'] } })

      expect(panels(wrapper)).toHaveLength(1)
    })

    it('keeps closed panels in the page, hidden, with `keepMounted`', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, keepMounted: true, defaultValue: ['0'] } })

      expect(panels(wrapper)).toHaveLength(6)
      expect(panels(wrapper).map(panel => panel.attributes('hidden'))).toEqual([undefined, '', '', '', '', ''])
    })

    it('keeps one panel with `panel.keepMounted` on its item', async () => {
      const list: AccordionItem[] = [{ label: 'One', content }, { label: 'Two', content, panel: { keepMounted: true } }]
      const wrapper = await mountSuspended(Accordion, { props: { items: list } })

      expect(panels(wrapper)).toHaveLength(1)
      expect(panels(wrapper)[0]!.attributes('hidden')).toBe('')
    })

    it('keeps closed panels findable with `hiddenUntilFound`', async () => {
      const wrapper = await mountSuspended(Accordion, { props: { ...props, hiddenUntilFound: true } })

      expect(panels(wrapper)).toHaveLength(6)
      expect(panels(wrapper).every(panel => panel.attributes('hidden') === 'until-found')).toBe(true)
    })
  })

  describe('slots', () => {
    it('gives the slots the state of their item', async () => {
      const wrapper = await mountSuspended(Accordion, {
        props: { ...props, defaultValue: ['0'] },
        slots: { default: ({ item, index, open, disabled }: { item: AccordionItem, index: number, open: boolean, disabled: boolean }) => `${index} ${item.label} ${open ? 'open' : 'closed'}${disabled ? ' disabled' : ''}` }
      })

      expect(wrapper.findAll('[data-slot="accordion-label"]').slice(0, 3).map(label => label.text())).toEqual([
        '0 Getting Started open',
        '1 Installation closed disabled',
        '2 Theming closed'
      ])
    })
  })

  describe('SSR', () => {
    async function renderSSR(props: Record<string, any>) {
      return await renderToString(createSSRApp(() => h(Accordion as any, props)))
    }

    const list = [{ label: 'One', content: 'First panel' }, { label: 'Two', content: 'Second panel' }]

    it('renders the open panels on the server', async () => {
      const html = await renderSSR({ items: list, defaultValue: ['0'] })

      expect(html).toContain('First panel')
      expect(html).not.toContain('Second panel')
    })

    it('keeps closed panels in the SSR output with `keepMounted` (SEO)', async () => {
      const html = await renderSSR({ items: list, keepMounted: true })

      expect(html).toContain('First panel')
      expect(html).toContain('Second panel')
      expect(html).toContain('hidden')
    })

    it('renders closed panels findable on the server with `hiddenUntilFound`', async () => {
      expect(await renderSSR({ items: list, hiddenUntilFound: true })).toContain('hidden="until-found"')
    })
  })
})
