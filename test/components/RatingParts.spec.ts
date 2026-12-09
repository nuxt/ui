import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import URating from '../../src/runtime/components/Rating.vue'
import { Rating, RatingItem, RatingIndicator, RatingIcon, RatingEmptyIcon, unstyled } from '../../src/runtime/parts/rating'

describe('Rating parts', () => {
  // One icon per star, filled from the indicator, like `URating`
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Rating, { 'defaultValue': 3, 'aria-label': 'Rating', ...props.root }, () => h(RatingItem, null, () => [
      h(RatingEmptyIcon, { name: 'i-lucide-heart' }),
      h(RatingIndicator, null, () => h(RatingIcon, { name: 'i-lucide-heart' }))
    ]))
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.findAll('[data-slot="rating"] > [data-slot="rating-item"]')).toHaveLength(5)
    expect(wrapper.findAll('[data-slot="rating-item"] > [data-slot="rating-indicator"]')).toHaveLength(5)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes URating gives it', async () => {
    const parts = await mountSuspended(Composed)
    const rating = await mountSuspended(URating, { props: { defaultValue: 3, icon: 'i-lucide-heart' } })

    for (const slot of ['rating', 'rating-item', 'rating-indicator', 'rating-icon', 'rating-empty-icon']) {
      expect(classes(parts, slot), slot).toEqual(classes(rating, slot))
    }
  })

  it('picks a score', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.findAll('[role="radio"]')[4]!.trigger('click')
    expect(wrapper.findAll('[role="radio"]')[4]!.attributes('aria-checked')).toBe('true')
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { class: 'gap-2', ui: { item: 'size-8' } } } })

    expect(wrapper.find('[data-slot="rating"]').classes()).toContain('gap-2')
    expect(wrapper.find('[data-slot="rating-item"]').classes()).toContain('size-8')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, { 'aria-label': 'Rating' }, () => h(unstyled.Item, null, () => '★'))
    }))

    expect(wrapper.find('[data-slot="rating-item"]').attributes('class')).toBeUndefined()
  })

  it('types the root with the options of UI SDK and the variants of the theme', () => {
    type RootProps = ComponentProps<typeof Rating>

    expectTypeOf<RootProps>().toHaveProperty('max')
    expectTypeOf<RootProps>().toHaveProperty('deselectable')
    expectTypeOf<RootProps>().toHaveProperty('size')
    expectTypeOf<RootProps>().toHaveProperty('ui')
  })
})
