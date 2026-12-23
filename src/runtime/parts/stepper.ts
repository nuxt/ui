import { stepper } from '@ui-sdk/core/stepper'
import { Stepper as Root, StepperList as List, StepperItem as Item, StepperTrigger as Trigger, StepperIndicator as Indicator, StepperSeparator as Separator, StepperTitle as Title, StepperDescription as Description, StepperPanel as Panel, StepperPrevious as Previous, StepperNext as Next } from '@ui-sdk/vue/stepper'
import theme from '../theme/stepper'
import UButton from '../components/Button.vue'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// Back and Next: neutral outline buttons, labelled by their content or `label`
const stepDefaults: ButtonDefaults = () => () => ({ color: 'neutral', variant: 'outline' })

type Parts = StyledParts<typeof theme, 'stepper', {
  root: typeof Root
  list: typeof List
  item: typeof Item
  trigger: typeof Trigger
  indicator: typeof Indicator
  separator: typeof Separator
  title: typeof Title
  description: typeof Description
  panel: typeof Panel
  previous: typeof Previous
  next: typeof Next
}, {
  container: 'div'
  wrapper: 'div'
  icon: typeof UIcon
}, 'root' | 'panel', {
  previous: typeof UButton
  next: typeof UButton
}>

const parts: Parts = styledParts('stepper', theme, {
  root: Root,
  list: List,
  item: Item,
  trigger: Trigger,
  indicator: Indicator,
  separator: Separator,
  title: Title,
  description: Description,
  panel: Panel,
  previous: Previous,
  next: Next
}, {
  container: 'div',
  wrapper: 'div',
  icon: UIcon
}, {
  as: { primitive: stepper, parts: ['root', 'panel'] },
  buttons: {
    previous: [UButton, stepDefaults],
    next: [UButton, stepDefaults]
  },
  primitives: [stepper]
})

/**
 * The parts of Stepper with the classes of its theme, to arrange its DOM yourself.
 * `Stepper` takes the variants (`color`, `size`, `orientation`), `ui` and `class`. Name it with `aria-label`.
 * Each part is UI SDK's, with the same props, slots and events. `Stepper` and `StepperPanel` take `as`.
 * `StepperPrevious` and `StepperNext` are a Button and take its props, like `label`. With a `#render` slot they are bound to what you render.
 * `StepperContainer` holds the trigger and the separator, `StepperWrapper` the title and description.
 */
export const Stepper: Parts['root'] = parts.root
export const StepperList: Parts['list'] = parts.list
export const StepperItem: Parts['item'] = parts.item
export const StepperTrigger: Parts['trigger'] = parts.trigger
export const StepperIndicator: Parts['indicator'] = parts.indicator
export const StepperSeparator: Parts['separator'] = parts.separator
export const StepperTitle: Parts['title'] = parts.title
export const StepperDescription: Parts['description'] = parts.description
export const StepperPanel: Parts['panel'] = parts.panel
export const StepperPrevious: Parts['previous'] = parts.previous
export const StepperNext: Parts['next'] = parts.next
export const StepperContainer: Parts['container'] = parts.container
export const StepperWrapper: Parts['wrapper'] = parts.wrapper
export const StepperIcon: Parts['icon'] = parts.icon

/** Gives the parts below the calling component the classes of the Stepper theme, for a component of your own around them. */
export const useStepperParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  List: typeof List
  Item: typeof Item
  Trigger: typeof Trigger
  Indicator: typeof Indicator
  Separator: typeof Separator
  Title: typeof Title
  Description: typeof Description
  Panel: typeof Panel
  Previous: typeof Previous
  Next: typeof Next
} = { Root, List, Item, Trigger, Indicator, Separator, Title, Description, Panel, Previous, Next }
