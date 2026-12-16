import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UUser from '../../src/runtime/components/User.vue'
import { User, UserAvatar, UserWrapper, UserName, UserDescription } from '../../src/runtime/parts/user'

describe('User parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(User, props.root, () => [
      h(UserAvatar, { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin', size: props.root.size ?? 'md' }),
      h(UserWrapper, () => [h(UserName, () => 'Benjamin'), h(UserDescription, () => 'Maintainer')])
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="user"] > [data-slot="user-wrapper"] > [data-slot="user-name"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a size and a vertical orientation', { size: 'xl', orientation: 'vertical' }]
  ])('gives each part the classes UUser gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: variants } })
    const user = await mountSuspended(UUser, { props: { name: 'Benjamin', description: 'Maintainer', avatar: { src: 'https://github.com/benjamincanac.png' }, ...variants } as any })

    for (const slot of ['user', 'user-wrapper', 'user-name', 'user-description']) {
      expect(classes(parts, slot), slot).toEqual(classes(user, slot))
    }
  })
})
