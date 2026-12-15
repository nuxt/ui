import { defineComponent, ref } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import Carousel from '../../src/runtime/components/Carousel.vue'
import { createCarouselController } from '../../src/runtime/composables/createCarouselController'
import fr from '../../src/runtime/locale/fr'

const CarouselWrapper = defineComponent({
  components: {
    UCarousel: Carousel as any
  },
  template: `<UCarousel v-slot="{ item }" aria-label="Photos">
  <img :src="item.src" :alt="item.alt" width="300" height="300" class="rounded-lg">
</UCarousel>`
})

describe('Carousel', () => {
  const items = [
    { src: 'https://picsum.photos/600/600?random=1', alt: 'Image 1' },
    { src: 'https://picsum.photos/600/600?random=2', alt: 'Image 2' },
    { src: 'https://picsum.photos/600/600?random=3', alt: 'Image 3' },
    { src: 'https://picsum.photos/600/600?random=4', alt: 'Image 4' },
    { src: 'https://picsum.photos/600/600?random=5', alt: 'Image 5' },
    { src: 'https://picsum.photos/600/600?random=6', alt: 'Image 6' }
  ]

  const props = { items }

  // First in the file and unmounted after: `useLocale` is shared on the client, so a
  // mounted component from an earlier test would keep serving its `en` context.
  it.each([
    ['without dots', { arrows: true }],
    ['with dots', { arrows: true, dots: true }]
  ])('translates every label %s', async (_, extraProps) => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items, ...extraProps },
      global: { provide: { [Symbol.for('nuxt-ui.locale-context')]: ref(fr) } }
    })
    await flushPromises()

    const labels = wrapper.findAll('[aria-label], [aria-roledescription]').flatMap(el => [el.attributes('aria-label'), el.attributes('aria-roledescription')]).filter(Boolean)
    expect(labels.length).toBeGreaterThan(0)
    expect(labels.filter(label => /slide|carousel|choose|previous|next|\bof\b/i.test(label!))).toEqual([])
    expect(wrapper.find('[data-slot="carousel"]').attributes('aria-roledescription')).toBe('carrousel')

    wrapper.unmount()
  })

  renderEach(CarouselWrapper, [
    // Props
    ['with items', { props }],
    ['with orientation vertical', { props: { ...props, orientation: 'vertical' } }],
    ['with autoHeight', { props: { ...props, autoHeight: true } }],
    ['with arrows', { props: { ...props, arrows: true } }],
    ['with prev', { props: { ...props, arrows: true, prev: { color: 'primary' } } }],
    ['with prevIcon', { props: { ...props, arrows: true, prevIcon: 'i-lucide-arrow-left' } }],
    ['with next', { props: { ...props, arrows: true, next: { color: 'primary' } } }],
    ['with nextIcon', { props: { ...props, arrows: true, nextIcon: 'i-lucide-arrow-right' } }],
    ['with dots', { props: { ...props, dots: true } }],
    ['with defaultPage', { props: { ...props, dots: true, defaultPage: 3 } }],
    ['with disabled', { props: { ...props, arrows: true, dots: true, disabled: true } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'w-full max-w-xs' } }],
    ['with ui', { props: { ...props, ui: { viewport: 'h-[320px]' } } }]
  ])

  it('emits update:page and page-change with a reason when navigating', async () => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items, arrows: true, dots: true }
    })

    await wrapper.find('[data-slot="carousel-next"]').trigger('click')
    await flushPromises()
    expect(wrapper.emitted('update:page')?.[0]?.[0]).toBe(2)
    expect((wrapper.emitted('pageChange')?.[0]?.[1] as { reason: string }).reason).toBe('next-press')

    await wrapper.findAll('[data-slot="carousel-indicator"]')[4]!.trigger('click')
    await flushPromises()
    expect(wrapper.emitted('update:page')?.[1]?.[0]).toBe(5)
    expect((wrapper.emitted('pageChange')?.[1]?.[1] as { reason: string }).reason).toBe('item-press')
  })

  it('runs the onClick of the arrows and still pages', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Carousel, {
      props: { items, arrows: true, prev: { onClick }, next: { onClick } }
    })

    await wrapper.find('[data-slot="carousel-next"]').trigger('click')
    await flushPromises()
    await wrapper.find('[data-slot="carousel-previous"]').trigger('click')
    await flushPromises()

    expect(onClick).toHaveBeenCalledTimes(2)
    expect(wrapper.emitted('update:page')).toEqual([[2], [1]])
  })

  it('keeps the page when page-change is canceled', async () => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items: items, arrows: true, onPageChange: (_: number, details: { cancel: () => void }) => details.cancel() }
    })

    await wrapper.find('[data-slot="carousel-next"]').trigger('click')
    await flushPromises()
    expect(wrapper.emitted('pageChange')).toHaveLength(1)
    expect(wrapper.emitted('update:page')).toBeUndefined()
  })

  it('renders the arrows as buttons that stay focusable at the ends', async () => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items, arrows: true }
    })

    const previous = wrapper.find('[data-slot="carousel-previous"]')
    expect(previous.element.tagName).toBe('BUTTON')
    expect(previous.attributes('aria-label')).toBe('Prev')
    expect(previous.attributes('aria-disabled')).toBe('true')
    expect(previous.attributes('disabled')).toBeUndefined()
    expect(wrapper.find('[data-slot="carousel-next"]').attributes('aria-label')).toBe('Next')
  })

  it('labels each slide by its position', async () => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items }
    })

    const slides = wrapper.findAll('[data-slot="carousel-item"]')
    expect(slides.map(slide => slide.attributes('role'))).toEqual(Array(6).fill('group'))
    expect(slides.map(slide => slide.attributes('aria-label'))).toEqual(['1 of 6', '2 of 6', '3 of 6', '4 of 6', '5 of 6', '6 of 6'])
    expect(wrapper.find('[data-slot="carousel"]').attributes('role')).toBe('region')
  })

  it('renders the dots as tabs with one tab stop', async () => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items, dots: true }
    })

    expect(wrapper.find('[data-slot="carousel-indicator-group"]').attributes('role')).toBe('tablist')
    const dots = wrapper.findAll('[data-slot="carousel-indicator"]')
    expect(dots.map(dot => dot.attributes('role'))).toEqual(Array(6).fill('tab'))
    expect(dots.map(dot => dot.attributes('tabindex'))).toEqual(['0', '-1', '-1', '-1', '-1', '-1'])
    expect(dots[0]!.attributes('aria-selected')).toBe('true')
    expect(dots[0]!.attributes('data-selected')).toBe('')
    expect(dots[0]!.attributes('aria-label')).toBe('1 of 6')
  })

  it('renders the indicator slot in each dot', async () => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items, dots: true, defaultPage: 2 },
      slots: { indicator: ({ page, selected }: { page: number, selected: boolean }) => `${page}:${selected}` }
    })
    await flushPromises()

    expect(wrapper.findAll('[data-slot="carousel-indicator"]').map(dot => dot.text())).toEqual(['1:false', '2:true', '3:false', '4:false', '5:false', '6:false'])
  })

  // Pages come from layout measurement, which happy-dom doesn't do, so `active` and `inView` stay false here
  it('gives the default slot the item and the state of each slide', async () => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items },
      slots: { default: ({ item, index, active, inView }: { item: unknown, index: number, active: boolean, inView: boolean }) => `${(item as { alt: string }).alt}:${index}:${typeof active}:${typeof inView}` }
    })
    await flushPromises()

    expect(wrapper.findAll('[data-slot="carousel-item"]').map(slide => slide.text())).toEqual(items.map((item, index) => `${item.alt}:${index}:boolean:boolean`))
  })

  it('exposes its controller', async () => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items }
    })
    const { controller } = wrapper.vm as unknown as { controller: ReturnType<typeof createCarouselController> }

    expect(controller.getPage()).toBe(1)
    expect(controller.canPrevious()).toBe(false)
    expect(controller.next()).toBe(true)
    await flushPromises()
    expect(wrapper.emitted('update:page')?.[0]?.[0]).toBe(2)
    expect((wrapper.emitted('pageChange')?.[0]?.[1] as { reason: string }).reason).toBe('imperative')
    expect(controller.setPage(5)).toBe(true)
    await flushPromises()
    expect(wrapper.emitted('update:page')?.[1]?.[0]).toBe(5)
  })

  it('takes a controller from outside', async () => {
    const controller = createCarouselController()
    const wrapper = await mountSuspended(Carousel, {
      props: { items, controller }
    })

    expect(controller.setPage(3)).toBe(true)
    await flushPromises()
    expect(wrapper.emitted('update:page')?.[0]?.[0]).toBe(3)
  })

  it('starts and stops rotation', async () => {
    const wrapper = await mountSuspended(Carousel, {
      props: { items, interval: 2000 }
    })
    const { controller } = wrapper.vm as unknown as { controller: ReturnType<typeof createCarouselController> }

    expect(wrapper.find('[data-slot="carousel"]').attributes('style')).toContain('--carousel-interval: 2000ms')
    expect(controller.play()).toBe(true)
    await flushPromises()
    expect(wrapper.emitted('update:playing')?.[0]?.[0]).toBe(true)
    expect(wrapper.find('[data-slot="carousel"]').attributes('data-playing')).toBe('')
    expect(controller.pause()).toBe(true)
    await flushPromises()
    expect(wrapper.emitted('update:playing')?.[1]?.[0]).toBe(false)
  })

  it.each([
    ['horizontal', true],
    ['vertical', false]
  ] as const)('follows the page height with autoHeight when %s', async (orientation, follows) => {
    const wrapper = await mountSuspended(Carousel, { props: { ...props, autoHeight: true, orientation } })

    expect(wrapper.find('[data-slot="carousel-viewport"]').classes().includes('h-(--carousel-page-height)')).toBe(follows)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(CarouselWrapper, {
      props: {
        items,
        arrows: true,
        dots: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
