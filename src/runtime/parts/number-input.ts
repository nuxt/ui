import { NumberInput as Root, NumberInputGroup as Group, NumberInputControl as Control, NumberInputIncrement as Increment, NumberInputDecrement as Decrement, NumberInputScrubArea as ScrubArea, NumberInputScrubAreaCursor as ScrubAreaCursor } from '@ui-sdk/vue/number-input'
import theme from '../theme/number-input'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults } from '../utils/parts'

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

/**
 * The parts of NumberInput with the classes of its theme, to arrange its DOM yourself.
 * `NumberInput` is UI SDK's root and takes the variants (`color`, `variant`, `size`, `highlight`,
 * `orientation`, `increment`, `decrement`, `leading`, `trailing`), `ui` and `class`. Like `UNumberInput`,
 * it takes its size, its error color and its highlight from the Field and the FieldGroup around it.
 * Each part is UI SDK's, with the same props, slots and events. `NumberInputIncrement` and
 * `NumberInputDecrement` are a Button and take its props. With a `#render` slot they are bound to what you render.
 * `NumberInputScrubArea` and `NumberInputScrubAreaCursor` have no class of ours.
 */
export const {
  root: NumberInput,
  group: NumberInputGroup,
  control: NumberInputControl,
  increment: NumberInputIncrement,
  decrement: NumberInputDecrement,
  scrubArea: NumberInputScrubArea,
  scrubAreaCursor: NumberInputScrubAreaCursor,
  leading: NumberInputLeading,
  trailing: NumberInputTrailing
} = styledParts('numberInput', theme, {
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
  }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Group, Control, Increment, Decrement, ScrubArea, ScrubAreaCursor }
