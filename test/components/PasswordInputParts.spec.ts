import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UPasswordInput from '../../src/runtime/components/PasswordInput.vue'
import { PasswordInput, PasswordInputControl, PasswordInputToggle, PasswordInputTrailing, unstyled } from '../../src/runtime/parts/password-input'

describe('PasswordInput parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(PasswordInput, { trailing: true, ...props.root }, () => [
      h(PasswordInputControl, { 'aria-label': 'Password' }),
      h(PasswordInputTrailing, null, () => h(PasswordInputToggle))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="password-input"] > [data-slot="password-input-trailing"] > [data-slot="password-input-toggle"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UPasswordInput gives it', async () => {
    const parts = await mountSuspended(Composed)
    const input = await mountSuspended(UPasswordInput)

    for (const slot of ['password-input', 'password-input-control', 'password-input-trailing', 'password-input-toggle']) {
      expect(classes(parts, slot), slot).toEqual(classes(input, slot))
    }
    expect(parts.find('[data-slot="password-input-toggle"]').attributes('aria-label')).toBe('Show password')
  })

  it('shows the password with the toggle', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.find('[data-slot="password-input-toggle"]').trigger('click')
    expect(wrapper.find('[data-slot="password-input-control"]').attributes('type')).toBe('text')
    expect(wrapper.find('[data-slot="password-input-toggle"]').attributes('aria-pressed')).toBe('true')
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(PasswordInput, { class: 'w-60', ui: { control: 'font-mono' } }, () => h(PasswordInputControl, { 'class': 'tracking-wide', 'aria-label': 'Password' }))
    }))

    expect(wrapper.find('[data-slot="password-input"]').classes()).toContain('w-60')
    expect(wrapper.find('[data-slot="password-input-control"]').classes()).toEqual(expect.arrayContaining(['font-mono', 'tracking-wide']))
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, null, () => [h(unstyled.Control, { 'aria-label': 'Password' }), h(unstyled.Toggle, { 'aria-label': 'Show password' }, () => 'Show')])
    }))

    expect(wrapper.find('[data-slot="password-input-control"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="password-input-toggle"]').text()).toBe('Show')
  })

  it('types the root with the options of UI SDK, and the toggle with the props of the Button', () => {
    type RootProps = ComponentProps<typeof PasswordInput>

    expectTypeOf<RootProps>().toHaveProperty('defaultVisible')
    expectTypeOf<RootProps>().toHaveProperty('autoComplete')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof PasswordInputToggle>>().toHaveProperty('icon')
  })
})
