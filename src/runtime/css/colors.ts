import { readdirSync, readFileSync } from 'node:fs'
import plugin from 'tailwindcss/plugin'
import tailwindColors from 'tailwindcss/colors'
import { colorName, colors } from '../theme/color'
import type { Color } from '../theme/color'

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

/**
 * A palette name, optionally followed by the two shades the alias uses, for
 * light then dark mode. A name outside the built-in aliases adds a color.
 * `name` writes the block to `[data-theme="<name>"]` instead of the root.
 */
export type ColorsOptions = Partial<Record<Color, string>> & { name?: string } & Record<string, string | undefined>

// Names taken by CSS keywords Tailwind has utilities for, or by variables under `--ui-<name>`
const reserved = ['inherit', 'current', 'transparent', 'highlight', 'layer']

// An element that sets a theme, the color mode's own `light` and `dark` left out. `base.css`
// resolves the aliases and the surface tokens again on it, in light then dark mode.
const themed = '[data-theme]:not([data-theme="light"], [data-theme="dark"])'
const themedDark = '.dark [data-theme]:not([data-theme="light"], [data-theme="dark"])'

let tokenNames: Set<string> | undefined

/**
 * The names Nuxt UI's utilities and variables already use, read from the
 * stylesheets and themes next to this file. A color named `radius` would write
 * over `--ui-radius`. They're read from the files, not from the Tailwind theme,
 * which already holds the added color.
 */
function getTokenNames() {
  if (!tokenNames) {
    const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8')
    const tokens = read('./tokens.css')
    tokenNames = new Set()
    for (const [, name] of tokens.matchAll(/^\s*--(?:color|text-color|background-color|border-color|ring-color|ring-offset-color|divide-color|outline-color|stroke|fill)-([\w-]+):/gm)) {
      const words = name!.split('-')
      words.forEach((_, i) => tokenNames!.add(words.slice(0, i + 1).join('-')))
    }
    const roles = getAccentRoles()
    // The themes set some variables themselves, like `--ui-control-px` per size
    const themes = (readdirSync(new URL('../theme/', import.meta.url), { recursive: true }) as string[])
      .filter(file => /\.[jt]s$/.test(file) && !file.endsWith('.d.ts'))
      .map(file => read(`../theme/${file.replace(/\\/g, '/')}`))
    for (const css of [tokens, read('./base.css'), read('./tailwind.css'), read('./accent.css'), ...themes]) {
      for (const [, name] of css.matchAll(/--ui-([a-z\d-]+)/g)) {
        tokenNames.add(name!)
        // A color's roles are `--ui-<color>-<role>`, so a variable ending in a role takes its prefix
        const role = roles.find(role => name!.endsWith(`-${role}`))
        if (role) {
          tokenNames.add(name!.slice(0, -role.length - 1))
        }
      }
      // A functional utility like `bg-opaque-*` takes its name without the `-*`
      for (const [, name] of css.matchAll(/@utility (?:bg|text|border|ring|outline|fill|stroke)-([a-z\d]+(?:-[a-z\d]+)*)/g)) {
        tokenNames.add(name!)
      }
    }
  }
  return tokenNames
}

// A name whose utilities Tailwind CSS or Nuxt UI already has, like `white` or `muted`
const isTaken = (alias: string) => reserved.includes(alias) || alias in tailwindColors || getTokenNames().has(alias)

// Compared as written: `050` would pass as a number but name no variable
const isShade = (word: string) => word === 'black' || word === 'white' || shades.some(shade => String(shade) === word)

// `black` and `white` aren't shades of a palette, so they are the color itself
const shadeValue = (alias: string, shade: string) => shade === 'black' || shade === 'white' ? shade : `var(--ui-color-${alias}-${shade})`

// An alias on one of Tailwind's grays, or on neutral's palette, takes neutral's surface roles
const grays = ['slate', 'gray', 'zinc', 'neutral', 'stone', 'taupe', 'mauve', 'mist', 'olive']

let neutralRoles: Array<[role: string, value: string]> | undefined

/**
 * The `--ui-accent-<role>` declarations of a block, as written in `src` or minified in `dist`.
 */
function declarations(block: string): Array<[role: string, value: string]> {
  return block.split(';').flatMap((declaration) => {
    const match = declaration.trim().match(/^--ui-accent-([\w-]+):(.+)$/)
    return match ? [[match[1]!, match[2]!.trim()] as [string, string]] : []
  })
}

/**
 * The roles the neutral scope points at the surface tokens, read from
 * `accent.css` so the two can't drift. The runtime ships file by file, so
 * `accent.css` sits next to this module in `dist` too.
 */
