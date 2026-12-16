import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UEmpty from '../../src/runtime/components/Empty.vue'
import { Empty, EmptyHeader, EmptyAvatar, EmptyTitle, EmptyDescription, EmptyBody, EmptyActions, EmptyFooter } from '../../src/runtime/parts/empty'

describe('Empty parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Empty, props.root, () => [
      h(EmptyHeader, () => [h(EmptyAvatar, { icon: 'i-lucide-inbox' }), h(EmptyTitle, () => 'No messages'), h(EmptyDescription, () => 'Description')]),
      h(EmptyBody, () => h(EmptyActions, () => h('button', 'Compose'))),
      h(EmptyFooter, () => 'Footer')
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="empty"] > [data-slot="empty-header"] > [data-slot="empty-title"]').element.tagName).toBe('H2')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a variant and a size', { variant: 'soft', size: 'xl' }]
  ])('gives each part the classes UEmpty gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: variants } })
    const empty = await mountSuspended(UEmpty, { props: { icon: 'i-lucide-inbox', title: 'No messages', description: 'Description', actions: [{ label: 'Compose' }], ...variants } as any, slots: { footer: () => 'Footer' } })

    for (const slot of ['empty', 'empty-header', 'empty-title', 'empty-description', 'empty-body', 'empty-actions', 'empty-footer']) {
      expect(classes(parts, slot), slot).toEqual(classes(empty, slot))
    }
  })

  it('refuses a part outside its root', async () => {
    await expect(mountSuspended(defineComponent({ setup: () => () => h(EmptyTitle, () => 'Title') }))).rejects.toThrow('<EmptyTitle> must be used inside <Empty>.')
  })
})
