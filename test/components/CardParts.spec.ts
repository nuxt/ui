import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { computed, defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UCard from '../../src/runtime/components/Card.vue'
import theme from '../../src/runtime/theme/card'
import { tv } from '../../src/runtime/utils/tv'
import { Card, CardHeader, CardTitle, CardDescription, CardBody, CardFooter, useCardParts } from '../../src/runtime/parts/card'

describe('Card parts', () => {
  // A card with an action next to its title, which `UCard` can't hold
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Card, props.root, () => [
      h(CardHeader, () => [h(CardTitle, () => 'Title'), h(CardDescription, () => 'Description'), h('button', 'Edit')]),
      h(CardBody, () => 'Body'),
      h(CardFooter, () => 'Footer')
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="card"] > [data-slot="card-header"] > [data-slot="card-title"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a variant', { variant: 'soft' }]
  ])('gives each part the classes UCard gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: variants } })
    const card = await mountSuspended(UCard, { props: { title: 'Title', description: 'Description', ...variants } as any, slots: { default: () => 'Body', footer: () => 'Footer' } })

    for (const slot of ['card', 'card-header', 'card-title', 'card-description', 'card-body', 'card-footer']) {
      expect(classes(parts, slot), slot).toEqual(classes(card, slot))
    }
  })

  it('takes `ui`, `class` and `as` on the root, `as` on the title and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Card, { as: 'article', class: 'max-w-sm', ui: { body: 'p-2' } }, () => [
        h(CardTitle, { as: 'h3' }, () => 'Title'),
        h(CardBody, { class: 'text-sm' }, () => 'Body')
      ])
    }))

    const root = wrapper.find('[data-slot="card"]')
    expect(root.element.tagName).toBe('ARTICLE')
    expect(root.classes()).toContain('max-w-sm')
    expect(wrapper.find('[data-slot="card-title"]').element.tagName).toBe('H3')
    expect(wrapper.find('[data-slot="card-body"]').classes()).toEqual(expect.arrayContaining(['p-2', 'text-sm']))
  })

  it('keeps a caller\'s `data-slot` on the root and ignores an unsafe `as`', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Card, { 'as': 'script', 'data-slot': 'pricing' }, () => h(CardBody, { as: 'iframe' }, () => 'Body'))
    }))

    expect(wrapper.find('[data-slot="pricing"]').element.tagName).toBe('DIV')
    expect(wrapper.find('[data-slot="card-body"]').element.tagName).toBe('DIV')
  })

  it('refuses a part outside its root', async () => {
    await expect(mountSuspended(defineComponent({ setup: () => () => h(CardTitle, () => 'Title') }))).rejects.toThrow('<CardTitle> must be used inside <Card>.')
  })

  it('gives the parts the classes from a component of the app', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        useCardParts(computed(() => tv(theme)({ variant: 'subtle' }) as any), () => ({ title: 'text-lg' }))
        return () => h('section', h(CardTitle, () => 'Title'))
      }
    }))

    expect(wrapper.find('[data-slot="card-title"]').classes()).toContain('text-lg')
  })

  it('types the root with the variants', () => {
    type RootProps = ComponentProps<typeof Card>

    expectTypeOf<RootProps['variant']>().toEqualTypeOf<'solid' | 'outline' | 'soft' | 'subtle' | undefined>()
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<RootProps>().toHaveProperty('as')
    expectTypeOf<ComponentProps<typeof CardTitle>>().toHaveProperty('as')
  })
})
