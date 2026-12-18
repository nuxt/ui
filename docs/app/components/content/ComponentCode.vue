<!-- eslint-disable no-useless-escape -->
<script setup lang="ts">
import json5 from 'json5'
import { upperFirst, camelCase, kebabCase } from 'scule'
import { hash } from 'ohash'
import { CalendarDate, Time } from '@internationalized/date'
import * as theme from '#build/ui'
import { get, set } from '#ui/utils'

interface CastImport {
  name: string
  from: string
}

interface Cast {
  get: (args: any) => any
  template: (args: any) => string
  imports: CastImport[]
}

type CastDateValue = [number, number, number]
type CastTimeValue = [number, number, number]
type CastTimeRangeValue = { start: CastTimeValue, end: CastTimeValue }

const castMap: Record<string, Cast> = {
  'DateValue': {
    get: (args: CastDateValue) => new CalendarDate(...args),
    template: (value: CalendarDate) => {
      return value ? `new CalendarDate(${value.year}, ${value.month}, ${value.day})` : 'null'
    },
    imports: [{ name: 'CalendarDate', from: '@internationalized/date' }]
  },
  'DateValue[]': {
    get: (args: CastDateValue[]) => args.map(date => new CalendarDate(...date)),
    template: (value: CalendarDate[]) => {
      return value ? `[${value.map(date => `new CalendarDate(${date.year}, ${date.month}, ${date.day})`).join(', ')}]` : '[]'
    },
    imports: [{ name: 'CalendarDate', from: '@internationalized/date' }]
  },
  'DateRange': {
    get: (args: { start: CastDateValue, end: CastDateValue }) => ({ start: new CalendarDate(...args.start), end: new CalendarDate(...args.end) }),
    template: (value: { start: CalendarDate, end: CalendarDate }) => {
      if (!value.start || !value.end) {
        return `{ start: null, end: null }`
      }

      return `{ start: new CalendarDate(${value.start.year}, ${value.start.month}, ${value.start.day}), end: new CalendarDate(${value.end.year}, ${value.end.month}, ${value.end.day}) }`
    },
    imports: [{ name: 'CalendarDate', from: '@internationalized/date' }]
  },
  'TimeValue': {
    get: (args: CastTimeValue) => new Time(...args),
    template: (value: Time) => {
      return value ? `new Time(${value.hour}, ${value.minute}, ${value.second})` : 'null'
    },
    imports: [{ name: 'Time', from: '@internationalized/date' }]
  },
  'TimeRangeValue': {
    get: (args: CastTimeRangeValue) => ({ start: new Time(...args.start), end: new Time(...args.end) }),
    template: (value: { start: Time, end: Time }) => {
      return value ? `{ start: new Time(${value.start.hour}, ${value.start.minute}, ${value.start.second}), end: new Time(${value.end.hour}, ${value.end.minute}, ${value.end.second}) }` : 'null'
    },
    imports: [{ name: 'Time', from: '@internationalized/date' }]
  }
}

const props = defineProps<{
  prose?: boolean
  prefix?: string
  /** Override the slug taken from the route */
  slug?: string
  class?: any
  /** List of props to ignore in selection */
  ignore?: string[]
  /** List of props to hide from code and selection */
  hide?: string[]
  /** List of props to externalize in script setup */
  external?: string[]
  /** The types of the externalized props */
  externalTypes?: string[]
  /** List of props to use with `v-model` */
  model?: string[]
  /** List of props to cast from code and selection */
  cast?: { [key: string]: string }
  /** List of items for each prop */
  items?: { [key: string]: string[] }
  props?: { [key: string]: any }
  slots?: { [key: string]: any }
  /**
   * Whether to format the code with Prettier
   * @defaultValue false
   */
  prettier?: boolean
  /**
   * Whether to collapse the code block
   * @defaultValue false
   */
  collapse?: boolean
  /**
   * A list of line numbers to highlight in the code block
   */
  highlights?: number[]
  /**
   * Whether to add overflow-hidden to wrapper
   */
  overflowHidden?: boolean
  /**
   * Whether to add background-elevated to wrapper
   */
  elevated?: boolean
}>()

const route = useRoute()
const { $prettier } = useNuxtApp()

