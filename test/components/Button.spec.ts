import { ref, nextTick, onErrorCaptured } from 'vue'
import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import Button from '../../src/runtime/components/Button.vue'
import theme from '#build/ui/button'
import { UForm } from '#components'

describe('Button', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  renderEach(Button, [
    // Props
    ['with label', { props: { label: 'Button' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { label: 'Button', size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { label: 'Button', variant } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { label: 'Button', variant, color: 'neutral' } }]),
    ...variants.map((activeVariant: string) => [`with active variant ${activeVariant}`, { props: { label: 'Button', active: true, activeVariant } }]),
    ['with icon', { props: { icon: 'i-lucide-rocket' } }],
    ['with leading and icon', { props: { leading: true, icon: 'i-lucide-arrow-left' } }],
    ['with leadingIcon', { props: { leadingIcon: 'i-lucide-arrow-left' } }],
    ['with trailing and icon', { props: { trailing: true, icon: 'i-lucide-arrow-right' } }],
    ['with trailingIcon', { props: { trailingIcon: 'i-lucide-arrow-right' } }],
    ['with avatar', { props: { avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with avatar and leadingIcon', { props: { avatar: { src: 'https://github.com/benjamincanac.png' }, leadingIcon: 'i-lucide-arrow-left' } }],
    ['with avatar and trailingIcon', { props: { avatar: { src: 'https://github.com/benjamincanac.png' }, trailingIcon: 'i-lucide-arrow-right' } }],
    ['with loading', { props: { loading: true } }],
    ['with loading and avatar', { props: { loading: true, avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loading trailing', { props: { loading: true, trailing: true } }],
    ['with loading trailing and avatar', { props: { loading: true, trailing: true, avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loadingIcon', { props: { loading: true, loadingIcon: 'i-lucide-loader' } }],
    ['with disabled', { props: { label: 'Button', disabled: true } }],
    ['with disabled and with link', { props: { label: 'Button', disabled: true, to: '/link' } }],
    ['with disabled and focusableWhenDisabled', { props: { label: 'Button', disabled: true, focusableWhenDisabled: true } }],
    ['with type', { props: { label: 'Button', type: 'submit' } }],
    ['with to', { props: { label: 'Button', to: '/link' } }],
    ['with external href', { props: { label: 'Button', href: 'https://ui.nuxt.com', target: '_blank' } }],
    ['with block', { props: { label: 'Button', block: true } }],
    ['with square', { props: { label: 'Button', square: true } }],
    ['with as', { props: { label: 'Button', as: 'div' } }],
    ['with class', { props: { label: 'Button', class: 'rounded-full font-bold' } }],
    ['with activeClass', { props: { label: 'Button', active: true, activeClass: 'font-bold' } }],
    ['with inactiveClass', { props: { label: 'Button', active: false, inactiveClass: 'font-light' } }],
    ['with ui', { props: { label: 'Button', ui: { label: 'font-bold' } } }],
    // Slots
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with default slot state', { slots: { default: ({ state }: any) => `disabled ${state.disabled} pending ${state.pending}` } }],
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }]
  ])

  test('with loading-auto works', async () => {
    let resolve: any | null = null
    const wrapper = await mountSuspended({
      components: { Button },
      setup() {
        function onClick() {
          return new Promise(res => resolve = res)
        }

        return { onClick }
      },
      template: `
        <Button loading-auto @click="onClick"> Click </Button>
      `
    })

    const button = wrapper.find('button')
    button.trigger('click')
    await flushPromises()

    const icon = wrapper.findComponent({ name: 'Icon' })

    expect(icon.classes()).toContain('animate-spin')
    expect(icon?.vm?.name).toBe('i-lucide-loader-circle')

    resolve?.(null)
  })

  test('goes pending while the Promise of @click runs', async () => {
    let resolve: any | null = null
    const onClick = vi.fn(() => new Promise(res => resolve = res))
    const wrapper = await mountSuspended(Button, { props: { label: 'Save', onClick } })

    const button = wrapper.find('button')
    await button.trigger('click')
    await flushPromises()

    expect(button.attributes()).toMatchObject({ 'data-pending': '', 'aria-busy': 'true', 'aria-disabled': 'true' })
    // Stays focusable, a pending button isn't natively disabled
    expect(button.attributes('disabled')).toBeUndefined()
    expect(button.attributes('data-disabled')).toBeUndefined()
    // No loading icon without `loading-auto`
    expect(wrapper.findComponent({ name: 'Icon' }).exists()).toBe(false)

    await button.trigger('click')
    expect(onClick).toHaveBeenCalledOnce()

    resolve?.(null)
    await flushPromises()

    expect(button.attributes('data-pending')).toBeUndefined()
    expect(button.attributes('aria-busy')).toBeUndefined()
  })

  test('passes the click details to @click', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Button, { props: { label: 'Button', onClick } })

    await wrapper.find('button').trigger('click')

    expect(onClick).toHaveBeenCalledWith(expect.any(MouseEvent), { source: expect.any(String) })
  })

  test('gives the state to its slots', async () => {
    const wrapper = await mountSuspended(Button, {
      props: { onClick: () => Promise.reject(new Error('click error')) },
      slots: { default: ({ state }: any) => state.pending ? 'Saving' : state.error ? 'Try again' : 'Save' }
    })

    expect(wrapper.text()).toBe('Save')

    wrapper.find('button').trigger('click')
    await nextTick()
    expect(wrapper.text()).toBe('Saving')

    await flushPromises()
    expect(wrapper.text()).toBe('Try again')
  })

  test('does not run @click when disabled', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Button, { props: { label: 'Button', disabled: true, focusableWhenDisabled: true, onClick } })

    const button = wrapper.find('button')
    await button.trigger('click')

    expect(onClick).not.toHaveBeenCalled()
    expect(button.attributes('aria-disabled')).toBe('true')
    expect(button.attributes('disabled')).toBeUndefined()
  })

  test('keeps a loading button focusable', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Button, { props: { label: 'Button', loading: true, onClick } })

    const button = wrapper.find('button')
    await button.trigger('click')

    expect(onClick).not.toHaveBeenCalled()
    expect(button.attributes()).toMatchObject({ 'aria-disabled': 'true', 'data-disabled': '' })
    expect(button.attributes('disabled')).toBeUndefined()
  })

  test('does not navigate when a link is disabled', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Button, { props: { label: 'Button', to: '/link', disabled: true, onClick } })

    const link = wrapper.find('a')
    const event = new MouseEvent('click', { bubbles: true, cancelable: true })
    link.element.dispatchEvent(event)

    expect(onClick).not.toHaveBeenCalled()
    expect(event.defaultPrevented).toBe(true)
    expect(link.attributes()).toMatchObject({ 'href': '/link', 'aria-disabled': 'true', 'tabindex': '-1' })
  })

  test('takes the data-slot a caller gives it, and its own without one', async () => {
    const own = await mountSuspended(Button, { props: { label: 'Button' } })
    const given = await mountSuspended(Button, { props: { label: 'Button' }, attrs: { 'data-slot': 'alert-close' } })

    expect(own.find('button').attributes('data-slot')).toBe('button')
    expect(given.find('button').attributes('data-slot')).toBe('alert-close')
  })

  test('does not render the UI SDK options as attributes', async () => {
    const wrapper = await mountSuspended(Button, { props: { label: 'Button', debug: false, pendingAnnouncement: 'Saving', focusableWhenDisabled: true } })

    expect(Object.keys(wrapper.find('button').attributes()).sort()).toEqual(['class', 'data-slot', 'type'])
  })

  test.each([
    ['sync', () => {
      throw new Error('click error')
    }],
    ['async', () => Promise.reject(new Error('click error'))]
  ])('propagates %s click handler errors to onErrorCaptured', async (_, onClick) => {
    const onError = vi.fn(() => false)
    const wrapper = await mountSuspended({
      components: { Button },
      setup() {
        onErrorCaptured(onError)

        return { onClick }
      },
      template: `
        <Button loading-auto @click="onClick"> Click </Button>
      `
    })

    wrapper.find('button').trigger('click')
    await flushPromises()

    expect(onError).toHaveBeenCalledOnce()
    expect(wrapper.findComponent({ name: 'Icon' }).exists()).toBe(false)
  })

  test('with loading-auto works with forms', async () => {
    let resolve: any | null = null
    const wrapper = await mountSuspended({
      components: { Button, UForm },
      setup() {
        function onSubmit() {
          return new Promise(res => resolve = res)
        }

        const form = ref()
        return { form, onSubmit }
      },
      template: `
        <UForm :state="{}" ref="form" @submit="onSubmit">
          <Button type="submit" loading-auto> Click </Button>
        </UForm>
      `
    })

    const form = wrapper.setupState.form
    form.value.submit()
    await flushPromises()

    const icon = wrapper.findComponent({ name: 'Icon' })

    expect(icon.classes()).toContain('animate-spin')
    expect(icon?.vm?.name).toBe('i-lucide-loader-circle')

    resolve?.(null)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Button, {
      props: {
        label: 'Button',
        avatar: {
          src: 'https://github.com/benjamincanac.png',
          alt: 'Benjamin Canac'
        },
        trailingIcon: 'i-lucide-arrow-right'

      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('replaces a slot class through a `:ui` function', async () => {
    const wrapper = await mountSuspended(Button, {
      props: {
        label: 'Button',
        ui: { label: () => 'text-3xl font-bold' }
      }
    })

    const label = wrapper.get('[data-slot="button-label"]')
    expect(label.classes()).toContain('text-3xl')
    // The default `truncate` class is dropped, not merged.
    expect(label.classes()).not.toContain('truncate')
  })
})
