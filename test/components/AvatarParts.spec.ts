import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UAvatar from '../../src/runtime/components/Avatar.vue'
import { Avatar, AvatarImage, AvatarFallback, AvatarIcon, unstyled } from '../../src/runtime/parts/avatar'

describe('Avatar parts', () => {
  // Initials and an icon side by side in the fallback, which `UAvatar` can't render
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Avatar, { size: 'lg', ...props.root }, () => [
      h(AvatarImage, { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' }),
      h(AvatarFallback, () => [h(AvatarIcon, { name: 'i-lucide-user' }), 'BC'])
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="avatar"] > [data-slot="avatar-fallback"] > [data-slot="avatar-icon"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UAvatar gives it', async () => {
    const parts = await mountSuspended(Composed)
    const avatar = await mountSuspended(UAvatar, { props: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac', size: 'lg' } })
    const icon = await mountSuspended(UAvatar, { props: { icon: 'i-lucide-user', size: 'lg' } })

    for (const slot of ['avatar', 'avatar-image', 'avatar-fallback']) {
      expect(classes(parts, slot), slot).toEqual(classes(avatar, slot))
    }
    expect(classes(parts, 'avatar-icon')).toEqual(classes(icon, 'avatar-icon'))
  })

  it('shows the image once it loads', async () => {
    // Attached: UI SDK only tracks an image that is in the document
    const wrapper = await mountSuspended(Composed, { attachTo: document.body })

    await wrapper.find('[data-slot="avatar-image"]').trigger('load')
    await flushPromises()

    expect(wrapper.find('[data-slot="avatar"]').attributes('data-loading-status')).toBe('loaded')
    expect(wrapper.find('[data-slot="avatar-fallback"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('takes `ui`, `class` and `as` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Avatar, { as: 'div', class: 'rounded-md', ui: { fallback: 'font-bold' } }, () => h(AvatarFallback, { class: 'text-xs' }, () => 'BC'))
    }))

    expect(wrapper.find('div[data-slot="avatar"]').classes()).toContain('rounded-md')
    expect(wrapper.find('[data-slot="avatar-fallback"]').classes()).toEqual(expect.arrayContaining(['font-bold', 'text-xs']))
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, () => h(unstyled.Fallback, () => 'BC'))
    }))

    expect(wrapper.find('[data-slot="avatar"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="avatar-fallback"]').text()).toBe('BC')
  })

  it('types the root with the variants of the theme and the options of UI SDK', () => {
    type RootProps = ComponentProps<typeof Avatar>

    expectTypeOf<RootProps>().toHaveProperty('size')
    expectTypeOf<RootProps>().toHaveProperty('onLoadingStatusChange')
    expectTypeOf<ComponentProps<typeof AvatarFallback>>().toHaveProperty('delay')
  })
})