const camelName = camelCase(props.slug ?? route.path.split('/').pop() ?? '')
const name = `${props.prose ? 'Prose' : 'U'}${upperFirst(camelName)}`
const component = defineAsyncComponent(() => {
  if (props.prefix) {
    return import(`#ui/components/${props.prefix}/${upperFirst(camelName)}.vue`)
  }

  if (props.prose) {
    return import(`#ui/components/prose/${upperFirst(camelName)}.vue`)
  }

  return import(`#ui/components/${upperFirst(camelName)}.vue`)
})

const componentProps = reactive({
  ...Object.fromEntries(Object.entries(props.props || {}).map(([key, value]) => {
    const cast = props.cast?.[key]

    if (cast && !castMap[cast]) {
      throw new Error(`Unknown cast: ${cast}`)
    }

    return [key, cast ? castMap[cast]!.get(value) : value]
  }))
})
const componentEvents = reactive({
  ...Object.fromEntries((props.model || []).map(key => [`onUpdate:${key}`, (e: any) => setComponentProp(key, e)])),
  ...(componentProps.modelValue ? { 'onUpdate:modelValue': (e: any) => setComponentProp('modelValue', e) } : {})
})

function getComponentProp(name: string) {
  return get(componentProps, name) ?? undefined
}

function setComponentProp(name: string, value: any) {
  set(componentProps, name, value)
}

const componentTheme = ((props.prose ? theme.prose : theme) as any)[camelName]
const { data: meta } = await useFetchComponentMeta(name as any)

function mapKeys(obj: object, parentKey = ''): any {
  return Object.entries(obj || {}).flatMap(([key, value]: [string, any]) => {
    if (typeof value === 'object' && !Array.isArray(value)) {
      return mapKeys(value, key)
    }

    const fullKey = parentKey ? `${parentKey}.${key}` : key

    return !props.ignore?.includes(fullKey) && !props.hide?.includes(fullKey) ? fullKey : undefined
  }).filter(Boolean)
}

// A union with `boolean` gets a select, its string literals (`'trap-focus'`) become extra options, unless it also takes free text
function booleanItems(prop: any) {
  const members = Object.values(prop?.schema?.schema || {}).filter((member): member is string => typeof member === 'string')
  if (!members.includes('true') || !members.includes('false') || members.includes('string') || members.includes('number')) {
    return
  }

  return [true, false, ...members.filter(member => /^".*"$/.test(member)).map(member => JSON.parse(member))].map(value => ({ value, label: String(value) }))
}

const options = computed(() => {
  const keys = mapKeys(props.props || {})

  return keys.map((key: string) => {
    const prop = meta.value?.meta?.props?.find((prop: any) => prop.name === key)
    const propItems = get(props.items, key, [])
    const items = propItems.length
      ? propItems.map((item: any) => ({
          value: item,
          label: String(item),
          chip: key.toLowerCase().endsWith('color') ? { color: item } : undefined
        }))
      : booleanItems(prop)
        ?? Object.keys(componentTheme?.variants?.[key] || {}).filter((variant) => {
          return variant !== 'true' && variant !== 'false'
        }).map(variant => ({
          value: variant,
          label: variant,
          chip: key.toLowerCase().endsWith('color') ? { color: variant } : undefined
        }))

    const type = props?.cast?.[key] ?? prop?.type

    return {
      name: key,
      label: key,
      // Determined from the original value so clearing a number input doesn't turn it into a text one
      inputType: type?.includes('number') && typeof get(props.props, key) === 'number' ? 'number' : 'text',
      items
    }
  })
})