function getNeutralRoles() {
  if (!neutralRoles) {
    neutralRoles = parseNeutralRoles(readFileSync(new URL('./accent.css', import.meta.url), 'utf8'))
    // None found means `accent.css` no longer reads the way this parses it
    if (!neutralRoles.length) {
      throw new Error('[@nuxt/ui] Found no neutral roles in `accent.css`.')
    }
  }
  return neutralRoles
}

/**
 * The neutral roles and their fallbacks in the content of `accent.css`.
 * @internal
 */
export function parseNeutralRoles(css: string): Array<[role: string, value: string]> {
  const scope = css.match(/\.\\\[--ui-accent\\:var\\\(--ui-neutral\\\)\\\]\s*\{([^}]*)\}/)?.[1] ?? ''
  return declarations(scope).flatMap(([role, value]) => {
    const fallback = value.match(new RegExp(`^var\\(--ui-neutral-${role},(.+)\\)$`))?.[1]?.trim()
    return fallback ? [[role, fallback] as [string, string]] : []
  })
}

let accentRoles: string[] | undefined

/**
 * The roles a color's scope maps to its own `--ui-<color>-<role>`, read from
 * `primary`'s scope in `accent.css`.
 */
function getAccentRoles() {
  if (!accentRoles) {
    accentRoles = parseAccentRoles(readFileSync(new URL('./accent.css', import.meta.url), 'utf8'))
    if (!accentRoles.length) {
      throw new Error('[@nuxt/ui] Found no accent roles in `accent.css`.')
    }
  }
  return accentRoles
}

/**
 * The accent roles in the content of `accent.css`.
 * @internal
 */
export function parseAccentRoles(css: string): string[] {
  const scope = css.match(/\.\\\[--ui-accent\\:var\\\(--ui-primary\\\)\\\]\s*\{([^}]*)\}/)?.[1] ?? ''
  return declarations(scope).filter(([role, value]) => value === `var(--ui-primary-${role})`).map(([role]) => role)
}

// The selector of a scope class, like `[--ui-accent:var(--ui-tertiary)]`
const scopeSelector = (variable: string, color: string) => `.\\[--${variable}\\:var\\(--ui-${color}\\)\\]`

// Edit distance, to suggest the palette a typo meant
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1]! + 1, row[j]! + 1, row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    row = next
  }
  return row[b.length]!
}

// `theme('colors')` lists every shade flat, like `red-500`
function closestPalette(name: string, shadesByName: unknown) {
  let closest: string | undefined
  let closestDistance = 3
  for (const key of Object.keys(shadesByName ?? {})) {
    const palette = key.match(/^(.+)-500$/)?.[1]
    if (!palette || palette === name || (palette !== 'neutral' && (colors as readonly string[]).includes(palette))) {
      continue
    }
    const edits = distance(name, palette)
    if (edits < closestDistance) {
      closest = palette
      closestDistance = edits
    }
  }
  return closest
}

