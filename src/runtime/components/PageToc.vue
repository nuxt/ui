<script lang="ts">
import type { VNode } from 'vue'
import type { ChangeDetails } from '@ui-sdk/core'
import type { CollapsibleOptions, CollapsibleOpenChangeReason } from '@ui-sdk/vue/collapsible'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/page-toc'
import type { IconProps } from './Icon.vue'
import type { ComponentConfig } from '../types/tv'

type PageToc = ComponentConfig<typeof theme, AppConfig, 'pageToc'>

/**
 * A heading in a table of contents, such as the `toc.links` that `@nuxt/content` and Comark generate.
 */
export interface TocLink {
  id: string
  text: string
  depth: number
  children?: TocLink[]
}

export type PageTocLink = TocLink & {
  class?: any
  ui?: Partial<Pick<PageToc['slots'], 'item' | 'link' | 'linkText'>>
}

export interface PageTocProps<T extends PageTocLink = PageTocLink> extends Pick<CollapsibleOptions, 'defaultOpen' | 'open'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'nav'
   */
  as?: any
  /**
   * The icon displayed to collapse the content.
   * @defaultValue appConfig.ui.icons.chevronDown
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  /**
   * The title of the table of contents.
   * @defaultValue t('pageToc.title')
   */
  title?: string
  /**
   * @defaultValue 'primary'
   */
  color?: PageToc['variants']['color']
  /**
   * Display a line next to the active link.
   * @defaultValue false
   */
  highlight?: boolean
  /**
   * @defaultValue 'primary'
   */
  highlightColor?: PageToc['variants']['highlightColor']
  /**
   * The variant of the highlight indicator.
   * @defaultValue 'straight'
   */
  highlightVariant?: PageToc['variants']['highlightVariant']
  links?: T[]
  class?: any
  ui?: PageToc['slots']
}

export interface PageTocEmits {
  'update:open': [open: boolean]
  /** Runs when the list wants to open or close on small screens, before `update:open`. `details.reason` says why, and `details.cancel()` stops it. */
  'openChange': [open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>]
  'move': [id: string]
}

type SlotProps<T> = (props: { link: T }) => VNode[]

export interface PageTocSlots<T extends PageTocLink = PageTocLink> {
  leading?(props: { open: boolean, ui: PageToc['ui'] }): VNode[]
  default?(props: { open: boolean }): VNode[]
  trailing?(props: { open: boolean, ui: PageToc['ui'] }): VNode[]
  content?(props: { links: T[] }): VNode[]
  link?: SlotProps<T>
  top?(props: { links?: T[] }): VNode[]
  bottom?(props: { links?: T[] }): VNode[]
}
</script>

<script setup lang="ts" generic="T extends PageTocLink">
import { computed, onMounted, onUnmounted, useTemplateRef, watch, nextTick } from 'vue'
import { Collapsible, CollapsibleTrigger, CollapsiblePanel } from '@ui-sdk/vue/collapsible'
import { createReusableTemplate } from '@vueuse/core'
import { useRouter } from '#imports'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useScrollspy } from '../composables/useScrollspy'
import { useLocale } from '../composables/useLocale'
import { usePrefix } from '../composables/usePrefix'
import { Primitive } from '../utils/primitive'
import { tv } from '../utils/tv'
import { collapsible } from '@ui-sdk/core/collapsible'
import { usePartClasses } from '../utils/parts'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<PageTocProps<T>>(), {
  as: 'nav'
})
const emits = defineEmits<PageTocEmits>()
const slots = defineSlots<PageTocSlots<T>>()

const props = useComponentProps<PageTocProps<T>>('pageToc', _props, theme)

// Only what was set, so an `open` left out keeps the panel uncontrolled
const collapsibleProps = useForwardProps(props, ['open', 'defaultOpen'])

const { t } = useLocale()
const router = useRouter()
const appConfig = useThemeConfig() as PageToc['AppConfig']
const overrides = useComponentOverrides((ui: PageToc['AppConfig']['ui']) => ui.pageToc)
const { activeHeadings, updateHeadings } = useScrollspy()
const prefix = usePrefix()

const contentRef = useTemplateRef<HTMLElement>('contentRef')

const [DefineListTemplate, ReuseListTemplate] = createReusableTemplate<{ links: T[], level: number }>({
  props: {
    links: Array,
    level: Number
  }
})
const [DefineTriggerTemplate, ReuseTriggerTemplate] = createReusableTemplate<{ open: boolean }>()
const [DefineContentTemplate, ReuseContentTemplate] = createReusableTemplate()

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  highlight: props.highlight,
  highlightVariant: props.highlightVariant,
  highlightColor: props.highlightColor || props.color
}))

