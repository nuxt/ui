import type { Context } from '../ast'
import { record, report, walk, walkElements } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { addAttributes, attributesOf, migrateComponents, walkComponents } from '../components'
import { texts } from '../strings'
import { OVERLAY } from './dialog'

const SECTION = 'drawer'

const REMOVED = ['nested', 'shouldScaleBackground', 'setBackgroundColorOnScale', 'closeThreshold', 'scrollLockTimeout', 'fixed', 'noBodyStyles', 'handleOnly', 'preventScrollRestoration']
const EVENTS = 'removed, use `update:open` or `@open-change-complete`'
const VAUL = /data-vaul-[\w-]*/g
const VAUL_MESSAGE = (name: string) => `\`${name}\` is gone with vaul-vue: drop \`data-vaul-drawer-wrapper\`, move selectors to the \`drawer-*\` \`data-slot\` attributes or the state attributes`

/** `mode` of the components that open their menu in an overlay. */
const MODES = ['Header', 'Sidebar', 'DashboardSidebar']

/** Drawer is built on UI SDK's: `active-snap-point` is `snap-point`, the vaul props go, the v4 look is kept. `direction` is renamed by `start-and-end-sides`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Drawer: {
      props: {
        ...OVERLAY.props,
        activeSnapPoint: { to: 'snapPoint' },
        ...Object.fromEntries(REMOVED.map(name => [name, { remove: true } satisfies PropRule]))
      },
      events: { ...OVERLAY.events, drag: { report: EVENTS }, release: { report: EVENTS }, close: { report: EVENTS }, animationEnd: { report: EVENTS } },
      slots: OVERLAY.slots,
      slotReports: { container: 'removed, move its classes to `content`' }
    },
    Slideover: OVERLAY,
    Header: { slots: { overlay: 'backdrop' } },
    DashboardSidebar: { slots: { overlay: 'backdrop' } }
  })

  walkComponents(ctx, (element, component) => {
    const attributes = attributesOf(element).filter(attribute => attribute.kind !== 'on')
    const label = `${ctx.prefix}${component}`

    if (component === 'Drawer') {
      // `inset` now defaults to `true`, and the handle no longer shows from the sides
      const added: string[] = []
      if (!attributes.some(attribute => attribute.name === 'inset')) added.push(':inset="false"')
      const direction = attributes.find(attribute => attribute.name === 'direction')
      const sided = direction?.kind === 'static' && ['left', 'right'].includes(direction.value?.value ?? '')
      if (sided && !attributes.some(attribute => attribute.name === 'handle')) added.unshift('handle')
      if (direction && direction.kind !== 'static' && !attributes.some(attribute => attribute.name === 'handle')) {
        report(ctx, SECTION, direction.prop.loc.start.offset, `\`direction\` on ${label}: the handle no longer shows from the \`start\` and the \`end\`, add \`handle\` where it gives \`left\` or \`right\``)
      }
      if (added.length) {
        addAttributes(ctx, element, added)
        record(ctx, SECTION)
      }
    }

    // `mode="modal"` is `dialog`, `slideover` is `drawer`, and the old bottom sheet `drawer` keeps its side through `menu`
    if (MODES.includes(component)) {
      const mode = attributes.find(attribute => attribute.name === 'mode')
      if (!mode) return
      if (mode.kind !== 'static') {
        report(ctx, SECTION, mode.prop.loc.start.offset, `\`mode\` on ${label}: \`modal\` is \`dialog\` and \`slideover\` is \`drawer\` now, and an old \`drawer\` keeps its bottom sheet with \`:menu="{ side: 'bottom', inset: true }"\``)
        return
      }
      const value = mode.value?.value
      if (value === 'modal' || value === 'slideover') {
        ctx.s.overwrite(mode.value!.start, mode.value!.end, value === 'modal' ? 'dialog' : 'drawer')
        record(ctx, SECTION)
      } else if (value === 'drawer') {
        if (attributes.some(attribute => attribute.name === 'menu')) {
          report(ctx, SECTION, mode.prop.loc.start.offset, `\`mode="drawer"\` on ${label} is a side drawer now: add \`side: 'bottom', inset: true\` to \`menu\` to keep the bottom sheet`)
        } else {
          ctx.s.appendLeft(mode.prop.loc.end.offset, ' :menu="{ side: \'bottom\', inset: true }"')
          record(ctx, SECTION)
        }
      }
    }
  })

  // A Drawer imported from its file, rendered with `<component :is>` where its props can't be read
  for (const script of ctx.scripts) {
    walk(script, (node, parent) => {
      if (parent?.type === 'TSImportType' || parent?.type === 'TSLiteralType') return
      if (node.type === 'StringLiteral' && /^@nuxt\/ui\/components\/Drawer\.vue$/.test(node.value)) {
        report(ctx, SECTION, node.start, 'Drawers rendered from this import: `inset` now defaults to `true`, add `:inset="false"` for the v4 look, and `direction` is now `side`')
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
