import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UCarousel from '../../src/runtime/components/Carousel.vue'
import { Carousel, CarouselViewport, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselIndicatorGroup, CarouselIndicator, CarouselPlayToggle, createCarouselController, unstyled } from '../../src/runtime/parts/carousel'

describe('Carousel parts', () => {
  const items = ['One', 'Two', 'Three', 'Four']

  // The steps and the dots under the slides, with a play toggle that `UCarousel` doesn't render
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Carousel, { 'aria-label': 'Photos', ...props.root }, () => [
      h(CarouselViewport, () => h(CarouselContent, () => items.map(item => h(CarouselItem, { key: item }, () => item)))),
      h('div', { class: 'flex' }, [
        h(CarouselPrevious),
        h(CarouselPlayToggle, null, { default: ({ state }: { state: { playing: boolean } }) => state.playing ? 'Pause' : 'Play' }),
        h(CarouselNext, { color: 'primary' })
      ]),
      h(CarouselIndicatorGroup, () => items.map((_, index) => h(CarouselIndicator, { key: index, page: index + 1 })))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="carousel"] > .flex > [data-slot="carousel-next"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="carousel"]').attributes('aria-label')).toBe('Photos')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UCarousel gives it', async () => {
    const parts = await mountSuspended(Composed)
    const carousel = await mountSuspended(UCarousel, { props: { items, arrows: true, dots: true } })

    for (const slot of ['carousel', 'carousel-viewport', 'carousel-content', 'carousel-item', 'carousel-previous', 'carousel-indicator-group', 'carousel-indicator']) {
      expect(classes(parts, slot), slot).toEqual(classes(carousel, slot))
    }
  })

  it('passes the orientation to the parts', async () => {
    const parts = await mountSuspended(Composed, { props: { root: { orientation: 'vertical' } } })
    const carousel = await mountSuspended(UCarousel, { props: { items, arrows: true, orientation: 'vertical' } })

    for (const slot of ['carousel-viewport', 'carousel-item', 'carousel-previous']) {
      expect(classes(parts, slot), slot).toEqual(classes(carousel, slot))
    }
  })

  it('steps, goes to a page and toggles the rotation', async () => {
    const controller = createCarouselController()
    const wrapper = await mountSuspended(Composed, { props: { root: { controller } } })

    expect(wrapper.find('[data-slot="carousel-previous"]').attributes('aria-label')).toBe('Prev')
    await wrapper.find('[data-slot="carousel-next"]').trigger('click')
    await flushPromises()
    expect(controller.getPage()).toBe(2)

    await wrapper.findAll('[data-slot="carousel-indicator"]')[3]!.trigger('click')
    await flushPromises()
    expect(controller.getPage()).toBe(4)

    const toggle = wrapper.find('[data-slot="carousel-play-toggle"]')
    expect(toggle.text()).toBe('Play')
    await toggle.trigger('click')
    await flushPromises()
    expect(controller.isPlaying()).toBe(true)
    expect(toggle.text()).toBe('Pause')
  })

  it('steps from outside the carousel through a controller', async () => {
    const controller = createCarouselController()
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h('div', [
        h('header', [h(CarouselPrevious, { controller }), h(CarouselNext, { controller })]),
        h(Carousel, { 'aria-label': 'Photos', controller }, () => h(CarouselViewport, () => h(CarouselContent, () => items.map(item => h(CarouselItem, { key: item }, () => item)))))
      ])
    }))

    const next = wrapper.find('header [data-slot="carousel-next"]')
    expect(next.attributes('aria-label')).toBe('Next')
    // A step outside the carousel keeps the button's look, not the position the carousel gives its own steps
    expect(next.classes()).not.toContain('absolute')
    await next.trigger('click')
    await flushPromises()
    expect(controller.getPage()).toBe(2)
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Carousel, { 'class': 'w-96', 'ui': { item: 'basis-1/2' }, 'aria-label': 'Photos' }, () => h(CarouselViewport, { class: 'rounded-lg' }, () => h(CarouselContent, () => h(CarouselItem, () => 'One'))))
    }))

    expect(wrapper.find('[data-slot="carousel"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="carousel-viewport"]').classes()).toContain('rounded-lg')
    expect(wrapper.find('[data-slot="carousel-item"]').classes()).toContain('basis-1/2')
  })

  it('styles a part from a kebab-case variant, without an attribute', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Carousel, { 'aria-label': 'Photos' }, () => h(CarouselViewport, { 'auto-height': true }, () => h(CarouselContent)))
    }))

    const viewport = wrapper.find('[data-slot="carousel-viewport"]')
    expect(viewport.classes()).toContain('h-(--carousel-page-height)')
    expect(viewport.attributes('auto-height')).toBeUndefined()
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, { 'aria-label': 'Photos' }, () => h(unstyled.Viewport, () => h(unstyled.Content, () => h(unstyled.Item, () => 'One'))))
    }))

    expect(wrapper.find('[role="region"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[role="group"]').text()).toBe('One')
  })

  it('types the root with the options of UI SDK, and a button part with its UI SDK props and the props of the Button', () => {
    type RootProps = ComponentProps<typeof Carousel>

    expectTypeOf<RootProps>().toHaveProperty('page')
    expectTypeOf<RootProps>().toHaveProperty('slidesPerPage')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof CarouselIndicator>>().toHaveProperty('page')
    expectTypeOf<ComponentProps<typeof CarouselNext>>().toHaveProperty('color')
    expectTypeOf<ComponentProps<typeof CarouselNext>>().toHaveProperty('icon')
  })
})
