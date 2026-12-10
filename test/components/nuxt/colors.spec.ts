import { describe, it, expect, vi, beforeAll, beforeEach, afterEach } from 'vitest'
import type { MockInstance } from 'vitest'
import { effectScope } from 'vue'
import type { EffectScope } from 'vue'
import { flushPromises } from '@vue/test-utils'
import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { createHead, renderDOMHead } from '@unhead/vue/client'
import { legacyPlugins } from '@unhead/vue/legacy'
import { createHead as createServerHead, renderSSRHead } from '@unhead/vue/server'
import type { HeadTag } from '@unhead/vue/types'
import { resolveTags } from '@unhead/vue/utils'
import { injectHead, useAppConfig, useNuxtApp } from '#imports'
import { loadColors } from '#build/ui-colors'
import plugin from '../../../src/runtime/plugins/colors'

vi.mock('#build/ui-colors', () => ({
  colors: undefined,
  loadColors: vi.fn(() => import('tailwindcss/colors').then(m => m.default))
}))

const testContext = vi.hoisted(() => ({ head: undefined as ReturnType<typeof injectHead> | undefined }))
mockNuxtImport<typeof injectHead>('injectHead', original => app => testContext.head ?? original(app))

describe('colors plugin', () => {
  let nuxtApp: ReturnType<typeof useNuxtApp>
  let appConfig: ReturnType<typeof useAppConfig>
  let head: ReturnType<typeof injectHead>
  let clientStyle: string
  let primary: string
  const cleanup: (() => void)[] = []

  function colorsTag() {
    return resolveTags(head).find(tag => tag.props.id === 'nuxt-ui-colors')!
  }

  async function resolveStyle() {
    await flushPromises()
    return colorsTag().textContent!
  }

  beforeAll(async () => {
    nuxtApp = useNuxtApp()
    appConfig = useAppConfig()
    head = injectHead(nuxtApp)
    clientStyle = colorsTag().textContent!
    primary = appConfig.ui.colors.primary
    await head.hooks?.callHook('dom:rendered', { renders: [] })
    removeTemporaryStyles()
  })

  function withBluePrimary(style: string) {
    return style.replace(/(--ui-color-primary-\d+: var\(--color-)[a-z]+-/g, '$1blue-')
  }

  function runPlugin() {
    return scope.run(() => nuxtApp.runWithContext(() => (plugin as any)(nuxtApp)))
  }

  function startSpa() {
    nuxtApp.isHydrating = true
    nuxtApp.payload.serverRendered = false
    return runPlugin()
  }

  function temporaryStyle() {
    return document.querySelector<HTMLStyleElement>('style[data-nuxt-ui-colors]')
  }

  function removeTemporaryStyles() {
    document.querySelectorAll('style[data-nuxt-ui-colors]').forEach(style => style.remove())
  }

  function addNonceMeta() {
    const meta = document.createElement('meta')
    meta.setAttribute('property', 'csp-nonce')
    document.head.appendChild(meta)
    cleanup.push(() => meta.remove())
    return meta
  }

  function onResolve(hook: (ctx: { tags: HeadTag[], tagMap: Map<string, HeadTag> }) => void) {
    cleanup.push(head.hooks!.hook('tags:resolve', hook))
  }

  async function hydrate(ssrStyle: string) {
    const style = document.createElement('style')
    style.id = 'nuxt-ui-colors'
    style.textContent = ssrStyle
    document.head.appendChild(style)
    nuxtApp.isHydrating = true
    nuxtApp.payload.serverRendered = true
    await runPlugin()
  }

  async function finishHydration() {
    nuxtApp.isHydrating = false
    await nuxtApp.callHook('app:suspense:resolve')
  }

  let push: MockInstance<typeof head.push>
  let scope: EffectScope

  function setupHead(plugins?: typeof legacyPlugins) {
    // Nuxt pauses head rendering during SPA hydration. Tests control the first render explicitly.
    head = createHead({ render: () => false, plugins })
    testContext.head = head
    push = vi.spyOn(head, 'push')
  }

  beforeEach(() => {
    scope = effectScope(true)
    setupHead()
    vi.mocked(loadColors).mockClear()
  })

  afterEach(async () => {
    if (nuxtApp.isHydrating && nuxtApp.payload.serverRendered) await finishHydration()
    for (const dispose of cleanup.splice(0)) dispose()
    head.hooks!.callHook('dom:rendered', { renders: [] })
    removeTemporaryStyles()
    for (const result of push.mock.results) {
      result.value.dispose()
    }
    scope.stop()
    testContext.head = undefined
    vi.restoreAllMocks()
    document.getElementById('nuxt-ui-colors')?.remove()
    appConfig.ui.colors.primary = primary
    nuxtApp.isHydrating = false
    nuxtApp.payload.serverRendered = false
  })

  it('reuses the server-rendered style without loading the palette', async () => {
    const ssrStyle = clientStyle.replace(/oklch\([^)]*\)/, '#000')
    await hydrate(ssrStyle)
    await finishHydration()

    expect(await resolveStyle()).toBe(ssrStyle)
    expect(loadColors).not.toHaveBeenCalled()
  })

  it('reuses the server-rendered style when the colors are set before hydration ends', async () => {
    const ssrStyle = withBluePrimary(clientStyle)
    await hydrate(ssrStyle)
    appConfig.ui.colors.primary = 'blue'
    await finishHydration()

    expect(await resolveStyle()).toBe(ssrStyle)
    expect(loadColors).not.toHaveBeenCalled()
  })

  it('regenerates the style once the colors change', async () => {
    await hydrate(clientStyle)
    await finishHydration()
    appConfig.ui.colors.primary = 'red'

    const style = await resolveStyle()
    expect(loadColors).toHaveBeenCalledOnce()
    expect(style).toContain('--ui-color-primary-500: var(--color-red-500, oklch(')
  })

  it('retries loading the palette on the next change after a failure', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.mocked(loadColors).mockRejectedValueOnce(new Error('chunk failed'))
    await hydrate(clientStyle)
    await finishHydration()

    appConfig.ui.colors.primary = 'red'
    expect(await resolveStyle()).toBe(clientStyle)
    expect(error).toHaveBeenCalled()

    appConfig.ui.colors.primary = 'blue'
    expect(await resolveStyle()).toContain('--ui-color-primary-500: var(--color-blue-500, oklch(')
    expect(loadColors).toHaveBeenCalledTimes(2)
  })

  it('registers the style without fallbacks when the palette fails to load before rendering', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.mocked(loadColors).mockRejectedValueOnce(new Error('chunk failed'))
    await startSpa()

    expect(await resolveStyle()).toContain(`--ui-color-primary-500: var(--color-${primary}-500, );`)
    expect(error).toHaveBeenCalled()
  })

  it('regenerates the style when the server rendered other colors', async () => {
    await hydrate(withBluePrimary(clientStyle))
    await finishHydration()

    expect(await resolveStyle()).toBe(clientStyle)
    expect(loadColors).toHaveBeenCalledOnce()
  })

  it('renders the colors as text without assigning to innerHTML', async () => {
    addNonceMeta().setAttribute('nonce', 'vite-nonce')
    nuxtApp.isHydrating = false
    nuxtApp.payload.serverRendered = false
    await runPlugin()
    const doc = document.implementation.createHTMLDocument('')
    const innerHTML = vi.spyOn(HTMLStyleElement.prototype, 'innerHTML', 'set')
    expect(colorsTag().innerHTML).toBeUndefined()

    renderDOMHead(head, { document: doc })
    const style = doc.querySelector('style#nuxt-ui-colors')
    expect(style?.textContent).toBe(clientStyle)
    expect(style?.getAttribute('nonce')).toBe('vite-nonce')
    expect(innerHTML).not.toHaveBeenCalled()
  })

  it('serializes CSS as raw style text during SSR', async () => {
    const css = `${clientStyle}\n@media (width < 40rem) { .compact > span { display: block } }`
    await hydrate(css)
    const ssrHead = createServerHead()
    ssrHead.push(push.mock.calls[0]![0])
    expect(renderSSRHead(ssrHead).headTags).toContain(`<style id="nuxt-ui-colors">${css}</style>`)
  })

  it.each(['mutates', 'replaces'])('uses the nonce from a hook that %s the colors tag', async (mode) => {
    addNonceMeta().setAttribute('nonce', 'vite-nonce')
    onResolve((ctx) => {
      const tag = ctx.tagMap.get('style:id:nuxt-ui-colors')!
      if (mode === 'mutates') {
        tag.props.nonce = 'hook-nonce'
      } else {
        ctx.tags = ctx.tags.map(t => t === tag ? { ...tag, props: { ...tag.props, nonce: 'hook-nonce' } } : t)
      }
    })
    const append = vi.spyOn(document.head, 'appendChild')

    await startSpa()
    expect(append).toHaveBeenCalledBefore(push)
    expect(temporaryStyle()?.getAttribute('nonce')).toBe('hook-nonce')
    expect(colorsTag().props.nonce).toBe('hook-nonce')
    renderDOMHead(head)
    expect(temporaryStyle()).toBeNull()
  })

  it.each(['property', 'attribute'])('uses the Vite meta nonce %s for both styles', async (source) => {
    const meta = addNonceMeta()
    meta.content = 'ignored'
    // Browsers can hide the attribute value, while some DOM implementations lack the IDL property.
    meta.setAttribute('nonce', source === 'attribute' ? 'vite-nonce' : '')
    Object.defineProperty(meta, 'nonce', { value: source === 'property' ? 'vite-nonce' : '' })
    const callHook = vi.spyOn(head.hooks!, 'callHook')
    const append = vi.spyOn(document.head, 'appendChild')

    await startSpa()
    expect(callHook).not.toHaveBeenCalledWith('tags:resolve', expect.anything())
    expect(append).toHaveBeenCalledBefore(push)
    expect(temporaryStyle()?.getAttribute('nonce')).toBe('vite-nonce')
    expect(colorsTag().props.nonce).toBe('vite-nonce')
  })

  it('preserves the meta nonce in both styles with the Nuxt legacy head plugins', async () => {
    setupHead(legacyPlugins)
    head.push({ title: 'Colors', titleTemplate: '%pageTitle | %siteName', templateParams: { siteName: 'Nuxt UI' } })
    addNonceMeta().setAttribute('nonce', 'vite-nonce')
    const initialNonces: (string | undefined)[] = []
    onResolve(({ tagMap }) => {
      const tag = tagMap.get('style:id:nuxt-ui-colors')!
      initialNonces.push(tag.props.nonce)
      if (!tag.props.nonce) tag.props.nonce = 'hook-nonce'
    })

    await startSpa()
    expect(temporaryStyle()?.getAttribute('nonce')).toBe('vite-nonce')
    const doc = document.implementation.createHTMLDocument('')
    renderDOMHead(head, { document: doc })
    expect(initialNonces).toEqual(['vite-nonce', 'vite-nonce'])
    expect(doc.querySelector('style#nuxt-ui-colors')?.getAttribute('nonce')).toBe('vite-nonce')
    expect(doc.title).toBe('Colors | Nuxt UI')
    expect(temporaryStyle()).toBeNull()
  })

  it('removes only its own temporary style on the first DOM render', async () => {
    await startSpa()
    const style = temporaryStyle()!
    const otherStyle = style.cloneNode(true)
    document.head.insertBefore(otherStyle, style)

    await head.hooks!.callHook('dom:rendered', { renders: [] })
    expect(style.isConnected).toBe(false)
    expect(otherStyle.isConnected).toBe(true)
  })

  it.each(['empty', 'missing', 'throws', 'rejects'])('falls back to the meta nonce when the hook result is %s', async (mode) => {
    addNonceMeta().setAttribute('nonce', 'vite-nonce')
    onResolve(({ tags }) => {
      if (mode === 'rejects') return Promise.reject(new Error('nonce unavailable'))
      if (mode === 'empty') tags[0]!.props.nonce = ''
      if (mode === 'missing') delete tags[0]!.props.nonce
    })
    if (mode === 'throws') {
      vi.spyOn(head.hooks!, 'callHook').mockImplementationOnce(() => {
        throw new Error('nonce unavailable')
      })
    }

    await startSpa()
    await flushPromises()
    expect(temporaryStyle()?.getAttribute('nonce')).toBe('vite-nonce')
  })

  it('omits the nonce attribute when no nonce is configured', async () => {
    await startSpa()
    expect(temporaryStyle()?.hasAttribute('nonce')).toBe(false)
    expect(colorsTag().props).not.toHaveProperty('nonce')
  })

  it('ignores meta content and an empty nonce from the hook', async () => {
    addNonceMeta().content = 'ignored'
    onResolve(({ tags }) => {
      tags[0]!.props.nonce = ''
    })
    await startSpa()
    expect(temporaryStyle()?.hasAttribute('nonce')).toBe(false)
  })

  it.each(['before', 'after'])('handles an async nonce resolving %s the first DOM render', async (order) => {
    let resolveNonce!: (nonce: string) => void
    const nonce = new Promise<string>((resolve) => {
      resolveNonce = resolve
    })
    onResolve(async ({ tags }) => {
      tags[0]!.props.nonce = await nonce
    })

    await startSpa()
    expect(push).toHaveBeenCalledOnce()
    expect(temporaryStyle()).toBeNull()
    if (order === 'after') head.hooks!.callHook('dom:rendered', { renders: [] })
    resolveNonce('async-nonce')
    await flushPromises()

    if (order === 'before') {
      expect(temporaryStyle()?.getAttribute('nonce')).toBe('async-nonce')
      head.hooks!.callHook('dom:rendered', { renders: [] })
    }
    expect(temporaryStyle()).toBeNull()
  })

  it('leaves the CSP meta untouched during SSR hydration', async () => {
    addNonceMeta().setAttribute('nonce', 'vite-nonce')
    const query = vi.spyOn(document, 'querySelector')
    await hydrate(clientStyle)
    expect(query).not.toHaveBeenCalledWith('meta[property="csp-nonce"]')
    expect(temporaryStyle()).toBeNull()
    expect(push.mock.calls[0]![0]).not.toHaveProperty('style.0.nonce')
    expect(colorsTag().props).not.toHaveProperty('nonce')
  })
})