// The parts take the classes of their theme slot from here
usePartClasses([[collapsible, { root: 'collapsible' }]], () => ui.value, () => props.ui)

function scrollToHeading(id: string) {
  const hash = `#${encodeURIComponent(id)}`
  if (router?.options?.history) {
    router.push(hash)
    // Without a `scrollBehavior` the router doesn't scroll, and the click is prevented
    if (!router.options.scrollBehavior) {
      document.getElementById(id)?.scrollIntoView()
    }
  } else {
    // Inertia and the routerless stub have no history to push the hash to
    document.getElementById(id)?.scrollIntoView()
    history.replaceState(history.state, '', hash)
  }
  emits('move', id)
}

function flattenLinks(links: T[]): T[] {
  return links.flatMap(link => [link, ...(link.children ? flattenLinks(link.children as T[]) : [])])
}

function flattenLinksWithLevel(links: T[], level = 0): { link: T, level: number }[] {
  return links.flatMap(link => [
    { link, level },
    ...(link.children ? flattenLinksWithLevel(link.children as T[], level + 1) : [])
  ])
}

const linkHeight = 1.75 // rem — text-sm line-height (1.25rem) + py-1 (0.5rem)

const activeIndex = computed(() => {
  if (!activeHeadings.value?.length) {
    return -1
  }

  return flattenLinks(props.links || []).findIndex(link => activeHeadings.value.includes(link.id))
})

// The natural height of the list, so the theme can floor how far the list may
// shrink without inflating a short one: `min(var(--list-height), <floor>)`.
const listStyle = computed(() => ({
  '--list-height': `${flattenLinks(props.links || []).length * linkHeight}rem`
}))

const indicatorStyle = computed(() => {
  if (!activeHeadings.value?.length) {
    return
  }

  return {
    '--indicator-size': `${linkHeight * activeHeadings.value.length}rem`,
    '--indicator-position': activeIndex.value >= 0 ? `${activeIndex.value * linkHeight}rem` : '0rem'
  }
})

// Keep the active link centered within the (desktop) list when it changes.
// Scroll the container directly rather than `scrollIntoView` so only the list
// moves, never the page.
watch(activeIndex, (index) => {
  const container = contentRef.value
  if (index < 0 || !container) {
    return
  }

  nextTick(() => {
    const link = container.querySelectorAll<HTMLElement>('a[data-slot="page-toc-link"]')[index]
    if (!link) {
      return
    }

    const containerRect = container.getBoundingClientRect()
    const linkRect = link.getBoundingClientRect()
    const linkOffset = (linkRect.top - containerRect.top) + container.scrollTop

    container.scrollTo({
      top: linkOffset - container.clientHeight / 2 + linkRect.height / 2,
      behavior: 'smooth'
    })
  })
})

// Generate SVG path for the circuit line structure
const circuitMaskStyle = computed(() => {
  if (!props.highlight || props.highlightVariant !== 'circuit' || !props.links?.length) {
    return
  }

  const flatLinks = flattenLinksWithLevel(props.links)
  const svgUnit = 16 // SVG viewBox units per rem
  const svgLinkHeight = linkHeight * svgUnit
  const svgHeight = flatLinks.length * svgLinkHeight
  const x0 = 0.5
  const x1 = 10.5

  let path = ''
  let currentX = x0
  let y = 0

  flatLinks.forEach((item, index) => {
    const targetX = item.level > 0 ? x1 : x0
    const nextY = y + svgLinkHeight

    if (index === 0) {
      path += `M${targetX} ${y}`
      currentX = targetX
    }

    if (targetX !== currentX) {
      path += ` L${targetX} ${y + 6}`
      currentX = targetX
    }

    path += ` L${currentX} ${nextY - (index < flatLinks.length - 1 && flatLinks[index + 1]?.level !== item.level ? 6 : 0)}`
    y = nextY
  })

  const svgPath = encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 ${svgHeight}'><path d='${path}' stroke='black' stroke-width='1' fill='none'/></svg>`)

  return {
    width: '0.75rem',
    height: `${flatLinks.length * linkHeight}rem`,
    maskImage: `url("data:image/svg+xml,${svgPath}")`
  }
})

let headings: Element[] = []
let ids = ''

function refreshHeadings() {
  const next = flattenLinks(props.links || []).map(link => document.getElementById(link.id)).filter(heading => !!heading)
  // The ids too: a heading whose id changes can stay the same element
  const nextIds = next.map(heading => heading.id).join(' ')
  if (nextIds === ids && next.length === headings.length && next.every((heading, index) => heading === headings[index])) {
    return
  }

  headings = next
  ids = nextIds
  updateHeadings(next)
}

