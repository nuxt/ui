import { carousel } from '@ui-sdk/core/carousel'
import { Carousel as Root, CarouselViewport as Viewport, CarouselContent as Content, CarouselItem as Item, CarouselPrevious as Previous, CarouselNext as Next, CarouselIndicatorGroup as IndicatorGroup, CarouselIndicator as Indicator, CarouselPlayToggle as PlayToggle } from '@ui-sdk/vue/carousel'
import theme from '../theme/carousel'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// A step: a neutral outline button with its arrow, named for screen readers unless it has content.
// The arrow points the LTR way and the theme mirrors it in right-to-left text.
function stepDefaults(step: 'previous' | 'next'): ButtonDefaults {
  return (slots, attrs) => {
    const { t } = useLocale()
    const appConfig = useThemeConfig()

    return () => {
      const icon = step === 'previous' ? appConfig.ui.icons.arrowLeft : appConfig.ui.icons.arrowRight

      return { color: 'neutral', variant: 'outline', ...(slots.default || attrs.label ? {} : { 'icon': icon, 'aria-label': t(`carousel.${step === 'previous' ? 'prev' : 'next'}`) }) }
    }
  }
}

type Parts = StyledParts<typeof theme, 'carousel', {
  root: typeof Root
  viewport: typeof Viewport
  content: typeof Content
  item: typeof Item
  previous: typeof Previous
  next: typeof Next
  indicatorGroup: typeof IndicatorGroup
  indicator: typeof Indicator
  playToggle: typeof PlayToggle
}, {}, never, {
  previous: typeof UButton
  next: typeof UButton
}>

const parts: Parts = styledParts('carousel', theme, {
  root: Root,
  viewport: Viewport,
  content: Content,
  item: Item,
  previous: Previous,
  next: Next,
  indicatorGroup: IndicatorGroup,
  indicator: Indicator,
  playToggle: PlayToggle
}, {}, {
  buttons: {
    previous: [UButton, stepDefaults('previous')],
    next: [UButton, stepDefaults('next')]
  },
  primitives: [carousel]
})

/**
 * The parts of Carousel with the classes of its theme, to arrange its DOM yourself.
 * `Carousel` is UI SDK's region and takes the variants (`orientation`, `autoHeight`), `ui` and `class`. Name it with `aria-label`.
 * Each part is UI SDK's, with the same props, slots and events.
 * `CarouselPrevious` and `CarouselNext` are a Button and take its props. With a `#render` slot they are bound to what you render.
 * `CarouselPlayToggle` has no class of the theme: give it content from `playing` in its slot state.
 */
export const Carousel: Parts['root'] = parts.root
export const CarouselViewport: Parts['viewport'] = parts.viewport
export const CarouselContent: Parts['content'] = parts.content
export const CarouselItem: Parts['item'] = parts.item
export const CarouselPrevious: Parts['previous'] = parts.previous
export const CarouselNext: Parts['next'] = parts.next
export const CarouselIndicatorGroup: Parts['indicatorGroup'] = parts.indicatorGroup
export const CarouselIndicator: Parts['indicator'] = parts.indicator
export const CarouselPlayToggle: Parts['playToggle'] = parts.playToggle

/** Gives the parts below the calling component the classes of the Carousel theme, for a component of your own around them. */
export const useCarouselParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Viewport: typeof Viewport
  Content: typeof Content
  Item: typeof Item
  Previous: typeof Previous
  Next: typeof Next
  IndicatorGroup: typeof IndicatorGroup
  Indicator: typeof Indicator
  PlayToggle: typeof PlayToggle
} = { Root, Viewport, Content, Item, Previous, Next, IndicatorGroup, Indicator, PlayToggle }

// UI SDK's controller for a Carousel: reads and sets its page and rotation from anywhere through its `controller` prop
export { createCarouselController } from '@ui-sdk/vue/carousel'
export type { CarouselController } from '@ui-sdk/vue/carousel'
