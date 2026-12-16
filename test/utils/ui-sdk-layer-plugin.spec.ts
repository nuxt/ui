import { describe, it, expect } from 'vitest'
import UISDKLayerPlugin, { declareUISDKLayer } from '../../src/plugins/ui-sdk-layer'

describe('ui-sdk layer declaration', () => {
  it('declares the layer above the imports of Tailwind CSS and Nuxt UI', () => {
    expect(declareUISDKLayer('@import "tailwindcss";\n@import "@nuxt/ui";\n')).toBe('@layer ui-sdk;\n@import "tailwindcss";\n@import "@nuxt/ui";\n')
  })

  it('declares it for layered and prefixed imports', () => {
    expect(declareUISDKLayer('@import "tailwindcss" layer(framework);\n@import "@nuxt/ui/tailwind";\n@import "@nuxt/ui/base" layer(framework);')).toMatch(/^@layer ui-sdk;\n@import "tailwindcss" layer\(framework\);/)
    expect(declareUISDKLayer('@import \'tailwindcss\' prefix(tw);')).toMatch(/^@layer ui-sdk;\n/)
    expect(declareUISDKLayer('@import url("@nuxt/ui");')).toMatch(/^@layer ui-sdk;\n/)
  })

  it('keeps `@charset` first', () => {
    expect(declareUISDKLayer('@charset "utf-8";\n@import "tailwindcss";')).toBe('@charset "utf-8";\n@layer ui-sdk;\n@import "tailwindcss";')
  })

  it('leaves a stylesheet that already declares it', () => {
    expect(declareUISDKLayer('@layer ui-sdk;\n@import "tailwindcss";')).toBeUndefined()
    expect(declareUISDKLayer('@layer reset, ui-sdk, framework;\n@import "tailwindcss" layer(framework);')).toBeUndefined()
  })

  it('leaves a stylesheet that imports neither', () => {
    expect(declareUISDKLayer('.foo { color: red; }')).toBeUndefined()
    expect(declareUISDKLayer('/* @import "tailwindcss"; */\n.foo { color: red; }')).toBeUndefined()
    expect(declareUISDKLayer('@import "./theme.css";')).toBeUndefined()
    expect(declareUISDKLayer('@import "tailwind-merge-ish";')).toBeUndefined()
  })

  it('only transforms the app\'s stylesheets', () => {
    const plugin = UISDKLayerPlugin() as any

    expect(plugin.enforce).toBe('pre')
    expect(plugin.transformInclude('/app/assets/css/main.css')).toBe(true)
    expect(plugin.transformInclude('/app/assets/css/main.css?direct')).toBe(true)
    expect(plugin.transformInclude('/app/node_modules/pkg/style.css')).toBe(false)
    expect(plugin.transformInclude('/app/main.ts')).toBe(false)
    expect(plugin.transform('@import "tailwindcss";', '/app/main.css')).toEqual({ code: '@layer ui-sdk;\n@import "tailwindcss";', map: null })
    expect(plugin.transform('.foo {}', '/app/main.css')).toBeUndefined()
  })
})
