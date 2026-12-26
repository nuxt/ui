import { camelCase } from 'scule'
import * as theme from '../runtime/theme'
import { colors } from '../runtime/theme/color'
import * as themeProse from '../runtime/theme/prose'
import { applyPrefix } from '../runtime/utils/prefix'

/**
 * The themes of the components, or every theme without any. One prose component brings
 * the prose themes.
 */
export function getThemes(components?: Iterable<string>): Record<string, any>[] {
  const names = [...components ?? []]
  if (!names.length) {
    return [...Object.values(theme), ...Object.values(themeProse)]
  }

  return [
    ...names.some(name => name.startsWith('Prose')) ? Object.values(themeProse) : [],
    ...names.map(name => (theme as Record<string, any>)[camelCase(name)]).filter(Boolean)
  ]
}

/**
 * Every class the themes resolve to, prefixed the way the engine prefixes them
 * at runtime when the app sets Tailwind's `prefix(...)`, for an
 * `@source inline(...)` list.
 * @param themes - The theme objects
 * @param prefix - The Tailwind prefix (e.g. `tw`)
 * @returns The sorted, deduplicated class list
 */
export function getThemeClasses(themes: Record<string, any>[], prefix?: string): string[] {
  const classes = new Set<string>()

  const collect = (value: unknown): void => {
    if (typeof value === 'string') {
      for (const cls of value.split(/\s+/)) {
        if (cls) {
          classes.add(cls)
        }
      }
    } else if (Array.isArray(value)) {
      value.forEach(collect)
    } else if (value && typeof value === 'object') {
      Object.values(value).forEach(collect)
    }
  }

  for (const theme of themes) {
    const prefixed = applyPrefix(theme, prefix)

    collect(prefixed?.slots)
    Object.values(prefixed?.variants ?? {}).forEach(collect)
    prefixed?.compoundVariants?.forEach((entry: Record<string, unknown>) => collect(entry.class))
  }

  return [...classes].sort()
}

// The variables of Tailwind CSS our classes and styles read, which its prefix renames
const THEME_VARIABLES = ['default-transition-duration', 'default-transition-timing-function', 'ease-in-out', 'ease-out', 'radius-lg', 'radius-sm', 'shadow-sm', 'spacing']

/**
 * What `base.css` needs next to it when Tailwind CSS has a prefix: those variables, and the
 * rules of the color scopes for the prefixed class. They key their accent roles on the scope
 * class, which the engine prefixes at runtime.
 * @param accent - The content of `accent.css`
 * @param prefix - The class prefix (e.g. `tw`)
 */
export function getPrefixedBase(accent: string, prefix: string): string {
  // A Windows checkout can hold the file with CRLF line endings
  const scopes = accent.replace(/\r\n/g, '\n').match(/\.\\\[--ui-accent\\:var\\\(--ui-[a-z]+\\\)\\\]\s*\{[^}]*\}/g) ?? []
  // One rule per color: fewer means the shipped CSS no longer looks the way this reads it
  if (scopes.length < colors.length) {
    throw new Error(`[@nuxt/ui] Found ${scopes.length} color scope rules in \`accent.css\` for the prefix, expected ${colors.length}.`)
  }

  return `@layer base {
  :root, :host {
${THEME_VARIABLES.map(name => `    --${name}: var(--${prefix}-${name});`).join('\n')}
  }

  ${scopes.map(rule => rule.replace('.\\[--ui-accent', `.${prefix}\\:\\[--ui-accent`)).join('\n\n  ')}
}
`
}
