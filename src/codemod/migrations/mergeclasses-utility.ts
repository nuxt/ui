import type { Context } from '../ast'
import { record, walk } from '../ast'
import type { Migration } from '..'
import { importedName, importsFrom, moveSpecifiers } from '../imports'

const SECTION = 'mergeclasses-utility'

/** `mergeClasses(a, b)` becomes `[a, b]`, and its import goes. */
function run(ctx: Context) {
  const names = new Set<string>()
  for (const statement of importsFrom(ctx, /^@nuxt\/ui\/utils$/)) {
    for (const specifier of statement.specifiers) {
      if (importedName(specifier) === 'mergeClasses') names.add(specifier.local.name)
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
