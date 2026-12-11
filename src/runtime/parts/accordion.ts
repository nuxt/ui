import { accordion } from '@ui-sdk/core/accordion'
import { Accordion as Root, AccordionItem as Item, AccordionHeader as Header, AccordionTrigger as Trigger, AccordionPanel as Panel } from '@ui-sdk/vue/accordion'
import theme from '../theme/accordion'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'accordion', {
  root: typeof Root
  item: typeof Item
  header: typeof Header
  trigger: typeof Trigger
  panel: typeof Panel
}, {
  label: 'span'
  body: 'div'
  leadingIcon: typeof UIcon
  trailingIcon: typeof UIcon
}, 'root' | 'item' | 'header' | 'panel'>

const parts: Parts = styledParts('accordion', theme, {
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
  as: { primitive: accordion, parts: ['root', 'item', 'header', 'panel'] },
  primitives: [accordion]
})

/**
 * The parts of Accordion with the classes of its theme, to arrange its DOM yourself.
 * `Accordion` takes `ui` and `class`. Each part is UI SDK's, with the same props, slots and events.
 * `Accordion`, `AccordionItem`, `AccordionHeader` and `AccordionPanel` take `as`.
 */
export const Accordion: Parts['root'] = parts.root
export const AccordionItem: Parts['item'] = parts.item
export const AccordionHeader: Parts['header'] = parts.header
export const AccordionTrigger: Parts['trigger'] = parts.trigger
export const AccordionPanel: Parts['panel'] = parts.panel
export const AccordionLabel: Parts['label'] = parts.label
export const AccordionBody: Parts['body'] = parts.body
export const AccordionLeadingIcon: Parts['leadingIcon'] = parts.leadingIcon
export const AccordionTrailingIcon: Parts['trailingIcon'] = parts.trailingIcon

/** Gives the parts below the calling component the classes of the Accordion theme, for a component of your own around them. */
export const useAccordionParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Item: typeof Item
  Header: typeof Header
  Trigger: typeof Trigger
  Panel: typeof Panel
} = { Root, Item, Header, Trigger, Panel }
