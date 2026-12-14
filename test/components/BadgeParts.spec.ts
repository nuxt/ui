import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UBadge from '../../src/runtime/components/Badge.vue'
import UButtonGroup from '../../src/runtime/components/ButtonGroup.vue'
import { Badge, BadgeLabel, BadgeLeadingIcon, BadgeTrailingIcon } from '../../src/runtime/parts/badge'

describe('Badge parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Badge, props.root, () => [
      h(BadgeLeadingIcon, { name: 'i-lucide-rocket' }),
      h(BadgeLabel, () => 'Badge'),
      h(BadgeTrailingIcon, { name: 'i-lucide-arrow-right' })
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="badge"]').element.tagName).toBe('SPAN')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a color, a variant and a size', { color: 'neutral', variant: 'outline', size: 'lg' }]
  ])('gives each part the classes UBadge gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: variants } })
    const badge = await mountSuspended(UBadge, { props: { label: 'Badge', leadingIcon: 'i-lucide-rocket', trailingIcon: 'i-lucide-arrow-right', ...variants } as any })

    for (const slot of ['badge', 'badge-leading-icon', 'badge-label', 'badge-trailing-icon']) {
      expect(classes(parts, slot), slot).toEqual(classes(badge, slot))
    }
  })

  it('takes its size from the ButtonGroup around it', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(UButtonGroup, { size: 'xl' }, () => [h(Badge, () => h(BadgeLabel, () => 'Badge')), h(UBadge, { label: 'Badge' })])
    }))

    const [parts, badge] = wrapper.findAll('[data-slot="badge"]')
    expect(parts!.classes().sort()).toEqual(badge!.classes().sort())
  })
})
