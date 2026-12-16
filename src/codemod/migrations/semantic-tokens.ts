import type { Context, ValueMap } from '../ast'
import { maskCss, record, report } from '../ast'
import type { Migration } from '..'
import type { Text } from '../strings'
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
const VARIABLE = /--ui-(?:text|bg|border)(?:-[a-z]+)?(?![\w\\-])/g

/** Removed tokens that fold into another one: an override of both now sets the same variable twice. */
const MERGED = new Set(['--ui-text-toned', '--ui-bg-muted', '--ui-bg-inverted', '--ui-border-muted', '--ui-border-inverted'])

/** What else the v5 variable of a merged token sets. */
const SHARED: Record<string, string> = {
  '--ui-text-toned': 'the default text',
  '--ui-bg-muted': 'the v4 `bg-elevated/50` surfaces',
  '--ui-bg-inverted': 'neutral borders, rings and fills like the Input focus ring',
  '--ui-border-muted': 'the default borders',
  '--ui-border-inverted': '`bg-neutral` surfaces (v4 `bg-inverted`) and neutral fills'
}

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

/** A variable declaration of a stylesheet or a `style` attribute, with the rule it sits in. */
interface Declaration { name: string, value: string, start: number, end: number, block: number }

function declarationsOf(text: Text): Declaration[] {
  // Strings and comments hold no declarations, in a `style` attribute too
  const masked = maskCss(text.value)
  // The offset of the `{` each character sits in, -1 at the top level and in a `style` attribute
  const blocks: number[] = []
  const stack: number[] = []
  for (let index = 0; index < masked.length; index++) {
    if (masked[index] === '}') stack.pop()
    blocks.push(stack.at(-1) ?? -1)
    if (masked[index] === '{') stack.push(index)
  }
  // `--ui-bg-inverted\ x` names another property: an escape continues the name
  return [...masked.matchAll(/(?<![\w-])(--ui-[a-z-]+)\s*:([^;{}]*);?/g)].filter(match => text.value[match.index + match[1]!.length] !== '\\').map(match => ({
    name: match[1]!,
    value: text.value.slice(match.index + match[0].indexOf(':') + 1, match.index + match[0].length - (match[0].endsWith(';') ? 1 : 0)).trim(),
    start: text.start + match.index,
    end: text.start + match.index + match[0].length,
    block: blocks[match.index]!
  }))
}

/**
 * Merged tokens a rule sets to the same value as the other token of their v5 variable, like `--ui-bg-inverted` and
 * `--ui-border-inverted` both set to `var(--ui-color-neutral-950)`: the first declaration of the rule is renamed, the others go.
 */
function safeMerges(text: Text): Map<number, 'rename' | 'remove'> {
  const plan = new Map<number, 'rename' | 'remove'>()
  if (text.kind !== 'css' && text.kind !== 'attribute') return plan
  const declarations = declarationsOf(text)
  for (const declaration of declarations) {
    if (!MERGED.has(declaration.name)) continue
    const to = VARIABLES[declaration.name]
    const others = declarations.filter(other => other !== declaration && other.block === declaration.block && (other.name === to || VARIABLES[other.name] === to))
    // The other v4 token must be there: a repeated `--ui-bg-inverted` alone doesn't make a pair
    if (!others.some(other => other.name !== declaration.name) || others.some(other => other.name === to || other.value !== declaration.value)) continue
    const first = [declaration, ...others].sort((a, b) => a.start - b.start)[0]!
    plan.set(declaration.start, first === declaration && others.every(other => MERGED.has(other.name)) ? 'rename' : 'remove')
  }
  return plan
}

/** A declaration with its line when it stands alone on it. */
function lineOf(ctx: Context, declaration: Declaration): [number, number] {
  let start = declaration.start
  while (start > 0 && (ctx.code[start - 1] === ' ' || ctx.code[start - 1] === '\t')) start--
  if (start > 0 && ctx.code[start - 1] !== '\n') return [declaration.start, declaration.end]
  let end = declaration.end
  while (ctx.code[end] === ' ' || ctx.code[end] === '\t') end++
  if (ctx.code[end] === '\r') end++
  return ctx.code[end] === '\n' ? [start, end + 1] : [declaration.start, declaration.end]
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

    const merges = safeMerges(text)
    const declarations = merges.size ? declarationsOf(text) : []
    const removed: [number, number][] = []
    for (const { name, start } of variables(text, VARIABLE)) {
      const to = VARIABLES[name]
      if (!to || removed.some(([from, end]) => start >= from && start < end)) continue
      if (merges.get(start) === 'remove') {
        const range = lineOf(ctx, declarations.find(declaration => declaration.start === start)!)
        ctx.s.remove(...range)
        removed.push(range)
        record(ctx, SECTION)
        continue
      }
      // A declaration, not a `var()` read: in stylesheets, `style` attributes, arbitrary properties like `[--ui-bg:white]`
      // in classes and strings, and `:style` keys like `{ '--ui-bg': 'white' }`
      const declares = text.kind === 'css' || text.kind === 'attribute' || ((text.kind === 'class' || text.kind === 'string') && text.value[start - text.start - 1] === '[')
      const declaration = declares ? text.value.slice(start - text.start + name.length).match(/^\s*:([^;}\]]*)/) : undefined
      const key = text.sets && text.value === name
      if ((declaration || key) && MERGED.has(name) && !merges.has(start)) {
        // Two v4 tokens share the v5 one: moving the override would also change the other
        report(ctx, SECTION, start, `\`${name}\` is removed. Its v5 variable \`${to}\` also sets ${SHARED[name]}: move this override to \`${to}\` only if both should change.`)
        continue
      }
      ctx.s.overwrite(start, start + name.length, to)
      record(ctx, SECTION)
      if (!declaration) continue
      if (TRANSLUCENT.has(name) && !/transparent|color-mix|\/\s*[\d.]+%?\s*\)/.test(declaration[1]!)) {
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
