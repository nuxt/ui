import { accordion } from '@ui-sdk/core/accordion'
import { Accordion as Root, AccordionItem as Item, AccordionHeader as Header, AccordionTrigger as Trigger, AccordionPanel as Panel } from '@ui-sdk/vue/accordion'
import theme from '../theme/accordion'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'

/**
 * The parts of Accordion with the classes of its theme, to arrange its DOM yourself.
 * `AccordionRoot` takes `ui` and `class`. Each part is UI SDK's, with the same props, slots and events.
 * `AccordionRoot`, `AccordionItem`, `AccordionHeader` and `AccordionPanel` take `as`.
 */
export const {
  root: AccordionRoot,
  item: AccordionItem,
  header: AccordionHeader,
  trigger: AccordionTrigger,
  panel: AccordionPanel,
  label: AccordionLabel,
  body: AccordionBody,
  leadingIcon: AccordionLeadingIcon,
  trailingIcon: AccordionTrailingIcon
} = styledParts('accordion', theme, {
  root: Root,
  item: Item,
  header: Header,
  trigger: Trigger,
  panel: Panel
}, {
  label: 'span',
  body: 'div',
  leadingIcon: UIcon,
  trailingIcon: UIcon
}, {
  as: { primitive: accordion, parts: ['root', 'item', 'header', 'panel'] }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Item, Header, Trigger, Panel }
