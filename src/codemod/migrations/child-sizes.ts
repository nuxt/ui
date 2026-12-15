import type { Context, Node } from '../ast'
import { configObjects, expressions, isObject, keyName, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'

const SECTION = 'child-sizes'

const SIZES = ['leadingAvatarSize', 'itemLeadingAvatarSize', 'itemLeadingChipSize', 'itemTrailingKbdsSize', 'avatarSize', 'linkLeadingAvatarSize', 'linkLeadingChipSize', 'linkTrailingBadgeSize', 'trailingBadgeSize', 'kbdsSize']

function check(ctx: Context, object: Node) {
  walk(object, (node) => {
    const key = keyName(node)
    if (key && SIZES.includes(key)) report(ctx, SECTION, node.start, `\`${key}\` is removed, set the size on the child: \`avatar.size\`, \`chip.size\` or a kbd's \`size\``)
  })
}

/** The `*Size` theme slots are removed. The size moves to a child prop, per component and item: reported. */
function run(ctx: Context) {
  walkComponents(ctx, (element) => {
    const ui = attributesOf(element).find(attribute => attribute.name === 'ui' && attribute.kind === 'bind')
    if (isObject(ui?.expression)) check(ctx, ui!.expression)
  })
  for (const ui of configObjects(ctx)) check(ctx, ui)
  // `ui.leadingAvatarSize()` in a slot
  for (const expression of expressions(ctx)) {
    walk(expression, (node) => {
      const callee = node.type === 'CallExpression' || node.type === 'OptionalCallExpression' ? node.callee : undefined
      const name = callee && callee.type.endsWith('MemberExpression') && !callee.computed ? callee.property.name : undefined
      if (name && SIZES.includes(name)) report(ctx, SECTION, node.start, `\`${name}()\` is removed, set the size on the child: \`avatar.size\`, \`chip.size\` or a kbd's \`size\``)
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