function buildCode() {
  let code = ''

  if (props.prose) {
    code += `\`\`\`mdc
::${camelName}`

    const entries = Object.entries(componentProps).filter(([key, value]) => {
      return value !== undefined && value !== null && value !== '' && !props.hide?.includes(key)
    })

    // A multiline value can't be written inline, it goes in the YAML block.
    const isMultiline = (value: unknown) => typeof value === 'string' && value.includes('\n')

    const proseProps = entries.filter(([, value]) => !isMultiline(value)).map(([key, value]) => `${key}="${value}"`).join(' ')
    const blockProps = entries.filter(([, value]) => isMultiline(value)).map(([key, value]) => {
      return `${key}: |\n${value.trim().replace(/^(?=.)/gm, '  ')}`
    }).join('\n')

    if (proseProps.length) {
      code += `{${proseProps}}`
    }

    if (blockProps.length) {
      code += `
---
${blockProps}
---`
    }

    if (props.slots?.default) {
      code += `
${props.slots.default}`
    }

    code += `
::
\`\`\``

    return code
  }

  if (props.collapse) {
    code += `::code-collapse
`
  }

  code += `\`\`\`vue${props.highlights?.length ? ` {${props.highlights.join('-')}}` : ''}`

  if (props.external?.length) {
    code += `
<script setup lang="ts">
`
    const importsBySource = new Map<string, Set<string>>()

    // Collect imports from cast types
    for (const key of props.external) {
      const cast = props.cast?.[key]
      if (cast && castMap[cast]) {
        for (const imp of castMap[cast].imports) {
          if (!importsBySource.has(imp.from)) {
            importsBySource.set(imp.from, new Set())
          }
          importsBySource.get(imp.from)!.add(imp.name)
        }
      }
    }

    // Generate import statements
    for (const [source, names] of importsBySource) {
      code += `import { ${Array.from(names).join(', ')} } from '${source}'
`
    }

    if (props.externalTypes?.length) {
      const removeArrayBrackets = (type: string): string => type.endsWith('[]') ? removeArrayBrackets(type.slice(0, -2)) : type

      const types = props.externalTypes.map(type => removeArrayBrackets(type))
      code += `import type { ${types.join(', ')} } from '@nuxt/ui'
`
    }

    if (importsBySource.size > 0 || props.externalTypes?.length) {
      code += `
`
    }

    for (const [i, key] of props.external.entries()) {
      const cast = props.cast?.[key]
      const value = cast ? castMap[cast]!.template(componentProps[key]) : json5.stringify(componentProps[key], null, 2)?.replace(/,([ |\t\n]+[}|\]])/g, '$1')
      const type = props.externalTypes?.[i] ? `<${props.externalTypes[i]}>` : ''
      const refType = cast ? 'shallowRef' : 'ref'

      code += `const ${key === 'modelValue' ? 'value' : key} = ${refType}${type}(${value})
`
    }
    code += `<\/script>
`
  }

  code += `
<template>
  <${name}`
  for (const [key, value] of Object.entries(componentProps)) {
    if (key === 'modelValue') {
      code += ` v-model="value"`
      continue
    }

    if (props.model?.includes(key)) {
      code += ` v-model:${key}="${key}"`
      continue
    }

    if (value === undefined || value === null || value === '' || props.hide?.includes(key)) {
      continue
    }

    const prop = meta.value?.meta?.props?.find((prop: any) => prop.name === key)
    const propDefault = prop && (prop.default ?? prop.tags?.find(tag => tag.name === 'defaultValue')?.text ?? componentTheme?.defaultVariants?.[prop.name])
    const name = kebabCase(key)

    if (typeof value === 'boolean') {
      if (value && (propDefault === 'true' || propDefault === '`true`' || propDefault === true)) {
        continue
      }
      if (!value && (!propDefault || propDefault === 'false' || propDefault === '`false`' || propDefault === false)) {
        continue
      }

      code += value ? ` ${name}` : ` :${name}="false"`
    } else if (typeof value === 'object') {
      // A hidden key of an object prop, like `filter.autofocus`, is left out of the code
      const entries = Array.isArray(value) ? [] : Object.entries(value)
      const visibleEntries = entries.filter(([subKey]) => !props.hide?.includes(`${key}.${subKey}`))
      if (entries.length && !visibleEntries.length && !props.external?.includes(key)) {
        continue
      }

      const visibleValue = visibleEntries.length < entries.length ? Object.fromEntries(visibleEntries) : value
      const parsedValue = !props.external?.includes(key) ? json5.stringify(visibleValue, null, 2).replace(/,([ |\t\n]+[}|\])])/g, '$1') : key

      code += ` :${name}="${parsedValue}"`
    } else {
      if (propDefault === value) {
        continue
      }

      code += ` ${typeof value === 'number' ? ':' : ''}${name}="${value}"`
    }
  }

  if (props.slots) {
    code += `>`
    for (const [key, value] of Object.entries(props.slots)) {
      if (key === 'default') {
        code += props.slots.default
      } else {
        code += `
  <template #${key}>
    ${value}
  </template>\n`
      }
    }
    code += (Object.keys(props.slots).length > 1 ? '\n' : '') + `</${name}>`
  } else {
    code += ' />'
  }
  code += `\n</template>
\`\`\`
`

  if (props.collapse) {
    code += `
::`
  }

  return code
}

