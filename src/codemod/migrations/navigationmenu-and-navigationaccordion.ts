import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { attributesOf, migrateComponents, removeAttribute, renameTag, templateSlots, valueSource, walkComponents } from '../components'
import { addImport } from '../imports'

const SECTION = 'navigationmenu-and-navigationaccordion'

const remove = (names: string[]) => Object.fromEntries(names.map(name => [name, { remove: true } satisfies PropRule]))
const MULTIPLE: PropRule = { replace: { multiple: 'multiple', single: '' }, otherwise: 'where it gives `multiple`, set `multiple`' }

/** A vertical NavigationMenu, which v4 rendered as an accordion. */
function isVertical(attributes: ReturnType<typeof attributesOf>) {
  return attributes.some(attribute => attribute.name === 'orientation' && attribute.kind === 'static' && attribute.value?.value === 'vertical')
}

/**
 * A vertical NavigationMenu is a NavigationAccordion, and ContentNavigation is one too.
 * NavigationMenu props and theme slots follow UI SDK's.
 */
function run(ctx: Context) {
  const accordions = new Set<any>()
  walkComponents(ctx, (element, component) => {
    if (component !== 'NavigationMenu') return
    const attributes = attributesOf(element)
    if (!isVertical(attributes)) {
      const orientation = attributes.find(attribute => attribute.name === 'orientation' && attribute.kind === 'bind')
      if (orientation) report(ctx, SECTION, orientation.prop.loc.start.offset, `\`orientation\` on ${ctx.prefix}NavigationMenu: a vertical one opens its children in a flyout now, use ${ctx.prefix}NavigationAccordion for the inline accordion`)
      return
    }
    // A sidebar menu that collapses to icons stays a menu: NavigationAccordion has no `collapsed`
    const collapsing = attributes.find(attribute => ['collapsed', 'popover'].includes(attribute.name) && attribute.kind !== 'on')
    if (collapsing) {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}NavigationMenu with \`orientation="vertical"\` and \`${collapsing.name}\` stays a menu: its children open in a flyout now, not inline`)
      return
    }
    if (!renameTag(ctx, element, component, 'NavigationAccordion')) {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}NavigationMenu with \`orientation="vertical"\` is now ${ctx.prefix}NavigationAccordion: import \`@nuxt/ui/components/NavigationAccordion.vue\` for this one`)
      return
    }
    accordions.add(element)
    for (const attribute of attributes) {
      if (attribute.name === 'orientation') removeAttribute(ctx, attribute)
    }
    if (attributes.some(attribute => attribute.name === 'ui') || templateSlots(element).length) {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}NavigationMenu with \`orientation="vertical"\` is now ${ctx.prefix}NavigationAccordion: check its \`ui\` and slots against NavigationAccordion`)
    }
    record(ctx, SECTION)
  })

  const accordion = { type: MULTIPLE, ...remove(['collapsible']) }
  migrateComponents(ctx, SECTION, {
    NavigationMenu: {
      props: {
        delayDuration: { to: 'delay' },
        disablePointerLeaveClose: { report: 'removed, set a `close-delay` instead' },
        disableHoverTrigger: { replace: { '': ':open-on-hover="false"', ':true': ':open-on-hover="false"', ':false': '' }, otherwise: 'it is `:open-on-hover="false"` now' },
        ...remove(['type', 'collapsible', 'popover', 'disableClickTrigger', 'skipDelayDuration', 'as'])
      },
      slots: { linkLeadingIcon: 'linkIcon', label: 'groupLabel' },
      slotReports: { viewportWrapper: 'removed' }
    }
  }, undefined, { only: element => !accordions.has(element) })
  migrateComponents(ctx, SECTION, {
    NavigationMenu: { props: accordion, slots: { linkLeadingIcon: 'linkIcon', label: 'groupLabel' } }
  }, undefined, { only: element => accordions.has(element), config: false })
  // `:navigation="navigation"` gives `:items="mapContentNavigation(navigation ?? [])"`
  walkComponents(ctx, (element, component) => {
    if (component !== 'ContentNavigation') return
    const navigation = attributesOf(element).find(attribute => attribute.name === 'navigation' && attribute.kind !== 'on')
    if (!navigation) return
    const value = valueSource(ctx, navigation)
    if (navigation.kind !== 'bind' || !value || !addImport(ctx, 'mapContentNavigation', '@nuxt/ui/utils/content')) {
      report(ctx, SECTION, navigation.prop.loc.start.offset, 'NavigationAccordion takes `items`: `:items="mapContentNavigation(navigation)"`, with `mapContentNavigation` from `@nuxt/ui/utils/content`')
      return
    }
    const quote = ctx.code[navigation.prop.loc.end.offset - 1] === '\'' ? '\'' : '"'
    ctx.s.overwrite(navigation.prop.loc.start.offset, navigation.prop.loc.end.offset, `:items=${quote}mapContentNavigation(${value} ?? [])${quote}`)
    record(ctx, SECTION)
  })
  migrateComponents(ctx, SECTION, {
    ContentNavigation: {
      props: {
        ...accordion,
        ...remove(['defaultOpen', 'level', 'as'])
      },
      templateSlots: { 'link': 'item', 'link-leading': 'item-leading', 'link-title': 'item-label', 'link-trailing': 'item-trailing' },
      slots: { list: 'accordion', listWithChildren: 'childList', itemWithChildren: 'item', content: 'panel', linkTitle: 'linkLabel', linkLeadingIcon: 'linkIcon' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
