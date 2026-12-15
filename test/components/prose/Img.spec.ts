import { describe, it, expect, vi, afterEach } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import { createImage } from '@nuxt/image/runtime'
import ipx from '@nuxt/image/runtime/providers/ipx'
import ipxStatic from '@nuxt/image/runtime/providers/ipxStatic'
import none from '@nuxt/image/runtime/providers/none'
import netlifyImageCdn from '@nuxt/image/runtime/providers/netlifyImageCdn'
import Img from '../../../src/runtime/components/prose/Img.vue'

const image = vi.hoisted(() => ({ component: 'img' as any, useImage: undefined as any }))

vi.mock('#build/ui-image-component', () => ({
  get default() {
    return image.component
  },
  get useImage() {
    return image.useImage
  }
}))

mockNuxtImport('useRuntimeConfig', original => () => {
  const config = original()
  return { ...config, app: { ...config.app, baseURL: '/base/' } }
})

function useNuxtImage(provider: string) {
  const $img = createImage({
    provider,
    providers: Object.fromEntries(Object.entries({ ipx, ipxStatic, none, netlifyImageCdn }).map(([name, setup]) => [name, { setup, defaults: {} }])),
    presets: {},
    alias: {},
    domains: [],
    nuxt: { baseURL: '/base/' }
  } as any)

  image.component = defineComponent({
    name: 'NuxtImg',
    props: { src: String, provider: String },
    setup: props => () => h('img', { src: $img(props.src!, {}, { provider: props.provider }) })
  })
  image.useImage = () => $img
}

describe('ProseImg', () => {
  afterEach(() => {
    image.component = 'img'
    image.useImage = undefined
  })

  it('prepends app.baseURL to the src of a native img', async () => {
    const wrapper = await mountSuspended(Img, {
      props: { src: '/image.png', alt: 'Image', zoom: false }
    })
    expect(wrapper.find('img').attributes('src')).toBe('/base/image.png')
  })

  it.each([
    ['ipx', '/base/_ipx/_/image.png'],
    ['ipxStatic', '/base/_ipx/_/image.png'],
    ['none', '/base/image.png'],
    ['netlifyImageCdn', '/.netlify/images?url=%2Fbase%2Fimage.png']
  ])('applies app.baseURL once with the %s provider', async (provider, src) => {
    useNuxtImage(provider)
    const wrapper = await mountSuspended(Img, {
      props: { src: '/image.png', alt: 'Image', zoom: false }
    })
    expect(wrapper.find('img').attributes('src')).toBe(src)
  })

  it('respects the provider prop', async () => {
    useNuxtImage('ipx')
    const wrapper = await mountSuspended(Img, {
      props: { src: '/image.png', alt: 'Image', zoom: false },
      attrs: { provider: 'none' }
    })
    expect(wrapper.find('img').attributes('src')).toBe('/base/image.png')
  })

  it('zooms the image into a dialog on press, and closes it on a press on the zoomed image', async () => {
    const wrapper = await mountSuspended(Img, {
      props: { src: '/image.png', alt: 'Image' },
      attachTo: document.body
    })

    const trigger = wrapper.find('img')
    expect(trigger.attributes('aria-haspopup')).toBe('dialog')
    expect(trigger.attributes('trigger')).toBeUndefined()

    await trigger.trigger('click')
    await nextTick()

    const dialog = document.querySelector('[role="dialog"]')
    expect(dialog?.getAttribute('aria-label')).toBe('Image')
    expect(dialog?.querySelectorAll('img')).toHaveLength(1)

    ;(document.querySelector('[data-slot="dialog-close"]') as HTMLElement).click()
    await nextTick()
    await nextTick()

    expect(document.querySelector('[role="dialog"]')).toBeNull()

    wrapper.unmount()
  })

  it('closes the zoomed image when the page scrolls', async () => {
    const wrapper = await mountSuspended(Img, {
      props: { src: '/image.png', alt: 'Image' },
      attachTo: document.body
    })

    await wrapper.find('img').trigger('click')
    await nextTick()
    expect(document.querySelector('[role="dialog"]')).not.toBeNull()

    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    await nextTick()

    expect(document.querySelector('[role="dialog"]')).toBeNull()

    wrapper.unmount()
  })

  it('keeps the press that closes the zoom from reaching a link around the image', async () => {
    const onLinkClick = vi.fn((event: MouseEvent) => event.preventDefault())
    const wrapper = await mountSuspended(defineComponent({
      render: () => h('a', { href: '/elsewhere', onClick: onLinkClick }, [h(Img, { src: '/image.png', alt: 'Image' })])
    }), { attachTo: document.body })

    await wrapper.find('img').trigger('click')
    await nextTick()
    onLinkClick.mockClear()

    // The zoom renders inside the link, so the browser would follow it unless the press is cancelled
    const followed = document.querySelector('[data-slot="dialog-close"]')!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await nextTick()
    await nextTick()

    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(followed).toBe(false)
    expect(onLinkClick).not.toHaveBeenCalled()

    wrapper.unmount()
  })
})
