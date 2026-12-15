import type { Context, Node } from '../ast'
import { configObjects, isObject, isString, properties, property, record, report, setString } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { attributesOf, migrateComponents, walkComponents } from '../components'

const SECTION = 'track-thickness'

const THINNER = 'no size has its v4 thickness now, pick one or set `--ui-control-thickness` on `root`.'
const thinner = (sizes: string[]) => Object.fromEntries(sizes.map(size => [size, THINNER]))
const keeps = (from: number, to: number, size: string) => `${from} → ${to}px, \`${size}\` keeps ${from}px.`

/** What each v4 size gives now, by component: the size that keeps the v4 thickness, or none. */
const PROGRESS = { 'xs': keeps(2, 1, 'sm'), 'sm': keeps(4, 2, 'md'), 'md': keeps(8, 4, 'xl'), ...thinner(['lg', 'xl']), '2xl': '`2xl` is removed, use `xl` and set `--ui-control-thickness` on `root` for a thicker track.' }
const SLIDER = { xs: keeps(6, 1, 'lg'), md: keeps(8, 4, 'xl'), ...thinner(['sm', 'lg', 'xl']) }
const SEPARATOR = { lg: keeps(4, 6, 'md'), ...thinner(['md', 'xl']) }

const VALUES = { '2xs': 'xs' }

const RULES: Record<string, ComponentRule> = {
  Progress: { props: { size: { values: VALUES, reportValues: PROGRESS } } },
  ProgressGroup: { props: { size: { values: VALUES, reportValues: PROGRESS } } },
  Slider: { props: { size: { reportValues: SLIDER } } },
  Separator: { props: { size: { reportValues: SEPARATOR } } }
}

/** The default `md` of these got thinner: 8px, now 4px. */
const DEFAULT_THINNER = ['Progress', 'ProgressGroup', 'Slider']

/** A `size` default for `component`, in app config `defaultVariants` or `<UTheme :props>`. */
function size(ctx: Context, component: string, value: Node | undefined, where: string) {
  const rule = RULES[component]?.props?.size
  if (!rule || !isString(value)) return
  const message = rule.reportValues?.[value.value]
  if (message) report(ctx, SECTION, value.start, `\`size: '${value.value}'\` ${where}: ${message}`)
  const to = rule.values?.[value.value]
  if (to) {
    setString(ctx, value, to)
    record(ctx, SECTION)
  }
}

const pascal = (name: string) => name.charAt(0).toUpperCase() + name.slice(1)

/** Sizes keep their name and change thickness, Progress and ProgressGroup lose `2xs`, now `xs` at 1px, and `2xl`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)

  walkComponents(ctx, (element, component) => {
    const attributes = attributesOf(element)
    if (component === 'Theme') {
      const props = attributes.find(attribute => attribute.name === 'props' && attribute.kind === 'bind')?.expression
      for (const [name, entry] of properties(props)) size(ctx, pascal(name), property(entry.value, 'size'), `in \`<${ctx.prefix}Theme :props>\``)
      return
    }
    if (!DEFAULT_THINNER.includes(component)) return
    // A `v-bind` object may set the size
    if (attributes.some(attribute => attribute.name === 'size') || element.props.some(prop => prop.type === 7 && prop.name === 'bind' && !prop.arg)) return
    report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}${component} has no \`size\`: the default \`md\` is 4px, was 8px. \`size="xl"\` keeps 8px.`)
  })

  for (const ui of configObjects(ctx)) {
    for (const [name, config] of properties(ui)) {
      if (isObject(config.value)) size(ctx, pascal(name), property(property(config.value, 'defaultVariants'), 'size'), `in the \`${name}\` theme`)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