// Headings land after the TOC with lazy content or a page transition, and leave with their page
let observer: MutationObserver | undefined
onMounted(() => {
  refreshHeadings()
  observer = new MutationObserver(refreshHeadings)
  observer.observe(document.body, { childList: true, subtree: true })
})
// Deep, so a link pushed in place is observed too
watch(() => props.links, refreshHeadings, { deep: true, flush: 'post' })

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <!-- eslint-disable-next-line vue/no-template-shadow -->
  <DefineListTemplate v-slot="{ links, level }">
    <ul :data-slot="level > 0 ? 'page-toc-child-list' : 'page-toc-list'" :class="level > 0 ? ui.childList({ class: props.ui?.childList }) : ui.list({ class: props.ui?.list })">
      <li v-for="(link, index) in links" :key="index" data-slot="page-toc-item" :data-has-children="link.children?.length ? '' : undefined" :class="ui.item({ class: [props.ui?.item, link.ui?.item] })">
        <a :href="`#${link.id}`" data-slot="page-toc-link" :class="ui.link({ class: [props.ui?.link, link.ui?.link, link.class], active: activeHeadings.includes(link.id) })" @click.prevent="scrollToHeading(link.id)">
          <slot name="link" :link="link">
            <span data-slot="page-toc-link-text" :class="ui.linkText({ class: [props.ui?.linkText, link.ui?.linkText] })">
              {{ link.text }}
            </span>
          </slot>
        </a>

        <ReuseListTemplate v-if="link.children?.length" :links="(link.children as T[])" :level="level + 1" />
      </li>
    </ul>
  </DefineListTemplate>

  <DefineTriggerTemplate v-slot="{ open }">
    <slot name="leading" :open="open" :ui="ui" />

    <span data-slot="page-toc-title" :class="ui.title({ class: props.ui?.title })">
      <slot :open="open">{{ props.title || t('pageToc.title') }}</slot>
    </span>

    <span data-slot="page-toc-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
      <slot name="trailing" :open="open" :ui="ui">
        <UIcon :name="props.trailingIcon || appConfig.ui.icons.chevronDown" data-slot="page-toc-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon })" />
      </slot>
    </span>
  </DefineTriggerTemplate>

  <DefineContentTemplate>
    <div v-if="props.highlight" data-slot="page-toc-indicator" :class="ui.indicator({ class: props.ui?.indicator })" :style="{ ...indicatorStyle, ...(circuitMaskStyle || {}) }">
      <div data-slot="page-toc-indicator-line" :class="ui.indicatorLine({ class: props.ui?.indicatorLine })" />
      <div v-if="indicatorStyle" data-slot="page-toc-indicator-active" :class="ui.indicatorActive({ class: props.ui?.indicatorActive })" />
    </div>

    <slot name="content" :links="props.links!">
      <ReuseListTemplate :links="props.links!" :level="0" />
    </slot>
  </DefineContentTemplate>

  <Primitive :as="props.as" data-slot="page-toc" v-bind="$attrs" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <Collapsible
      v-slot="{ state }"
      v-bind="collapsibleProps"
      @update:open="emits('update:open', $event)"
      @open-change="(open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>) => emits('openChange', open, details)"
    >
      <div v-if="!!slots.top" data-slot="page-toc-top" :class="ui.top({ class: props.ui?.top })">
        <slot name="top" :links="props.links" />
      </div>

      <template v-if="props.links?.length">
        <CollapsibleTrigger :class="prefix('lg:hidden')">
          <ReuseTriggerTemplate :open="state.open" />
        </CollapsibleTrigger>

        <CollapsiblePanel :class="prefix('lg:hidden')">
          <ReuseContentTemplate />
        </CollapsiblePanel>

        <p data-slot="page-toc-trigger" :class="ui.trigger({ class: [props.ui?.trigger, prefix('hidden lg:flex')] })">
          <ReuseTriggerTemplate :open="state.open" />
        </p>

        <div ref="contentRef" data-slot="page-toc-panel" :class="ui.panel({ class: [props.ui?.panel, prefix('hidden lg:flex')] })" :style="listStyle">
          <ReuseContentTemplate />
        </div>
      </template>

      <div v-if="!!slots.bottom" data-slot="page-toc-bottom" :class="ui.bottom({ class: props.ui?.bottom, body: !!slots.top || !!props.links?.length })">
        <slot name="bottom" :links="props.links" />
      </div>
    </Collapsible>
  </Primitive>
</template>
