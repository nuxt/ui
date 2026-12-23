import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { renderEach } from '../component-render'
import Avatar from '../../src/runtime/components/Avatar.vue'

describe('Avatar', () => {
  renderEach(Avatar, [
    // Props
    ['with src', { props: { src: 'https://github.com/benjamincanac.png' } }],
    ['with alt', { props: { alt: 'Benjamin Canac' } }],
    ['with alt starting a word with an emoji', { props: { alt: 'Benjamin 👋' } }],
    ['with text', { props: { text: '+1' } }],
    ['with icon', { props: { icon: 'i-lucide-image' } }],
    ['with chip', { props: { chip: { text: '1' } } }],
    ['with chip (boolean)', { props: { alt: 'Benjamin Canac', chip: true } }],
    ['with delay', { props: { alt: 'Benjamin Canac', delay: 600 } }],
    ['with image attributes', { props: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' }, attrs: { 'loading': 'lazy', 'referrerpolicy': 'no-referrer', 'aria-label': 'Profile', 'id': 'avatar' } }],
    ['with as', { props: { as: 'section' } }],
    ['with as (object)', { props: { src: 'https://github.com/benjamincanac.png', as: { root: 'section', img: 'p' } } }],
    ['with as (partial object)', { props: { src: 'https://github.com/benjamincanac.png', as: { img: 'p' } } }],
    ['with class', { props: { class: 'bg-default' } }],
    ['with ui', { props: { ui: { fallback: 'font-bold' } } }],
    ['with custom size', { props: { class: 'size-100', src: 'https://github.com/benjamincanac.png' } }],
    // Slots
    ['with default slot', { slots: { default: '🇫🇷' } }]
  ])

  it('shows the image once it loads and emits each loading status', async () => {
    // Attached: UI SDK only tracks an image that is in the document
    const wrapper = await mountSuspended(Avatar, { props: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' }, attachTo: document.body })
    const image = wrapper.find('[data-slot="avatar-image"]')

    await image.trigger('load')
    await flushPromises()

    expect(wrapper.emitted('loadingStatusChange')?.at(-1)?.[0]).toBe('loaded')
    expect(wrapper.emitted('loadingStatusChange')?.at(-1)?.[1]).toMatchObject({ reason: 'image-load' })
    expect(wrapper.attributes('data-loading-status')).toBe('loaded')
    expect(image.attributes('style')).toBeUndefined()
    expect(wrapper.find('[data-slot="avatar-fallback"]').exists()).toBe(false)

    await image.trigger('error')
    await flushPromises()

    expect(wrapper.emitted('loadingStatusChange')?.at(-1)?.[0]).toBe('error')
    expect(wrapper.find('[data-slot="avatar-fallback"] [aria-hidden="true"]').text()).toBe('BC')
    wrapper.unmount()
  })

  it('names the fallback with the `alt`, not its initials or icon', async () => {
    const initials = await mountSuspended(Avatar, { props: { alt: 'Benjamin Canac' } })
    const fallback = initials.find('[data-slot="avatar-fallback"]')
    expect(fallback.find('[aria-hidden="true"]').text()).toBe('BC')
    expect(fallback.find('.sr-only').text()).toBe('Benjamin Canac')

    const icon = await mountSuspended(Avatar, { props: { alt: 'Benjamin Canac', icon: 'i-lucide-user' } })
    expect(icon.find('[data-slot="avatar-fallback"] .sr-only').text()).toBe('Benjamin Canac')

    // A `text` is what the fallback says
    const text = await mountSuspended(Avatar, { props: { alt: 'Benjamin Canac', text: '+3' } })
    expect(text.find('[data-slot="avatar-fallback"]').text()).toBe('+3')
    expect(text.find('[data-slot="avatar-fallback"] .sr-only').exists()).toBe(false)
  })

  it('gives the fallback slot the loading status', async () => {
    const wrapper = await mountSuspended(Avatar, {
      props: { alt: 'Benjamin Canac' },
      slots: { default: ({ loadingStatus }: { loadingStatus: string }) => loadingStatus }
    })

    expect(wrapper.find('[data-slot="avatar-fallback"]').text()).toBe('idle')
  })

  it('passes image attributes to the image and the others to the root', async () => {
    const wrapper = await mountSuspended(Avatar, {
      props: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' },
      attrs: { 'loading': 'lazy', 'crossorigin': 'anonymous', 'aria-label': 'Profile', 'title': 'Benjamin' }
    })
    const image = wrapper.find('[data-slot="avatar-image"]')

    expect(image.attributes()).toMatchObject({ loading: 'lazy', crossorigin: 'anonymous' })
    expect(wrapper.attributes()).toMatchObject({ 'aria-label': 'Profile', 'title': 'Benjamin' })
    expect(image.attributes('aria-label')).toBeUndefined()
  })

  it('keeps the `data-slot` a parent gives it on the root', async () => {
    const wrapper = await mountSuspended(Avatar, { props: { alt: 'Benjamin Canac' }, attrs: { 'data-slot': 'button-leading-avatar' } })

    expect(wrapper.attributes('data-slot')).toBe('button-leading-avatar')
  })

  it('renders the image as a component, with its props', async () => {
    const Image = defineComponent({
      props: { provider: String },
      setup: (props, { attrs }) => () => h('img', { ...attrs, 'data-provider': props.provider })
    })
    const wrapper = await mountSuspended(Avatar, {
      props: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac', as: { img: Image } },
      attrs: { provider: 'ipx' },
      attachTo: document.body
    })
    const image = wrapper.find('[data-slot="avatar-image"]')

    expect(image.attributes('data-provider')).toBe('ipx')
    expect(wrapper.attributes('provider')).toBeUndefined()

    await image.trigger('load')
    await flushPromises()

    expect(wrapper.attributes('data-loading-status')).toBe('loaded')
    wrapper.unmount()
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Avatar, {
      props: {
        alt: 'Benjamin Canac',
        src: 'https://github.com/benjamincanac.png'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
