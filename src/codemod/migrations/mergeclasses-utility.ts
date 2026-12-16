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
  const statements = importsFrom(ctx, /^@nuxt\/ui\/utils$/)
  const specifiers = statements.flatMap(statement => (statement.specifiers as Node[]).filter(specifier => importedName(specifier) === 'mergeClasses'))
  if (!specifiers.length) return
  // A call the codemod can't see, or a shadowing declaration: every import stays for a hand edit
  const unsafe = specifiers.filter(specifier => usedOtherwise(ctx, specifier.local.name))
  if (unsafe.length) {
    for (const specifier of unsafe) report(ctx, SECTION, specifier.start, '`mergeClasses` is removed: pass an array of classes instead, `[a, b]`')
    return
  }
  const names = new Set(specifiers.map(specifier => specifier.local.name as string))
  for (const statement of statements) moveSpecifiers(ctx, statement, specifier => importedName(specifier) === 'mergeClasses', undefined)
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
