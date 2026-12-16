import type { Context } from '../ast'
import { record, report, walk, walkElements } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { attributesOf, migrateComponents, sameCase, walkComponents } from '../components'
import { texts } from '../strings'

const SECTION = 'drawer-built-on-reka-ui'

const REMOVED = ['nested', 'shouldScaleBackground', 'setBackgroundColorOnScale', 'closeThreshold', 'scrollLockTimeout', 'fixed', 'noBodyStyles', 'handleOnly', 'preventScrollRestoration']
const EVENTS = 'removed, use `update:open`, `after:enter` or `after:leave`.'
const SNAP = ['snapPoint', 'activeSnapPoint', 'defaultSnapPoint']
const VAUL = /data-vaul-[\w-]*/g
const VAUL_MESSAGE = (name: string) => `\`${name}\` is gone with vaul-vue: drop \`data-vaul-drawer-wrapper\`, move selectors to the \`drawer-*\` \`data-slot\` attributes or \`data-state\`, \`data-swipe-direction\` and \`data-swiping\``

/** Drawer props and events that changed with Reka UI. `direction` is renamed by `start-and-end-sides`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Drawer: {
      props: {
        activeSnapPoint: { to: 'snapPoint' },
        ...Object.fromEntries(REMOVED.map(name => [name, { remove: true } satisfies PropRule]))
      },
      events: { drag: { report: EVENTS }, release: { report: EVENTS }, close: { report: EVENTS }, animationEnd: { report: EVENTS } }
    }
  })

  walkComponents(ctx, (element, component) => {
    if (component !== 'Drawer') return
    const attributes = attributesOf(element).filter(attribute => attribute.kind !== 'on')
    const label = `${ctx.prefix}${component}`

    // Without a snap point it opens at full height: keep the first one
    const points = attributes.find(attribute => attribute.name === 'snapPoints' && attribute.kind === 'bind')
    if (points && !attributes.some(attribute => SNAP.includes(attribute.name))) {
      const first = points.expression?.type === 'ArrayExpression' ? points.expression.elements[0] : undefined
      if (first && ['NumericLiteral', 'StringLiteral'].includes(first.type) && !ctx.code.slice(first.start, first.end).includes('"')) {
        const written = ctx.code.slice(...points.range)
        ctx.s.appendLeft(points.prop.loc.end.offset, ` :${sameCase(written, 'defaultSnapPoint')}="${ctx.code.slice(first.start, first.end)}"`)
        record(ctx, SECTION)
      } else {
        report(ctx, SECTION, points.prop.loc.start.offset, `\`snap-points\` on ${label}: it now opens at full height, set \`default-snap-point\` to the first snap point`)
      }
    }

    const unset = ['handle', 'inset'].filter(name => !attributes.some(attribute => attribute.name === name))
    if (unset.length === 2) {
      report(ctx, SECTION, element.loc.start.offset, `${label}: \`handle\` now defaults to \`false\` and \`inset\` to \`true\`, add \`handle :inset="false"\` for the v4 look`)
    } else if (unset[0] === 'handle') {
      report(ctx, SECTION, element.loc.start.offset, `${label}: \`handle\` now defaults to \`false\`, add \`handle\` for the v4 look`)
    } else if (unset[0] === 'inset') {
      report(ctx, SECTION, element.loc.start.offset, `${label}: \`inset\` now defaults to \`true\`, add \`:inset="false"\` for the v4 look`)
    }
  })

  // A Drawer imported from its file, rendered with `<component :is>` where its props can't be read
  for (const script of ctx.scripts) {
    walk(script, (node, parent) => {
      // Not `typeof import('…')`: the type renders nothing
      if (parent?.type === 'TSImportType' || parent?.type === 'TSLiteralType') return
      if (node.type === 'StringLiteral' && /^@nuxt\/ui\/components\/Drawer\.vue$/.test(node.value)) {
        report(ctx, SECTION, node.start, 'Drawers rendered from this import: `handle` now defaults to `false` and `inset` to `true`, add `handle :inset="false"` for the v4 look, and `direction` is now `side`')
      }
    })
  }

  // vaul-vue's attributes and selectors
  if (ctx.template) {
    walkElements(ctx.template, (element) => {
      for (const prop of element.props) {
        const name = prop.type === 6 ? prop.name : prop.arg?.type === 4 ? prop.arg.content : ''
        if (name.startsWith('data-vaul-')) report(ctx, SECTION, prop.loc.start.offset, VAUL_MESSAGE(name))
      }
    })
  }
  for (const text of texts(ctx)) {
    if (text.kind === 'attribute') continue
    for (const match of text.value.matchAll(VAUL)) report(ctx, SECTION, text.start + match.index, VAUL_MESSAGE(match[0]))
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