// The palette an alias's value names, if any
const paletteOf = (value?: string) => {
  const word = value && String(value).replace(/["']/g, '').trim().split(/\s+/)[0]
  return word && !isShade(word) ? word : undefined
}

// A name outside the built-in aliases adds a color
const isAdded = (alias: string) => !(colors as readonly string[]).includes(alias)

// The utilities of an added color, with `text-<color>` on its strong text like the built-in ones
function bridge(alias: string) {
  return {
    colors: { DEFAULT: `var(--ui-${alias})`, ...Object.fromEntries(shades.map(shade => [shade, `var(--ui-color-${alias}-${shade})`])) },
    textColor: `var(--ui-${alias}-text-strong, var(--ui-${alias}-text-default, var(--ui-${alias})))`
  }
}

/**
 * Points the color aliases at Tailwind palettes, one line per alias, like
 * `@plugin "@nuxt/ui/colors" { primary: indigo; neutral: zinc; }`.
 *
 * An alias uses shade `500` in light mode and `400` in dark mode, or `900` and
 * `50` for `neutral`. Two shades after the palette pick others, like
 * `primary: neutral 900 200`, and shades alone keep the palette. `black` and
 * `white` work as shades.
 *
 * A name outside the built-in aliases adds a color, like `tertiary: indigo`,
 * with its scopes and utilities.
 */
const colorsPlugin: ReturnType<typeof plugin.withOptions<ColorsOptions>> = plugin.withOptions<ColorsOptions>(options => ({ addBase, theme }) => {
  const { name, ...aliases }: Record<string, string | undefined> = options ?? {}
  if (name !== undefined && (!colorName.test(String(name)) || ['light', 'dark'].includes(String(name)))) {
    throw new Error(`[@nuxt/ui] \`name: ${name}\` can't name a theme: use lowercase words joined by dashes, like \`forest\`. \`light\` and \`dark\` are the color mode.`)
  }
  // A theme sets the colors on its element, the root block on the page
  const themeSelector = name ? `[data-theme="${name}"]` : undefined

  const declarations: Record<string, string> = {}
  const light: Record<string, string> = {}
  const dark: Record<string, string> = {}
  const scopes: Record<string, Record<string, string>> = {}
  // Every color is checked before one error lists them all, to fix them in one save
  const errors: Error[] = []
  for (const [alias, value] of Object.entries(aliases)) {
    try {
      const added = isAdded(alias)
      // A theme repoints the colors the page has, the ones the root block adds included
      if (added && themeSelector && theme(`colors.${alias}.DEFAULT`) !== `var(--ui-${alias})`) {
        throw new Error(`[@nuxt/ui] \`${alias}\` isn't a color of the page, and the \`${name}\` theme can't add one. Add it in the block without a \`name\`, before this one.`)
      }
      if (added && !themeSelector) {
        if (!colorName.test(alias)) {
          throw new Error(`[@nuxt/ui] \`${alias}\` can't name a color: use lowercase words joined by dashes, like \`tertiary\` or \`brand-dark\`.`)
        }
        // The utilities this color adds would take over ones that exist
        if (isTaken(alias)) {
          throw new Error(`[@nuxt/ui] \`${alias}\` can't name a color: Tailwind CSS or Nuxt UI already uses it, for a utility like \`bg-${alias}\` or a variable like \`--ui-${alias}\`. Pick another name, like \`tertiary\`.`)
        }
      }
      if (!value) {
        if (added) {
          throw new Error(`[@nuxt/ui] \`${alias}\` needs a palette, like \`${alias}: indigo\`.`)
        }
        continue
      }
      const words = String(value).replace(/["']/g, '').trim().split(/\s+/)
      // The palette is optional: shades alone keep the alias's palette
      const palette = isShade(words[0]!) ? undefined : words.shift()
      const [lightShade, darkShade, ...rest] = words
      if (lightShade) {
        // Both or none: a shade that suits one mode rarely suits the other
        if (!darkShade || rest.length || ![lightShade, darkShade].every(shade => isShade(shade))) {
          throw new Error(`[@nuxt/ui] \`${alias}: ${value}\` takes a palette and two shades, for light then dark mode, from ${shades.join(', ')}, \`black\` or \`white\`, like \`${alias}: indigo 600 300\`.`)
        }
        light[`--ui-${alias}`] = shadeValue(alias, lightShade)
        dark[`--ui-${alias}`] = shadeValue(alias, darkShade)
      } else if (added || themeSelector) {
        // The shades the built-in colors default to in `base.css`. A theme states
        // them too, or it would keep the shades the page picked for its palette.
        const neutral = alias === 'neutral'
        light[`--ui-${alias}`] = shadeValue(alias, neutral ? '900' : '500')
        dark[`--ui-${alias}`] = shadeValue(alias, neutral ? '50' : '400')
      }
      if (added && !themeSelector) {
        // The engine builds these scope classes from the color name, so Tailwind never
        // finds them in a source and each rule sets its own variable
        scopes[scopeSelector('ui-accent', alias)] = {
          '--ui-accent': `var(--ui-${alias})`,
          ...Object.fromEntries(getAccentRoles().map(role => [`--ui-accent-${role}`, `var(--ui-${alias}-${role})`]))
        }
        scopes[scopeSelector('ui-highlight', alias)] = { '--ui-highlight': `var(--ui-${alias})` }
        scopes[scopeSelector('spotlight-color', alias)] = { '--spotlight-color': `var(--ui-${alias})` }
      }
      if (!palette) {
        // In a theme, shades alone keep the palette the page gave the color
        if (added && !themeSelector) {
          throw new Error(`[@nuxt/ui] \`${alias}: ${value}\` needs a palette, like \`${alias}: indigo ${words.join(' ')}\`: an added color has no default one.`)
        }
        continue
      }
      // A color value like `#5865f2` belongs in `--ui-<alias>`, not here
      if (/^#|\(/.test(palette)) {
        throw new Error(`[@nuxt/ui] \`${alias}: ${palette}\` takes a palette name, not a color. To use a color of your own, set \`--ui-${alias}\` in your CSS, or declare a palette in \`@theme\` and give its name.`)
      }
      // `--color-primary-500` reads `--ui-color-primary-500`, so pointing an alias at another loops
      if ((added && palette === alias) || (palette !== 'neutral' && (colors as readonly string[]).includes(palette))) {
        throw new Error(`[@nuxt/ui] \`${alias}: ${palette}\` points a color alias at another. Give it a Tailwind palette, like \`indigo\`.`)
      }
      // Nuxt UI's `neutral` alias takes over `--color-neutral-*`, so Tailwind's
      // own neutral palette is read from its package
      for (const shade of shades) {
        const value = palette === 'neutral' ? tailwindColors.neutral[shade] : theme(`colors.${palette}.${shade}`)
        if (typeof value !== 'string') {
          const palettes = theme('colors')
          if (!palettes || !Object.keys(palettes).length) {
            throw new TypeError(`[@nuxt/ui] \`${alias}: ${palette}\` can't be read: Tailwind CSS's theme isn't loaded in this stylesheet. Import \`tailwindcss\` before the plugin, or in a stylesheet that only adds colors, like a layer's, \`@import "tailwindcss/theme" theme(reference);\`.`)
          }
          if (typeof theme(`colors.${palette}.500`) === 'string') {
            throw new TypeError(`[@nuxt/ui] \`${alias}: ${palette}\` needs every shade of \`${palette}\` from 50 to 950, and \`--color-${palette}-${shade}\` is missing.`)
          }
          const closest = closestPalette(palette, palettes)
          // The suggestion first, for a log that only shows the start of the message
          throw new TypeError(`[@nuxt/ui] \`${alias}: ${palette}\` isn't a Tailwind palette${closest ? `, did you mean \`${closest}\`?` : '.'} A palette has shades from 50 to 950, like \`indigo\`, or is one you declare in \`@theme\` as \`--color-<name>-50\` to \`-950\`.`)
        }
        declarations[`--ui-color-${alias}-${shade}`] = value
      }
    } catch (error) {
      errors.push(error as Error)
    }
  }
  if (errors.length > 1) {
    throw new Error(errors.map(error => error.message).join('\n'))
  }
  if (errors[0]) {
    throw errors[0]
  }

  if (Object.keys(declarations).length) {
    addBase({ [themeSelector ?? ':root, :host']: declarations })
  }
  if (Object.keys(scopes).length) {
    addBase(scopes)
  }

  // An alias on a gray takes neutral's roles, so its soft and ghost variants use the
  // neutral fills. Set as its per-color roles, so an override of those still wins.
  const neutralPalette = paletteOf(aliases.neutral) ?? 'gray'
  const roles: Record<string, string> = {}
  for (const [alias, value] of Object.entries(aliases)) {
    const palette = paletteOf(value)
    if (alias === 'neutral' || !palette) {
      continue
    }
    const gray = grays.includes(palette) || palette === neutralPalette
    // A theme that moves an alias off a gray drops the neutral roles the page gave it
    if (!gray && !themeSelector) {
      continue
    }
    for (const [role, fallback] of getNeutralRoles()) {
      roles[`--ui-${alias}-${role}`] = gray ? fallback.replace(/var\(--ui-neutral\)/g, `var(--ui-${alias})`) : 'initial'
    }
  }
  // The root block's rules also reach a theme that leaves a color as it is, at zero
  // specificity so a theme's own rule wins whatever the order
  // A theme also restates them on a `.light` or `.dark` element inside it, which
  // the root block's rules would otherwise reset to the page's shades and roles.
  // Not on a theme nested in it, which keeps its own.
  const inside = (mode: string) => `${themeSelector} :where(${mode}:not(${themed}))`
  if (Object.keys(roles).length) {
    addBase({ [themeSelector ? `${themeSelector}, ${inside('.light')}, ${inside('.dark')}` : `:root, :host, .light, .dark, :where(${themed})`]: roles })
  }
  // After the palettes, dark mode last so it wins on a dark root
  if (Object.keys(light).length) {
    addBase({ [themeSelector ? `${themeSelector}, ${inside('.light')}` : `:root, :host, .light, :where(${themed})`]: light })
    addBase({ [themeSelector ? `${themeSelector}:where(.dark, .dark *), ${inside('.dark')}` : `.dark, :where(${themedDark})`]: dark })
  }
}, (options) => {
  // A theme adds no color
  if (options?.name !== undefined) {
    return {}
  }
  const added = Object.keys(options ?? {}).filter(alias => isAdded(alias) && colorName.test(alias) && !isTaken(alias))
  if (!added.length) {
    return {}
  }
  return {
    theme: {
      extend: {
        colors: Object.fromEntries(added.map(alias => [alias, bridge(alias).colors])),
        textColor: Object.fromEntries(added.map(alias => [alias, bridge(alias).textColor]))
      }
    }
  }
})

export default colorsPlugin
