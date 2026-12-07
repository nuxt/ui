import { Pagination as Root, PaginationList as List, PaginationItem as Item, PaginationLink as Link, PaginationFirst as First, PaginationPrevious as Previous, PaginationNext as Next, PaginationLast as Last, PaginationEllipsis as Ellipsis } from '@ui-sdk/vue/pagination'
import theme from '../theme/pagination'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults } from '../utils/parts'

// A page: an outline button with its number, solid on the current page
const linkDefaults: ButtonDefaults = (slots) => {
  const { t } = useLocale()

  return state => ({
    color: 'neutral',
    variant: 'outline',
    activeColor: 'primary',
    activeVariant: 'solid',
    active: state.current,
    square: true,
    ...(slots.default ? {} : { 'label': String(state.page), 'aria-label': t('pagination.page', { page: state.page }), 'ui': { label: theme.slots.label } })
  })
}

// A step: an outline button with its icon, named for screen readers unless it has content
function stepDefaults(step: 'first' | 'previous' | 'next' | 'last'): ButtonDefaults {
  return (slots, attrs) => {
    const { dir, t } = useLocale()
    const appConfig = useThemeConfig()

    return () => {
      const rtl = dir.value === 'rtl'
      const icon = {
        first: rtl ? appConfig.ui.icons.chevronDoubleRight : appConfig.ui.icons.chevronDoubleLeft,
        previous: rtl ? appConfig.ui.icons.chevronRight : appConfig.ui.icons.chevronLeft,
        next: rtl ? appConfig.ui.icons.chevronLeft : appConfig.ui.icons.chevronRight,
        last: rtl ? appConfig.ui.icons.chevronDoubleLeft : appConfig.ui.icons.chevronDoubleRight
      }[step]

      return { color: 'neutral', variant: 'outline', ...(slots.default || attrs.label ? {} : { 'icon': icon, 'aria-label': t(`pagination.${step === 'previous' ? 'prev' : step}`) }) }
    }
  }
}

/**
 * The parts of Pagination with the classes of its theme, to arrange its DOM yourself.
 * `Pagination` is UI SDK's `nav` and takes `ui` and `class`. Name it with `aria-label`.
 * Each part is UI SDK's, with the same props, slots and events.
 * `PaginationLink`, `PaginationFirst`, `PaginationPrevious`, `PaginationNext` and `PaginationLast` are a Button and take its props.
 * With a `#render` slot they are bound to what you render.
 */
export const {
  root: Pagination,
  list: PaginationList,
  item: PaginationItem,
  link: PaginationLink,
  first: PaginationFirst,
  previous: PaginationPrevious,
  next: PaginationNext,
  last: PaginationLast,
  ellipsis: PaginationEllipsis
} = styledParts('pagination', theme, {
  root: Root,
  list: List,
  item: Item,
  link: Link,
  first: First,
  previous: Previous,
  next: Next,
  last: Last,
  ellipsis: Ellipsis
}, {}, {
  buttons: {
    link: [UButton, linkDefaults],
    first: [UButton, stepDefaults('first')],
    previous: [UButton, stepDefaults('previous')],
    next: [UButton, stepDefaults('next')],
    last: [UButton, stepDefaults('last')]
  }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, List, Item, Link, First, Previous, Next, Last, Ellipsis }

/** The range the parts render, as a pure function: page numbers, and `ellipsis-start` and `ellipsis-end` for the gaps. */
export { paginationRange } from '@ui-sdk/vue/pagination'
export type { PaginationRangeItem, PaginationRangeOptions } from '@ui-sdk/vue/pagination'
