import { numberInput } from '@ui-sdk/core/number-input'
import { NumberInput as Root, NumberInputGroup as Group, NumberInputControl as Control, NumberInputIncrement as Increment, NumberInputDecrement as Decrement, NumberInputScrubArea as ScrubArea, NumberInputScrubAreaCursor as ScrubAreaCursor } from '@ui-sdk/vue/number-input'
import theme from '../theme/number-input'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// A step: a neutral ghost button of the input's size with its icon, named for screen readers unless it has content
function stepDefaults(step: 'increment' | 'decrement'): ButtonDefaults {
  return (slots, attrs, variants) => {
    const { t } = useLocale()
    const appConfig = useThemeConfig()

    return () => {
      const vertical = variants().orientation === 'vertical'
      const icon = step === 'increment'
        ? (vertical ? appConfig.ui.icons.chevronUp : appConfig.ui.icons.plus)
        : (vertical ? appConfig.ui.icons.chevronDown : appConfig.ui.icons.minus)

      return { color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': icon, 'aria-label': t(`numberInput.${step}`) }) }
    }
  }
}

type Parts = StyledParts<typeof theme, 'numberInput', {
  root: typeof Root
  group: typeof Group
  control: typeof Control
  increment: typeof Increment
  decrement: typeof Decrement
  scrubArea: typeof ScrubArea
  scrubAreaCursor: typeof ScrubAreaCursor
}, {
  leading: 'span'
  trailing: 'span'
}, never, {
  increment: typeof UButton
  decrement: typeof UButton
}>

const parts: Parts = styledParts('numberInput', theme, {
  root: Root,
  group: Group,
  control: Control,
  increment: Increment,
  decrement: Decrement,
  scrubArea: ScrubArea,
  scrubAreaCursor: ScrubAreaCursor
}, {
  leading: 'span',
  trailing: 'span'
}, {
  variants: fieldVariants,
  buttons: {
    increment: [UButton, stepDefaults('increment')],
    decrement: [UButton, stepDefaults('decrement')]
  },
  primitives: [numberInput]
})

/**
 * The parts of NumberInput with the classes of its theme, to arrange its DOM yourself.
 * `NumberInput` is UI SDK's root and takes the variants (`color`, `variant`, `size`, `highlight`,
 * `orientation`, `increment`, `decrement`, `leading`, `trailing`), `ui` and `class`. Like `UNumberInput`,
 * it takes its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * Each part is UI SDK's, with the same props, slots and events. `NumberInputIncrement` and
 * `NumberInputDecrement` are a Button and take its props. With a `#render` slot they are bound to what you render.
 * `NumberInputScrubArea` shows a resize pointer, and `NumberInputScrubAreaCursor` sizes the icon in it.
 */
export const NumberInput: Parts['root'] = parts.root
export const NumberInputGroup: Parts['group'] = parts.group
export const NumberInputControl: Parts['control'] = parts.control
export const NumberInputIncrement: Parts['increment'] = parts.increment
export const NumberInputDecrement: Parts['decrement'] = parts.decrement
export const NumberInputScrubArea: Parts['scrubArea'] = parts.scrubArea
export const NumberInputScrubAreaCursor: Parts['scrubAreaCursor'] = parts.scrubAreaCursor
export const NumberInputLeading: Parts['leading'] = parts.leading
export const NumberInputTrailing: Parts['trailing'] = parts.trailing

/** Gives the parts below the calling component the classes of the NumberInput theme, for a component of your own around them. */
export const useNumberInputParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Group: typeof Group
  Control: typeof Control
  Increment: typeof Increment
  Decrement: typeof Decrement
  ScrubArea: typeof ScrubArea
  ScrubAreaCursor: typeof ScrubAreaCursor
} = { Root, Group, Control, Increment, Decrement, ScrubArea, ScrubAreaCursor }
