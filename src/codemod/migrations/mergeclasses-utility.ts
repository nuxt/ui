import type { Context, Node } from '../ast'
import { record, report, walk } from '../ast'
import type { Migration } from '..'
import { importedName, importsFrom, moveSpecifiers } from '../imports'

const SECTION = 'mergeclasses-utility'

/** Whether `name` is used other than as the callee of a call in scripts, declared again, or used in the template. */
function usedOtherwise(ctx: Context, name: string): boolean {
  let other = false
  for (const script of ctx.scripts) {
    walk(script, (node, parent) => {
      // A declaration, a parameter or a value reference all show as an identifier
      if (other || node.type !== 'Identifier' || node.name !== name) return
      if (parent?.type === 'ImportSpecifier') return
      if (parent?.type === 'CallExpression' && parent.callee === node) return
      other = true
    })
  }
  if (ctx.template) {
    // The root's own range is empty: its children span the template
    const children = ctx.template.children
    const source = children.length ? ctx.code.slice(children[0]!.loc.start.offset, children[children.length - 1]!.loc.end.offset) : ''
    if (new RegExp(`(?<![\\w$.])${name.replace(/\$/g, '\\$')}(?![\\w$])`).test(source)) other = true
  }
  return other
}

/** `mergeClasses(a, b)` becomes `[a, b]`, and its import goes. */
function run(ctx: Context) {
  const names = new Set<string>()
  for (const statement of importsFrom(ctx, /^@nuxt\/ui\/utils$/)) {
    for (const specifier of statement.specifiers as Node[]) {
      if (importedName(specifier) !== 'mergeClasses') continue
      // A call the codemod can't see, or a shadowing declaration: the import stays for a hand edit
      if (usedOtherwise(ctx, specifier.local.name)) {
        report(ctx, SECTION, specifier.start, '`mergeClasses` is removed: pass an array of classes instead, `[a, b]`')
        return
      }
      names.add(specifier.local.name)
    }
    moveSpecifiers(ctx, statement, specifier => importedName(specifier) === 'mergeClasses', undefined)
  }
  if (!names.size) return
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' || node.callee.type !== 'Identifier' || !names.has(node.callee.name)) return
      const args = node.arguments
      if (args.length) {
        ctx.s.overwrite(node.start, args[0].start, '[')
        ctx.s.overwrite(args[args.length - 1].end, node.end, ']')
      } else {
        ctx.s.overwrite(node.start, node.end, '[]')
      }
      record(ctx, SECTION)
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
