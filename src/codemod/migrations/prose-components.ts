import type { Context, ValueMap } from '../ast'
import { configObjects, isObject, property, record, renameKeys, report, walkElements } from '../ast'
import type { Migration } from '..'
import { attributesOf, removeAttribute } from '../components'
import { mdcComponents } from './prose-attributes'

const SECTION = 'prose-components'

const SLOTS: Record<string, ValueMap> = {
  codeGroup: { trigger: 'tab', triggerIcon: 'tabIcon', triggerLabel: 'label' },
  codeTree: { list: 'tree', link: 'label', linkLeadingIcon: 'itemIcon', linkLabel: 'itemText', linkTrailing: 'itemTrailing', linkTrailingIcon: 'indicator', listWithChildren: 'group' },
  img: { overlay: 'backdrop' }
}

const ACCORDION = /^(?:Lazy)?ProseAccordion$|^(?:lazy-)?prose-accordion$/

const TYPE = 'set `:multiple="false"` where it gives `single`, `multiple` is the default now'

/**
 * CodeGroup, CodeTree and Img rename theme slots in `ui.prose`, CodeTree's `active` variant is reported.
 * The prose Accordion's `type="multiple"` goes, `type="single"` is `:multiple="false"`, in templates and in Markdown.
 */
function run(ctx: Context) {
  for (const ui of configObjects(ctx)) {
    const prose = property(ui, 'prose')
    if (!isObject(prose)) continue
    for (const [name, map] of Object.entries(SLOTS)) {
      const config = property(prose, name)
      if (!isObject(config)) continue
      const slots = property(config, 'slots')
      if (isObject(slots)) record(ctx, SECTION, renameKeys(ctx, slots, map))
      const active = name === 'codeTree' && property(config, 'variants')
      const variant = isObject(active) && property(active, 'active')
      if (variant) report(ctx, SECTION, variant.start, 'The CodeTree `active` variant is removed: style `data-selected:` on `label`')
    }
  }

  if (ctx.template) {
    walkElements(ctx.template, (element) => {
      if (!ACCORDION.test(element.tag)) return
      const type = attributesOf(element).find(attribute => attribute.name === 'type')
      if (!type) return
      if (type.kind === 'static' && type.value?.value === 'multiple') {
        removeAttribute(ctx, type)
        record(ctx, SECTION)
      } else if (type.kind === 'static' && type.value?.value === 'single') {
        ctx.s.overwrite(type.prop.loc.start.offset, type.prop.loc.end.offset, ':multiple="false"')
        record(ctx, SECTION)
      } else {
        report(ctx, SECTION, type.prop.loc.start.offset, `\`type\` on ProseAccordion is removed: ${TYPE}`)
      }
    })
  }

  if (!/\.md$/.test(ctx.filename)) return
  // `::accordion{type="single"}`
  for (const { component, attributes } of mdcComponents(ctx.code, /accordion/)) {
    if (component !== 'accordion') continue
    for (const attribute of attributes) {
      if (attribute.name !== 'type' && attribute.name !== ':type') continue
      const value = attribute.name === 'type' ? attribute.value.replace(/^["']|["']$/g, '') : undefined
      if (value === 'multiple') {
        // `{type="multiple" class="x"}` loses the space after it too
        const end = ctx.code[attribute.from - 1] === '{' ? attribute.end + (/^\s*/.exec(ctx.code.slice(attribute.end))![0].length) : attribute.end
        ctx.s.remove(attribute.from, end)
        record(ctx, SECTION)
      } else if (value === 'single') {
        ctx.s.overwrite(attribute.start, attribute.end, ':multiple="false"')
        record(ctx, SECTION)
      } else {
        report(ctx, SECTION, attribute.start, `\`type\` on \`accordion\` is removed: ${TYPE}`)
      }
    }
  }
}

export default {
  section: SECTION,
  run,
  note: 'With `@nuxt/content` or `@nuxtjs/mdc`, H2 to H4 lose their anchor links: set `anchor` on them through `<UTheme :props>` around the rendered content.'
} satisfies Migration
