import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UAlert from '../../src/runtime/components/Alert.vue'
import { Alert, AlertIcon, AlertWrapper, AlertTitle, AlertDescription, AlertActions, AlertClose } from '../../src/runtime/parts/alert'

describe('Alert parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    emits: ['close'],
    setup: (props, { emit }) => () => h(Alert, { title: true, ...props.root }, () => [
      h(AlertIcon, { name: 'i-lucide-info' }),
      h(AlertWrapper, () => [h(AlertTitle, () => 'Title'), h(AlertDescription, () => 'Description')]),
      h(AlertActions, { orientation: 'horizontal' }, () => h(AlertClose, { onClick: () => emit('close') }))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="alert"] > [data-slot="alert-wrapper"] > [data-slot="alert-title"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a color and a variant', { color: 'error', variant: 'subtle' }],
    ['a horizontal orientation', { orientation: 'horizontal' }]
  ])('gives each part the classes UAlert gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: variants } })
    const alert = await mountSuspended(UAlert, { props: { title: 'Title', description: 'Description', icon: 'i-lucide-info', close: true, ...variants } as any })

    for (const slot of ['alert', 'alert-icon', 'alert-wrapper', 'alert-title', 'alert-description', 'alert-actions', 'alert-close']) {
      expect(classes(parts, slot), slot).toEqual(classes(alert, slot))
    }
  })

  it('renders the close button of UAlert', async () => {
    const wrapper = await mountSuspended(Composed)
    const close = wrapper.find('[data-slot="alert-close"]')

    expect(close.element.tagName).toBe('BUTTON')
    expect(close.attributes('aria-label')).toBe('Close')
    await close.trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  it('refuses a part outside its root', async () => {
    await expect(mountSuspended(defineComponent({ setup: () => () => h(AlertTitle, () => 'Title') }))).rejects.toThrow('<AlertTitle> must be used inside <Alert>.')
  })

  it('types the root with the variants', () => {
    type RootProps = ComponentProps<typeof Alert>

    expectTypeOf<RootProps['orientation']>().toEqualTypeOf<'horizontal' | 'vertical' | undefined>()
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof AlertClose>>().toHaveProperty('icon')
  })
})
