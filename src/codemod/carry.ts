import type { Context, Node, Report } from './ast'
import { createContext, followEdits, isObject, opaqueMembers, record, STYLE, walk } from './ast'
import type { Carry } from './config'
import { addColor, APP_CONFIG, appendProperties, exportedConfig, finishObjects, importedNames, indentAt, objectOption, propertyNode } from './config'

/** A file of the run, after its own migrations. */
export interface Placed {
  filename: string
  /** The file as read. */
  original: string
  code: string
  changes: [section: string, count: number][]
  notes: string[]
  reports: Report[]
  carry: Carry[]
  /** Set when the file can't be parsed: nothing is written into it. */
  error?: Error
}

/** A carried setting no file takes, with what to tell the user where it stays. */
export interface Unplaced {
  carry: Carry
  message: string
}

const IMPORT = /@import\s[^;]+;/g
const NUXT_UI = /@import\s+(?:url\(\s*)?["']@nuxt\/ui["']/

/** A stylesheet with its comments blanked out, offsets kept. */
const uncommented = (code: string) => code.replace(/\/\*[\s\S]*?\*\//g, comment => comment.replace(/[^\n]/g, ' '))

/** How many leading folders two paths share. */
function shared(a: string, b: string): number {
  const x = a.split(/[/\\]/).slice(0, -1)
  const y = b.split(/[/\\]/).slice(0, -1)
  let count = 0
  while (count < x.length && x[count] === y[count]) count++
  return count
}

/** The file closest to `filename`, when one is closer than the others. */
function closest(files: Placed[], filename: string): Placed | undefined {
  const scored = files.map(file => [shared(file.filename, filename), file] as const).sort((a, b) => b[0] - a[0])
  const [first, second] = scored
  if (first && (!second || first[0] > second[0])) return first[1]
}

function reportAt(files: Placed[], carry: Carry, message: string) {
  const file = files.find(file => file.filename === carry.filename)!
  file.reports.push({ ...carry.at!, message })
}

/** Edits a placed file in place, through a fresh context on its migrated code. */
function edit(file: Placed, change: (ctx: Context) => boolean, dry?: boolean) {
  const ctx = createContext(file.code, file.filename, 'U')
  if (!change(ctx)) return false
  finishObjects(ctx)
  if (!dry) followEdits([...file.reports, ...file.carry.flatMap(entry => entry.at ?? [])], ctx.s)
  file.code = ctx.s.toString()
  for (const [section, count] of ctx.changes) {
    const entry = file.changes.find(([name]) => name === section)
    if (entry) entry[1] += count
    else file.changes.push([section, count])
  }
  return true
}

/** How deep a file is, so the app's root config wins over a layer's. */
const depth = (filename: string) => filename.split(/[/\\]/).length

/**
 * Writes what the migrations carried out of their files into the files that
 * take it: colors into the stylesheet that imports `@nuxt/ui`, `ui` keys into
 * `app.config.ts` or `app.use(ui, { ui })`. Returns what finds no single file,
 * which `migrateFiles` leaves where it was.
 */
export function place(files: Placed[], dry?: boolean): Unplaced[] {
  const unplaced: Unplaced[] = []
  const carried = files.flatMap(file => file.carry)
  const parsed = files.filter(file => !file.error)

  // Colors, by stylesheet. A `theme.colors` alias takes its palette from `ui.colors`.
  const colors = carried.filter(carry => carry.to === 'stylesheet')
  const stylesheets = parsed.filter(file => STYLE.test(file.filename) && NUXT_UI.test(uncommented(file.code)))
  const blocks = new Map<Placed, Carry[]>()
  // The colors each stylesheet gets, or is told to get, a palette for
  const given = new Map<Placed | undefined, Set<string>>()
  // The app's own colors first, a layer's after
  for (const carry of [...colors].sort((a, b) => depth(a.filename) - depth(b.filename))) {
    if (!carry.value) continue
    const target = closest(stylesheets, carry.filename)
    given.set(target, new Set([...given.get(target) ?? [], carry.key]))
    if (!target || /@plugin\s+["']@nuxt\/ui\/colors["']/.test(uncommented(target.code))) {
      unplaced.push({ carry, message: addColor(carry.key, carry.value) })
      continue
    }
    const first = blocks.get(target)?.find(entry => entry.key === carry.key)
    if (first) {
      if (first.value !== carry.value) unplaced.push({ carry, message: `\`${carry.key}\` is set to \`${first.value}\` from ${first.filename}, merge this into \`@plugin "@nuxt/ui/colors"\`` })
      continue
    }
    blocks.set(target, [...blocks.get(target) ?? [], carry])
  }
  // An alias is done only when its own stylesheet takes the palette
  for (const carry of colors.filter(carry => !carry.value)) {
    if (!given.get(closest(stylesheets, carry.filename))?.has(carry.key)) reportAt(files, carry, `Give \`${carry.key}\` a palette in \`@plugin "@nuxt/ui/colors"\`, like \`${carry.key}: indigo;\``)
  }
  for (const [target, entries] of blocks) {
    edit(target, (ctx) => {
      // After the last `@import`, which `NUXT_UI` found one of
      const imports = [...uncommented(ctx.code).matchAll(IMPORT)]
      const last = imports[imports.length - 1]!
      const lines = entries.map(carry => `  ${carry.key}: ${carry.value};`)
      ctx.s.appendLeft(last.index + last[0].length, `\n\n@plugin "@nuxt/ui/colors" {\n${lines.join('\n')}\n}`)
      record(ctx, entries[0]!.section, lines.length)
      return true
    }, dry)
  }

  // `ui` keys, by `app.config.ts` or by the file calling `app.use(ui)`
  const appConfigs = parsed.filter(file => APP_CONFIG.test(file.filename))
  const vuePlugins = parsed.filter(file => /\.[cm]?[jt]sx?$/.test(file.filename) && file.code.includes('@nuxt/ui/vue-plugin'))
  const keys = new Map<Placed, Carry[]>()
  for (const carry of carried.filter(carry => carry.to !== 'stylesheet')) {
    const target = closest(carry.to === 'app-config' ? appConfigs : vuePlugins, carry.filename)
    if (!target) {
      unplaced.push({ carry, message: carry.to === 'app-config' ? `Move this to \`ui.${carry.key}\` in \`app.config.ts\`` : `Move this to \`ui.${carry.key}\` in the Vue plugin options, \`app.use(ui, { ui })\`` })
      continue
    }
    keys.set(target, [...keys.get(target) ?? [], carry])
  }
  for (const [target, all] of keys) {
    const name = target.filename.split(/[/\\]/).pop()
    // One value per key: the app's own over a layer's
    const entries: Carry[] = []
    for (const carry of [...all].sort((a, b) => depth(a.filename) - depth(b.filename))) {
      const first = entries.find(entry => entry.key === carry.key)
      if (first) unplaced.push({ carry, message: `\`ui.${carry.key}\` in ${name} is set from ${first.filename}, merge this into it` })
      else entries.push(carry)
    }
    const placed = edit(target, ctx => entries[0]!.to === 'app-config' ? intoAppConfig(ctx, entries) : intoVuePlugin(ctx, entries), dry)
    if (!placed) {
      for (const carry of entries) unplaced.push({ carry, message: `Move this to \`ui.${carry.key}\` in ${name}` })
    }
  }
  return unplaced
}

/** Adds the keys to an object's `ui` object, writing `ui` when it has none. */
function intoUi(ctx: Context, object: Node, entries: Carry[]): boolean {
  const ui = objectOption(ctx, object, 'ui')
  // A spread can already give `ui`: a new one would hide it
  if (!propertyNode(object, 'ui') && opaqueMembers(object).length) return false
  // A second `ui`, a getter or a method one, decides what the app gets instead
  const named = (object.properties ?? []).filter((member: Node) => !member.computed && (member.key?.name ?? member.key?.value) === 'ui')
  if (named.length > 1 || named.some((member: Node) => member.type !== 'ObjectProperty')) return false
  // A spread after `ui` can replace it, and what was moved into it with it
  const at = object.properties?.indexOf(propertyNode(object, 'ui')) ?? -1
  if (at >= 0 && opaqueMembers(object).some(member => object.properties.indexOf(member) > at)) return false
  if (ui && entries.some(carry => propertyNode(ui.object, carry.key))) return false
  const lines = entries.map(carry => `${carry.key}: ${carry.value}`)
  if (ui) {
    appendProperties(ctx, ui.object, lines)
  } else if (!propertyNode(object, 'ui')) {
    appendProperties(ctx, object, [`ui: {\n${lines.map(line => `  ${line.replace(/\n/g, '\n  ')}`).join(',\n')}\n}`])
  } else {
    return false
  }
  for (const carry of entries) record(ctx, carry.section)
  return true
}

function intoAppConfig(ctx: Context, entries: Carry[]): boolean {
  const config = exportedConfig(ctx, 'defineAppConfig')
  return !!config && intoUi(ctx, config, entries)
}

/** `app.use(ui)` becomes `app.use(ui, { ui: { ... } })`. */
function intoVuePlugin(ctx: Context, entries: Carry[]): boolean {
  const plugins = importedNames(ctx, '@nuxt/ui/vue-plugin')
  let call: Node | undefined
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type === 'CallExpression' && node.callee.type === 'MemberExpression' && node.callee.property.name === 'use'
        && node.arguments[0]?.type === 'Identifier' && plugins.has(node.arguments[0].name)) call ??= node
    })
  }
  if (!call) return false
  const options = call.arguments[1]
  if (isObject(options)) return intoUi(ctx, options, entries)
  if (options) return false

  const indent = indentAt(ctx.code, call.start)
  const body = entries.map(carry => `${indent}    ${carry.key}: ${carry.value.replace(/\n/g, `\n${indent}    `)}`).join(',\n')
  ctx.s.appendLeft(call.arguments[0].end, `, {\n${indent}  ui: {\n${body}\n${indent}  }\n${indent}}`)
  for (const carry of entries) record(ctx, carry.section)
  return true
}
