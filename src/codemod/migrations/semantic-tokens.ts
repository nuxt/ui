import type { Context, ValueMap } from '../ast'
import { maskCss, record, report } from '../ast'
import type { Migration } from '..'
import { classTokens, texts, utilityOf, variables } from '../strings'

const SECTION = 'semantic-tokens'

const TEXT: ValueMap = { highlighted: 'strong', toned: 'default', dimmed: 'faint', inverted: 'contrast' }
const BG: ValueMap = { muted: 'tint', elevated: 'soft', accented: 'strong', inverted: 'neutral' }
const BORDER: ValueMap = { muted: 'default', accented: 'strong', inverted: 'neutral' }

/** The utilities a color token goes with: gradient stops follow `bg`, rings, dividers, outlines and SVG paints follow `border`. */
const UTILITIES: [RegExp, ValueMap][] = [
  [/^text$/, TEXT],
  [/^(?:bg|from|via|to)$/, BG],
  [/^(?:border(?:-[xytrblse])?|ring|ring-offset|divide|outline|fill|stroke)$/, BORDER]
]

const UTILITY = /^([a-z]+(?:-[a-z]+)?)-([a-z]+)(\/.+)?$/

const VARIABLES: ValueMap = {
  '--ui-text-highlighted': '--ui-text-strong',
  '--ui-text': '--ui-text-default',
  '--ui-text-toned': '--ui-text-default',
  '--ui-text-dimmed': '--ui-text-faint',
  '--ui-text-inverted': '--ui-text-contrast',
  '--ui-bg': '--ui-bg-default',
  '--ui-bg-muted': '--ui-bg-tint',
  '--ui-bg-elevated': '--ui-bg-soft',
  '--ui-bg-accented': '--ui-bg-strong',
  '--ui-bg-inverted': '--ui-neutral',
  '--ui-border': '--ui-border-default',
  '--ui-border-muted': '--ui-border-default',
  '--ui-border-accented': '--ui-border-strong',
  '--ui-border-inverted': '--ui-neutral'
}

/** Whole names only: `--ui-text` and not the start of `--ui-text-muted`. */
const VARIABLE = /--ui-(?:text|bg|border)(?:-[a-z]+)?(?![\w-])/g

/** Removed tokens that fold into another one: an override of both now sets the same variable twice. */
const MERGED = new Set(['--ui-text-toned', '--ui-bg-muted', '--ui-bg-inverted', '--ui-border-muted', '--ui-border-inverted'])

/** Tokens that are translucent in v5: an override with a plain color makes them opaque. */
const TRANSLUCENT = new Set(['--ui-bg-elevated', '--ui-bg-accented', '--ui-border', '--ui-border-accented'])

/** The v5 class for a v4 one: `hover:bg-accented/75` gives `bg-strong/75`, `bg-elevated/50` gives `bg-tint`. */
export function renameUtility(utility: string): string | undefined {
  if (utility === 'outline-primary/25') return 'outline-focus'
  const match = utility.match(UTILITY)
  if (!match) return
  const [, prefix, name, opacity = ''] = match
  const map = UTILITIES.find(([pattern]) => pattern.test(prefix!))?.[1]
  const to = map?.[name!]
  if (!to) return
  if (map === BG && name === 'elevated' && opacity === '/50') return `${prefix}-tint`
  return `${prefix}-${to}${opacity}`
}

function migrateClasses(ctx: Context) {
  for (const text of texts(ctx)) {
    for (const { token, start } of classTokens(text)) {
      const { utility, start: offset } = utilityOf(token)
      const to = renameUtility(utility)
      if (to) {
        ctx.s.overwrite(start + offset, start + offset + utility.length, to)
        record(ctx, SECTION)
      }
    }

    if (text.kind === 'string' || text.kind === 'class') {
      // `` `bg-${tone}` `` builds a class the codemod can't read
      const dynamic = text.value.match(/(?:^|\s|:)!?(?:text|bg|from|via|to|border(?:-[xytrblse])?|ring|ring-offset|divide|outline|fill|stroke)-$/)
      if (dynamic && ctx.code[text.start + text.value.length] === '$') {
        report(ctx, SECTION, text.start + dynamic.index!, 'Runtime class: a token it builds may be renamed, like `bg-elevated` to `bg-soft`. Check the values it takes.')
      }
    }

    for (const { name, start } of variables(text, VARIABLE)) {
      const to = VARIABLES[name]
      if (!to) continue
      ctx.s.overwrite(start, start + name.length, to)
      record(ctx, SECTION)
      // Stylesheets and `style` attributes declare, other strings read
      if (text.kind !== 'css' && text.kind !== 'attribute') continue
      // A declaration, not a `var()` read
      const declaration = text.value.slice(start - text.start + name.length).match(/^\s*:([^;}]*)/)
      if (!declaration) continue
      if (MERGED.has(name)) {
        report(ctx, SECTION, start, `\`${name}\` is removed, its override now sets \`${to}\`. Check that the rule doesn't set it twice.`)
      } else if (TRANSLUCENT.has(name) && !/transparent|color-mix|\/\s*[\d.]+%?\s*\)/.test(declaration[1]!)) {
        report(ctx, SECTION, start, `\`${to}\` is translucent in v5, a plain color makes it opaque. Mix it with \`transparent\` to keep it translucent.`)
      }
    }

    if (text.kind === 'css') {
      // Braces in strings and comments don't count
      const masked = maskCss(text.value)
      for (const match of masked.matchAll(/@layer\s+theme\s*\{/g)) {
        // The whole block, nested rules included
        let end = match.index + match[0].length
        for (let depth = 1; depth && end < masked.length; end++) {
          if (masked[end] === '{') depth++
          else if (masked[end] === '}') depth--
        }
        if (/--ui-/.test(text.value.slice(match.index, end))) {
          report(ctx, SECTION, text.start + match.index, 'The tokens move to `@layer base`: move this override to `@layer base` or out of any layer.')
        }
      }
    }
  }
}

export default {
  section: SECTION,

  note: '`bg-soft`, `bg-strong`, `border-default` and `border-strong` are translucent now. Use `bg-opaque-soft` where a fill covers other content, like a badge on an image.',

  run: migrateClasses
} satisfies Migration
