import { describe, it, expect, test, vi, onTestFinished } from 'vitest'
import { axe } from 'vitest-axe'
import { flushPromises, mount } from '@vue/test-utils'
import { createSSRApp, h, nextTick, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createTriggerMenuController, textFieldAdapter } from '@ui-sdk/vue/trigger-menu'
import { renderEach } from '../component-render'
import TriggerMenu from '../../src/runtime/components/TriggerMenu.vue'
import type { TriggerMenuTrigger } from '../../src/runtime/components/TriggerMenu.vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { UField, UButtonGroup, UForm } from '#components'
import theme from '#build/ui/trigger-menu'
import type { FormInputEvents } from '../../src/module'

describe('TriggerMenu', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  const people = [
    { value: 'benjamin', label: 'Benjamin Canac', description: 'benjamincanac', avatar: { src: 'https://github.com/benjamincanac.png' } },
    { value: 'sebastien', label: 'Sébastien Chopin', description: 'atinux', avatar: { src: 'https://github.com/atinux.png' } },
    { value: 'romain', label: 'Romain Hamel', description: 'romhml', avatar: { src: 'https://github.com/romhml.png' } }
  ]

  const commands = [
    { type: 'group' as const, label: 'Style', items: [{ value: 'paragraph', label: 'Paragraph', icon: 'i-lucide-type' }, { value: 'heading', label: 'Heading', icon: 'i-lucide-heading' }] },
    { type: 'separator' as const },
    { type: 'group' as const, label: 'Insert', items: [{ value: 'quote', label: 'Quote', icon: 'i-lucide-text-quote' }] }
  ]

  const triggers: TriggerMenuTrigger[] = [{ char: '@', items: people }, { char: '/', items: commands }]

  const props = { triggers }

  renderEach(TriggerMenu, [
    // Props
    ['with triggers', { props }],
    ['with id', { props: { ...props, id: 'id' } }],
    ['with name', { props: { ...props, name: 'name' } }],
    ['with placeholder', { props: { ...props, placeholder: 'Type @ to mention someone' } }],
    ['with modelValue', { props: { ...props, modelValue: 'Hello' } }],
    ['with defaultValue', { props: { ...props, defaultValue: 'Hello' } }],
    ['with rows', { props: { ...props, rows: 5 } }],
    ['with autoResize', { props: { ...props, autoResize: true, maxrows: 4 } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with readOnly', { props: { ...props, readOnly: true } }],
    ['with required', { props: { ...props, required: true } }],
    ['with icon', { props: { ...props, icon: 'i-lucide-at-sign' } }],
    ['with leadingIcon', { props: { ...props, leadingIcon: 'i-lucide-arrow-left' } }],
    ['with trailingIcon', { props: { ...props, trailingIcon: 'i-lucide-arrow-right' } }],
    ['with avatar', { props: { ...props, avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loading', { props: { ...props, loading: true } }],
    ['with loading trailing', { props: { ...props, loading: true, trailing: true } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { ...props, variant } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { ...props, variant, highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { ...props, variant, color: 'neutral' } }]),
    ['with ariaLabel', { props, attrs: { 'aria-label': 'Message' } }],
    ['with class', { props: { ...props, class: 'w-full' } }],
    ['with ui', { props: { ...props, ui: { input: 'font-mono' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { props, slots: { trailing: () => 'Trailing slot' } }]
  ])

  const textarea = '[data-slot="trigger-menu-input"]'

  // Opens the menu for a trigger the way UI SDK's controller does: it types the trigger at the caret
  async function mountOpen(options: Record<string, any> = {}, trigger = '@') {
    const controller = createTriggerMenuController()
    const wrapper = mount(TriggerMenu, { attachTo: document.body, ...options, props: { triggers, controller, ...options.props }, attrs: { 'aria-label': 'Message', ...options.attrs } })
    onTestFinished(() => wrapper.unmount())
    await flushPromises()
    controller.focus()
    controller.open({ trigger })
    await vi.waitFor(() => expect(document.querySelector('[data-slot="trigger-menu-list"]')).not.toBeNull())
    return { wrapper, controller }
  }

  // Types after the caret. Once the menu is open, an edit narrows it, whoever made it
  async function type(wrapper: ReturnType<typeof mount>, text: string) {
    const el = wrapper.find(textarea).element as HTMLTextAreaElement
    el.setRangeText(text, el.value.length, el.value.length, 'end')
    el.dispatchEvent(new InputEvent('input', { data: text, inputType: 'insertText', bubbles: true }))
    await flushPromises()
  }

  function options() {
    return [...document.querySelectorAll('[data-slot="trigger-menu-item"]')].map(option => option.textContent?.trim())
  }

  describe('content', () => {
    test('renders once on the server', async () => {
      const html = await renderToString(createSSRApp({ render: () => h(TriggerMenu, { triggers }) }))
      expect(html.match(/data-slot="trigger-menu-input"/g)).toHaveLength(1)
      expect(html).not.toMatch(/data-slot="trigger-menu-content"[\s\S]*data-slot="trigger-menu-content"/)
    })

    test('lists the items of the trigger', async () => {
      await mountOpen()
      expect(options()).toEqual(['Benjamin Canacbenjamincanac', 'Sébastien Chopinatinux', 'Romain Hamelromhml'])
    })

    test('renders groups and separators', async () => {
      await mountOpen({}, '/')
      const groups = document.querySelectorAll('[data-slot="trigger-menu-group"]')
      expect(groups).toHaveLength(2)
      expect([...document.querySelectorAll('[data-slot="trigger-menu-group-label"]')].map(label => label.textContent?.trim())).toEqual(['Style', 'Insert'])
      expect(document.querySelectorAll('[data-slot="trigger-menu-separator"]')).toHaveLength(1)
      expect(document.querySelectorAll('[data-slot="trigger-menu-item-icon"]')).toHaveLength(3)
    })

    test('flips the icon of an item with mirror', async () => {
      await mountOpen({ props: { triggers: [{ char: '/', items: [{ value: 'reply', label: 'Reply', icon: 'i-lucide-reply', mirror: true }, { value: 'clock', label: 'Clock', icon: 'i-lucide-clock' }] }] } }, '/')
      const icons = document.querySelectorAll('[data-slot="trigger-menu-item-icon"]')
      expect(icons[0]!.hasAttribute('data-mirror')).toBe(true)
      expect(icons[1]!.hasAttribute('data-mirror')).toBe(false)
    })

    test('turns string items into objects', async () => {
      await mountOpen({ props: { triggers: [{ char: '#', items: ['general', 'random'] }] } }, '#')
      expect(options()).toEqual(['general', 'random'])
    })
  })

  describe('item slots', () => {
    test.each(['item', 'item-leading', 'item-label', 'item-trailing'])('%s slot gets the item', async (name) => {
      await mountOpen({ slots: { [name]: ({ item }: any) => `Slot ${item.value}` } })
      expect(document.querySelector('[data-slot="trigger-menu-item"]')?.textContent).toContain('Slot benjamin')
    })

    test('empty slot keeps the menu open with no match', async () => {
      const { wrapper, controller } = await mountOpen({ slots: { empty: ({ query }: any) => `No one found for ${query}` } })
      await type(wrapper, 'zz')
      await vi.waitFor(() => expect(document.querySelector('[data-slot="trigger-menu-empty"]')?.textContent).toContain('No one found for zz'))
      expect(controller.isOpen()).toBe(true)
      expect(options()).toEqual([])
    })

    test('without the empty slot it closes with no match', async () => {
      const { wrapper, controller } = await mountOpen()
      await type(wrapper, 'zz')
      await vi.waitFor(() => expect(controller.isOpen()).toBe(false))
    })
  })

  describe('select', () => {
    test('inserts the trigger, the label and a space into the textarea', async () => {
      const onSelect = vi.fn()
      const { wrapper } = await mountOpen({ props: { onSelect } })
      document.querySelector<HTMLElement>('[data-slot="trigger-menu-item"]')!.click()
      await flushPromises()

      const [value, details] = onSelect.mock.calls[0] as unknown as [string, any]
      expect(value).toBe('benjamin')
      expect(details.item.description).toBe('benjamincanac')
      expect(details.trigger).toBe('@')
      await vi.waitFor(() => expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['@Benjamin Canac ']))
    })

    test('preventDefault skips the insertion', async () => {
      const { wrapper } = await mountOpen({ props: { onSelect: (_value: string, details: any) => details.preventDefault() } })
      document.querySelector<HTMLElement>('[data-slot="trigger-menu-item"]')!.click()
      await flushPromises()
      expect((wrapper.find(textarea).element as HTMLTextAreaElement).value).toBe('@')
    })

    test('keeps the selection pending while the Promise of onSelect runs, and announces it', async () => {
      let done!: () => void
      const onSelect = vi.fn(() => new Promise<void>(resolve => done = resolve))
      await mountOpen({ props: { onSelect, pendingAnnouncement: 'Mentioning' } })
      document.querySelector<HTMLElement>('[data-slot="trigger-menu-item"]')!.click()
      await flushPromises()

      expect(onSelect).toHaveBeenCalledTimes(1)
      // UI SDK announces a selection still pending after a second
      await vi.waitFor(() => expect(document.body.textContent).toContain('Mentioning'), { timeout: 2000 })
      done()
    })

    test('a trigger insert replaces the default', async () => {
      const { wrapper } = await mountOpen({ props: { triggers: [{ char: '@', items: people, insert: (item: any) => `<${item.value}>` }] } })
      document.querySelector<HTMLElement>('[data-slot="trigger-menu-item"]')!.click()
      await vi.waitFor(() => expect((wrapper.find(textarea).element as HTMLTextAreaElement).value).toBe('<benjamin>'))
    })
  })

  describe('emits', () => {
    test('openChange and update:open', async () => {
      const { wrapper, controller } = await mountOpen()
      expect(wrapper.emitted('openChange')?.[0]?.[0]).toBe(true)
      expect(wrapper.emitted('update:open')?.[0]).toEqual([true])
      controller.close()
      await flushPromises()
      expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
    })

    test('highlight', async () => {
      const { wrapper } = await mountOpen()
      await vi.waitFor(() => expect(wrapper.emitted('highlight')?.at(-1)?.[0]).toBe('benjamin'))
      expect(wrapper.emitted('highlight')!.at(-1)![1]).toMatchObject({ index: 0 })
    })

    test('canceled openChange keeps it closed', async () => {
      const controller = createTriggerMenuController()
      const wrapper = mount(TriggerMenu, { attachTo: document.body, props: { triggers, controller, onOpenChange: (_open: boolean, details: any) => details.cancel() } })
      await flushPromises()
      controller.focus()
      controller.open({ trigger: '@' })
      await flushPromises()
      expect(wrapper.emitted('update:open')).toBeUndefined()
      expect(document.querySelector('[data-slot="trigger-menu-list"]')).toBeNull()
      wrapper.unmount()
    })

    test('focus and blur', async () => {
      const wrapper = mount(TriggerMenu, { attachTo: document.body, props })
      await wrapper.find(textarea).trigger('focus')
      await wrapper.find(textarea).trigger('blur')
      expect(wrapper.emitted('focus')).toHaveLength(1)
      expect(wrapper.emitted('blur')).toHaveLength(1)
      wrapper.unmount()
    })

    test('update:modelValue on input', async () => {
      const wrapper = mount(TriggerMenu, { props })
      await wrapper.find(textarea).setValue('Hello')
      expect(wrapper.emitted('update:modelValue')).toEqual([['Hello']])
    })
  })

  describe('status', () => {
    test('says the count from the locale', async () => {
      await mountOpen()
      // UI SDK says it once typing pauses
      await vi.waitFor(() => expect(document.querySelector('[data-slot="trigger-menu-status"]')?.textContent).toBe('3 results'), { timeout: 3000 })
    })
  })

  describe('editor', () => {
    test('renders only the content and suggests into the editor', async () => {
      const field = document.body.appendChild(document.createElement('textarea'))
      const editor = textFieldAdapter(field)
      const controller = createTriggerMenuController()
      const wrapper = mount(TriggerMenu, { attachTo: document.body, props: { triggers, editor, controller, class: 'w-72' }, attrs: { 'aria-label': 'People' } })
      onTestFinished(() => {
        wrapper.unmount()
        field.remove()
      })
      await flushPromises()

      expect(wrapper.find('[data-slot="trigger-menu"]').exists()).toBe(false)
      expect(wrapper.find(textarea).exists()).toBe(false)

      field.focus()
      controller.open({ trigger: '@' })
      const list = await vi.waitFor(() => {
        const el = document.querySelector('[data-slot="trigger-menu-list"]')
        expect(el).not.toBeNull()
        return el!
      })
      expect(list.getAttribute('aria-label')).toBe('People')
      expect(document.querySelector('[data-slot="trigger-menu-content"]')?.className).toContain('w-72')
      expect(field.getAttribute('aria-controls')).toBe(list.id)
    })
  })

  describe('field', () => {
    it('rounds its corners inside a ButtonGroup', async () => {
      const wrapper = mount({ render: () => h(UButtonGroup, () => [h(TriggerMenu, { triggers })]) })
      await nextTick()
      expect(wrapper.find('[data-slot="trigger-menu"]').classes().join(' ')).toContain('rounded-none')
    })
  })

  it('passes accessibility tests', async () => {
    const wrapper = mount(TriggerMenu, { props, attrs: { 'aria-label': 'Message' } })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('passes accessibility tests while open', async () => {
    await mountOpen({}, '/')
    expect(await axe(document.body)).toHaveNoViolations()
  })

  describe('form integration', () => {
    async function createForm(validateOn: FormInputEvents[], eagerValidation?: boolean) {
      const state = reactive<{ value?: string }>({})
      const wrapper = await mountSuspended(UForm, {
        props: {
          state,
          validateOn,
          validateOnInputDelay: 0,
          validate: (state: any) => state.value !== 'valid' ? [{ name: 'value', message: 'Error message' }] : []
        },
        slots: {
          default: () => h(UField, { name: 'value', eagerValidation }, () => h(TriggerMenu, { 'id': 'input', 'triggers': [], 'modelValue': state.value, 'onUpdate:modelValue': (value: string) => state.value = value }))
        }
      })
      return { wrapper, input: wrapper.find('#input') }
    }

    test('validate on blur works', async () => {
      const { input, wrapper } = await createForm(['blur'])
      await input.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.setValue('valid')
      await input.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input works', async () => {
      const { input, wrapper } = await createForm(['input'], true)
      await input.setValue('value')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.setValue('valid')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })
  })
})
