import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'pathe'
import { describe, it, expect } from 'vitest'
import { applyPatch, findConflicts, findPalettes, generateThemeFile, readThemeFile } from '../../src/utils/theme-editor/file'
import { importsNuxtUI, importsThemeFile, linkThemeFile } from '../../src/utils/theme-editor/stylesheet'
import { generateCSS } from '../../src/utils/theme-editor/css'
import { editorOrigins, isEditorOrigin } from '../../src/plugins/theme-editor'
import type { ThemeDoc } from '../../src/utils/theme-editor/types'

const empty: ThemeDoc = { version: 1 }

describe('theme editor', () => {
  describe('applyPatch', () => {
    it('sets and resets a color', () => {
      const doc = applyPatch(empty, { colors: { primary: 'indigo', neutral: 'zinc' } })
      expect(doc.colors).toEqual({ primary: 'indigo', neutral: 'zinc' })
      expect(applyPatch(doc, { colors: { primary: null, neutral: null } }).colors).toBeUndefined()
    })

    it('keeps a color set to its default, which an app color may differ from', () => {
      expect(applyPatch({ version: 1, colors: { primary: 'indigo' } }, { colors: { primary: 'sky' } }).colors).toEqual({ primary: 'sky' })
    })

    it('sets the type, the layout, the charts and the surfaces', () => {
      const doc = applyPatch(empty, {
        fontSize: 15,
        font: { weights: { heading: 700 }, letterSpacing: -0.01, lineHeight: 1.6, uppercase: true },
        layout: { density: 'compact', tint: 'vivid', focusWidth: 2 },
        charts: { 1: 'rose' },
        shades: { '--ui-text-muted': { light: 600 } },
        opacities: { '--ui-border-default': { dark: 30 } }
      })
      expect(doc).toMatchObject({
        fontSize: 15,
        font: { weights: { heading: 700 }, letterSpacing: -0.01, lineHeight: 1.6, uppercase: true },
        layout: { density: 'compact', focusWidth: 2, tint: { 'bg-soft': 20 } },
        charts: { 1: 'rose' },
        style: { tokenShades: { '--ui-text-muted': { light: 600 } }, tokenOpacities: { '--ui-border-default': { dark: 30 } } }
      })
      const css = generateThemeFile(doc)
      expect(css).toContain('--ui-font-weight-heading: 700;')
      expect(css).toContain('--ui-focus-width: 2px;')
      expect(css).toContain('--ui-chart-1:')
      expect(css).toContain('--ui-text-muted:')
      expect(readThemeFile(css)).toEqual({ doc, editable: true })

      // Back to the library's values, nothing stays behind
      expect(applyPatch(doc, {
        fontSize: null,
        font: { weights: { heading: null }, letterSpacing: null, lineHeight: null, uppercase: false },
        layout: { density: 'default', tint: 'default', focusWidth: 3 },
        charts: { 1: null },
        shades: { '--ui-text-muted': { light: 500 } },
        opacities: { '--ui-border-default': { dark: null } }
      })).toEqual(empty)
    })

    it('rejects the other values of the new fields', () => {
      expect(() => applyPatch(empty, { fontSize: 40 })).toThrow()
      expect(() => applyPatch(empty, { font: { weights: { heading: 1000 } } })).toThrow()
      expect(() => applyPatch(empty, { layout: { density: 'huge' } })).toThrow()
      expect(() => applyPatch(empty, { layout: { margin: 4 } })).toThrow()
      expect(() => applyPatch(empty, { charts: { 1: 'url(x)' } })).toThrow()
      expect(() => applyPatch(empty, { shades: { '--ui-primary-x': { light: 500 } } })).toThrow()
      expect(() => applyPatch(empty, { shades: { '--ui-text-muted': { light: 450 as any } } })).toThrow()
      expect(() => applyPatch(empty, { opacities: { '--ui-bg-soft': { light: 120 } } })).toThrow()
    })

    it('resets to an empty doc', () => {
      expect(applyPatch({ version: 1, colors: { primary: 'indigo' }, radius: 0.5 }, { reset: true })).toEqual(empty)
    })

    it('rejects what it does not write', () => {
      expect(() => applyPatch(empty, { colors: { primary: 'url(x)' } })).toThrow()
      expect(() => applyPatch(empty, { colors: { neutral: 'indigo' } })).toThrow()
      expect(() => applyPatch(empty, { colors: { tertiary: 'indigo' } as any })).toThrow()
      expect(() => applyPatch(empty, { radius: 4 })).toThrow()
      expect(() => applyPatch(empty, { font: { sans: 'Inter; } body { color: red' } })).toThrow()
    })

    it('sets the radius and the fonts', () => {
      const doc = applyPatch(empty, { radius: 0.5, font: { sans: ' Inter ', heading: 'DM Sans' } })
      expect(doc).toEqual({ version: 1, radius: 0.5, font: { sans: 'Inter', heading: 'DM Sans' } })
      expect(applyPatch(doc, { radius: null, font: { sans: '', heading: null } })).toEqual({ version: 1 })
    })

    it('keeps what the doc holds besides', () => {
      const doc: ThemeDoc = { version: 1, tokens: { light: { '--ui-bg-default': 'var(--ui-color-neutral-50)' } } }
      expect(applyPatch(doc, { radius: 0.5 }).tokens).toEqual(doc.tokens)
    })
  })

  describe('file', () => {
    it('writes the doc in its header and the CSS after it', () => {
      const css = generateThemeFile({ version: 1, colors: { primary: 'indigo' }, radius: 0.5 })
      expect(css).toMatchInlineSnapshot(`
        "/*
          Nuxt UI theme, written by the theme editor in dev.
          Change it there: the editor stops writing to this file once it is edited by hand.
          {"colors":{"primary":"indigo"},"radius":0.5}
        */

        @plugin "@nuxt/ui/colors" {
          primary: indigo;
        }

        :root {
          --ui-radius: 0.5rem;
        }
        "
      `)
      expect(css).not.toContain('@import')
    })

    it('reads back what it wrote', () => {
      const doc: ThemeDoc = { version: 1, colors: { primary: 'indigo', neutral: 'zinc' }, radius: 0.5, font: { heading: 'Inter' } }
      expect(readThemeFile(generateThemeFile(doc))).toEqual({ doc, editable: true })
      expect(readThemeFile(generateThemeFile(empty))).toEqual({ doc: empty, editable: true })
    })

    it('reads a file checked out with CRLF line endings', () => {
      const doc: ThemeDoc = { version: 1, colors: { primary: 'indigo' } }
      expect(readThemeFile(generateThemeFile(doc).replace(/\n/g, '\r\n'))).toEqual({ doc, editable: true })
    })

    it('writes the sans font even when it is the studio default', () => {
      expect(generateThemeFile({ version: 1, font: { sans: 'Public Sans' } })).toContain(`--font-sans: 'Public Sans', sans-serif;`)
    })

    it('writes the default radius when set', () => {
      const doc: ThemeDoc = { version: 1, radius: 0.25 }
      expect(generateThemeFile(doc)).toContain('--ui-radius: 0.25rem;')
      expect(readThemeFile(generateThemeFile(doc))).toEqual({ doc, editable: true })
    })

    it('is read-only when its header holds what it does not write', () => {
      const css = generateThemeFile({ version: 1, colors: { primary: 'indigo' } }).replace('{"primary":"indigo"}', '{"primary":null}')
      expect(readThemeFile(css).editable).toBe(false)
    })

    it('is editable when absent', () => {
      expect(readThemeFile(undefined)).toEqual({ doc: empty, editable: true })
    })

    it('is read-only once edited by hand', () => {
      const css = generateThemeFile({ version: 1, colors: { primary: 'indigo' } })
      expect(readThemeFile(`${css}\n.my-rule { color: red; }\n`).editable).toBe(false)
      expect(readThemeFile(css.replace('primary: indigo', 'primary: rose')).editable).toBe(false)
      expect(readThemeFile('@plugin "@nuxt/ui/colors" { primary: indigo; }').editable).toBe(false)
    })

    it('keeps a `*/` in the doc from ending its comment', () => {
      const doc = { version: 1, tokens: { light: { '--x': '*/ body { color: red }' } } } as ThemeDoc
      const css = generateThemeFile(doc)
      expect(css.split('*/')[0]).toContain('*\\/')
      expect(readThemeFile(css).doc).toEqual(doc)
    })
  })

  describe('stylesheet', () => {
    const main = '@import "tailwindcss";\n@import "@nuxt/ui";\n\n@theme {\n  --font-sans: Inter;\n}\n'

    it('finds the stylesheet importing @nuxt/ui', () => {
      expect(importsNuxtUI(main)).toBe(true)
      expect(importsNuxtUI('/* @import "@nuxt/ui"; */\n@import "tailwindcss";')).toBe(false)
    })

    it('does not count an import inside a string or a comment as linked', () => {
      expect(importsThemeFile('.a::before { content: "@import \\"./theme.css\\";"; }')).toBe(false)
      expect(importsThemeFile('/*\n@import "./theme.css";\n*/')).toBe(false)
      expect(importsThemeFile('@import "@nuxt/ui";\n@media screen {\n  @import "./theme.css";\n}\n')).toBe(false)
      expect(importsThemeFile('@import "@nuxt/ui";\n.a::before {\n  content: "text\\\n@import \'./theme.css\';";\n}\n')).toBe(false)
      expect(importsThemeFile('@import "@nuxt/ui";\r\n.a { content: "text\\\r\n@import \'./theme.css\';"; }\r\n')).toBe(false)
      expect(importsThemeFile('@import "@nuxt/ui";\n@import \'./theme.css\';\n')).toBe(true)
    })

    it('adds the import after a statement over several lines, not in a comment after it', () => {
      const css = '@import "tailwindcss";\n@import "@nuxt/ui"\n  layer(framework); /* @nuxt/ui */\n'
      expect(importsNuxtUI(css)).toBe(true)
      expect(linkThemeFile(css)).toBe('@import "tailwindcss";\n@import "@nuxt/ui"\n  layer(framework);\n@import "./theme.css"; /* @nuxt/ui */\n')
    })

    it('adds the import after @nuxt/ui, once', () => {
      const linked = linkThemeFile(main)
      expect(linked).toBe('@import "tailwindcss";\n@import "@nuxt/ui";\n@import "./theme.css";\n\n@theme {\n  --font-sans: Inter;\n}\n')
      expect(importsThemeFile(linked)).toBe(true)
      expect(linkThemeFile(linked)).toBe(linked)
      expect(() => linkThemeFile('@import "tailwindcss";')).toThrow()
    })

    it('handles the split import, after the last one', () => {
      const split = '@import "tailwindcss" layer(framework);\n@import "@nuxt/ui/tailwind";\n@import "@nuxt/ui/base" layer(framework);\n'
      expect(importsNuxtUI(split)).toBe(true)
      expect(linkThemeFile(split)).toBe('@import "tailwindcss" layer(framework);\n@import "@nuxt/ui/tailwind";\n@import "@nuxt/ui/base" layer(framework);\n@import "./theme.css";\n')
    })

    it('lists what the app sets too, with the line', () => {
      const dir = mkdtempSync(join(tmpdir(), 'ui-theme-editor-'))
      mkdirSync(join(dir, 'css'))
      writeFileSync(join(dir, 'css/main.css'), `${main}\n@import "./colors.css";\n@import "./theme.css";\n`)
      writeFileSync(join(dir, 'css/colors.css'), '/* primary: sky; */\n@plugin "@nuxt/ui/colors" {\n  primary: indigo;\n}\n\n@plugin "@nuxt/ui/colors" {\n  name: forest;\n  primary: green;\n}\n\n:root {\n  --custom--ui-radius: 1rem;\n  --ui-radius: 0.5rem;\n  --ui-primary: red;\n}\n')
      writeFileSync(join(dir, 'css/theme.css'), generateThemeFile({ version: 1, radius: 1 }))

      expect(findConflicts(join(dir, 'css/main.css'), dir)).toEqual([
        { key: 'primary', at: 'css/colors.css:3' },
        { key: 'radius', at: 'css/colors.css:13' },
        { key: 'primary', at: 'css/colors.css:14' },
        { key: 'font.sans', at: 'css/main.css:5' }
      ])
    })

    it('leaves out the palettes the app removes from its theme', () => {
      const dir = mkdtempSync(join(tmpdir(), 'ui-theme-editor-'))
      const names = () => findPalettes(join(dir, 'main.css'), dir).map(palette => palette.name)
      writeFileSync(join(dir, 'main.css'), `${main}\n@import "./colors.css";\n`)
      writeFileSync(join(dir, 'colors.css'), '@theme {\n  --color-indigo-*: initial;\n}\n')
      expect(names()).not.toContain('indigo')
      expect(names()).toContain('sky')
      expect(() => applyPatch(empty, { colors: { primary: 'indigo' } }, findPalettes(join(dir, 'main.css'), dir))).toThrow()

      const ramp = (name: string) => ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'].map(shade => `  --color-${name}-${shade}: #000;`).join('\n')
      writeFileSync(join(dir, 'colors.css'), `@theme {\n  --color-*: initial;\n${ramp('sky')}\n  --color-rose-500: #f43f5e;\n}\n`)
      expect(names().sort()).toEqual(['neutral', 'sky'])

      // Removed after its shades were declared, then declared again
      writeFileSync(join(dir, 'colors.css'), `@theme {\n${ramp('teal')}\n  --color-teal-*: initial;\n  --color-sky-*: initial;\n${ramp('sky')}\n}\n`)
      expect(names()).not.toContain('teal')
      expect(names()).toContain('sky')

      // A single shade removed, then declared again, keeps the rest of Tailwind CSS's ramp
      writeFileSync(join(dir, 'colors.css'), '@theme {\n  --color-sky-500: initial;\n  --color-sky-500: #123456;\n  --color-rose-500: initial;\n}\n')
      expect(names()).toContain('sky')
      expect(names()).not.toContain('rose')

      // A file imported again applies again
      writeFileSync(join(dir, 'remove.css'), '@theme {\n  --color-teal-*: initial;\n}\n')
      writeFileSync(join(dir, 'restore.css'), `@theme {\n${ramp('teal')}\n}\n`)
      writeFileSync(join(dir, 'colors.css'), '@import "./remove.css";\n@import "./restore.css";\n')
      expect(names()).toContain('teal')
      writeFileSync(join(dir, 'colors.css'), '@import "./remove.css";\n@import "./restore.css";\n@import "./remove.css";\n')
      expect(names()).not.toContain('teal')

      // The whole theme removed, or a palette removed with an escaped wildcard
      writeFileSync(join(dir, 'colors.css'), '@theme {\n  --*: initial;\n  --spacing: 0.25rem;\n}\n')
      expect(names()).toEqual(['neutral'])
      writeFileSync(join(dir, 'colors.css'), '@theme {\n  --color-rose-\\*: initial;\n  --color-sky-1000: initial;\n}\n')
      expect(names()).not.toContain('rose')
      expect(names()).toContain('sky')

      // Outside `@theme` a variable doesn't touch the theme
      writeFileSync(join(dir, 'colors.css'), ':root {\n  --color-sky-500: initial;\n  --color-*: initial;\n}\n/* @theme { --color-rose-*: initial; } */\n')
      expect(names()).toContain('sky')
      expect(names()).toContain('rose')
    })
  })

  it('leaves the imports out of the CSS on demand', () => {
    expect(generateCSS({ version: 1, radius: 0.5 })).toContain('@import "@nuxt/ui";')
    expect(generateCSS({ version: 1, radius: 0.5 }, 'nuxt', { imports: false })).not.toContain('@import')
  })

  it('answers local pages and the origins `server.cors` names, never any site', () => {
    const local = editorOrigins(undefined)
    expect(isEditorOrigin(undefined, 'localhost:5173', local)).toBe(true)
    expect(isEditorOrigin('http://localhost:5173', 'localhost:5173', local)).toBe(true)
    expect(isEditorOrigin('http://localhost:8000', 'localhost:5173', local)).toBe(true)
    expect(isEditorOrigin('https://evil.example', 'localhost:5173', local)).toBe(false)
    expect(isEditorOrigin('https://evil.example', 'localhost:5173', editorOrigins(true))).toBe(false)
    expect(isEditorOrigin('https://evil.example', 'localhost:5173', editorOrigins({ origin: '*' }))).toBe(false)
    expect(isEditorOrigin('http://app.test', 'localhost:5173', editorOrigins({ origin: ['http://app.test'] }))).toBe(true)
    expect(isEditorOrigin('http://shop.test', 'localhost:5173', editorOrigins({ origin: /\.test$/ }))).toBe(true)
    expect(isEditorOrigin('null', 'localhost:5173', local)).toBe(false)
  })
})