function wrapCode(markdown: string, cssClass: string) {
  if (props.collapse) {
    return markdown.replace('::code-collapse', `::code-collapse{class="${cssClass}"}`)
  }
  return `::div{class="${cssClass}"}\n${markdown}\n::`
}

const code = computed(() => {
  const nuxtCode = buildCode()
  const vueCode = addVueImports(nuxtCode)

  if (vueCode !== nuxtCode) {
    return wrapCode(nuxtCode, 'nuxt-only') + '\n\n' + wrapCode(vueCode, 'vue-only')
  }

  return nuxtCode
})

const playgroundUrl = computed(() => {
  if (props.prose) return null
  const rawMarkdown = buildCode()
  const vueMarkdown = addVueImports(rawMarkdown)
  const match = vueMarkdown.match(/```vue[^\n]*\n([\s\S]*?)\n```/)
  return match?.[1] ? getPlaygroundUrl(match[1].trim()) : null
})

const codeKey = computed(() => `component-code-${name}-${hash(props)}`)

const wrapperContainer = ref<HTMLElement | null>(null)
const componentContainer = ref<HTMLElement | null>(null)

const { data: markdown } = useAsyncData(codeKey, async () => {
  if (!props.prettier) {
    return code.value
  }

  let formatted = ''
  try {
    formatted = await $prettier.format(code.value, {
      trailingComma: 'none',
      semi: false,
      singleQuote: true,
      printWidth: 100
    })
  } catch {
    formatted = code.value
  }

  return formatted
}, { lazy: import.meta.client, watch: [code] })
</script>

<template>
  <div class="my-5" :style="{ '--ui-header-height': '4rem' }">
    <div ref="wrapperContainer" class="relative group/component">
      <div v-if="options.length" class="flex flex-wrap items-center gap-2.5 border border-default dark:border-strong border-b-0 relative rounded-t-md px-4 py-2.5 overflow-x-auto">
        <template v-for="option in options" :key="option.name">
          <UFormField
            :label="option.label"
            size="sm"
            class="inline-flex ring ring-strong rounded-sm"
            :ui="{
              wrapper: 'bg-tint bg-clip-padding rounded-l-sm flex border-r border-strong',
              label: 'text-muted px-2 py-1.5',
              container: 'mt-0'
            }"
          >
            <USelect
              v-if="option.items?.length"
              :model-value="getComponentProp(option.name)"
              :items="option.items"
              value-key="value"
              color="neutral"
              variant="soft"
              class="rounded-sm rounded-l-none min-w-12"
              :ui="{ itemLeadingChip: 'w-2' }"
              @update:model-value="setComponentProp(option.name, $event)"
            >
              <template v-if="option.name.toLowerCase().endsWith('color')" #leading="{ modelValue }">
                <UChip
                  v-if="modelValue"
                  inset
                  standalone
                  :color="(modelValue as any)"
                  size="sm"
                  class="size-2"
                />
              </template>
            </USelect>
            <UInput
              v-else
              :type="option.inputType"
              :model-value="getComponentProp(option.name)"
              color="neutral"
              variant="soft"
              class="rounded-sm rounded-l-none min-w-12"
              @update:model-value="setComponentProp(option.name, $event)"
            />
          </UFormField>
        </template>
      </div>

      <div v-if="component" ref="componentContainer" class="flex justify-center border border-b-0 border-default dark:border-strong relative p-4 z-1" :class="[!options.length && 'rounded-t-md', props.class, { 'overflow-hidden': props.overflowHidden, 'dark:bg-neutral-950/50': props.elevated }]">
        <component :is="component" v-bind="{ ...componentProps, ...componentEvents }">
          <template v-for="slot in Object.keys(slots || {})" :key="slot" #[slot]>
            <slot :name="slot" mdc-unwrap="p">
              {{ typeof slots?.[slot] === 'string' ? slots[slot].trim() : slots?.[slot] }}
            </slot>
          </template>
        </component>
      </div>

      <ClientOnly>
        <ComponentPlaygroundButton v-if="playgroundUrl" :to="playgroundUrl" :component="camelName" />

        <LazyComponentThemeVisualizer
          :container="componentContainer"
          :position-container="wrapperContainer"
          :slug="props.slug"
          :prose="props.prose"
        />
      </ClientOnly>
    </div>

    <DocsMarkdown v-if="markdown" :value="markdown" class="[&_pre]:rounded-t-none! [--ui-prose-flow:0]" />
  </div>
</template>
