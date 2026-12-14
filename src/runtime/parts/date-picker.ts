import { datePicker } from '@ui-sdk/core/date-picker'
import { DatePicker as Root, DatePickerInput as Input, DatePickerTrigger as Trigger, DatePickerClear as Clear, DatePickerContent as Content, DatePickerPreset as Preset, DatePickerHint as Hint } from '@ui-sdk/vue/date-picker'
import theme from '../theme/date-picker'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// The trigger and the clear button: a neutral ghost button of the picker's size with its icon, named for screen readers unless it has a label
function iconButtonDefaults(button: 'trigger' | 'clear'): ButtonDefaults {
  return (slots, attrs, variants) => {
    const { t } = useLocale()
    const appConfig = useThemeConfig()

    return () => ({
      color: 'neutral',
      variant: 'ghost',
      size: variants().size,
      ...(slots.default || attrs.label
        ? {}
        : button === 'trigger'
          ? { 'icon': appConfig.ui.icons.calendar, 'aria-label': t(variants().mode === 'range' ? 'datePicker.triggerRange' : 'datePicker.trigger') }
          : { 'icon': appConfig.ui.icons.close, 'aria-label': t('datePicker.clear') })
    })
  }
}

// A preset: a neutral ghost button of the picker's size, soft while its value is the one selected
const presetDefaults: ButtonDefaults = (_slots, _attrs, variants) => state => ({ color: 'neutral', variant: state.selected ? 'soft' : 'ghost', size: variants().size })

type Parts = StyledParts<typeof theme, 'datePicker', {
  root: typeof Root
  input: typeof Input
  trigger: typeof Trigger
  clear: typeof Clear
  content: typeof Content
  preset: typeof Preset
  hint: [typeof Hint, 'hint']
}, {
  leading: 'span'
  trailing: 'span'
  presets: 'div'
}, never, {
  trigger: typeof UButton
  clear: typeof UButton
  preset: typeof UButton
}>

const parts: Parts = styledParts('datePicker', theme, {
  root: Root,
  input: Input,
  trigger: Trigger,
  clear: Clear,
  content: Content,
  preset: Preset,
  hint: [Hint, 'hint']
}, {
  leading: 'span',
  trailing: 'span',
  presets: 'div'
}, {
  variants: fieldVariants,
  buttons: {
    trigger: [UButton, iconButtonDefaults('trigger')],
    clear: [UButton, iconButtonDefaults('clear')],
    preset: [UButton, presetDefaults]
  },
  primitives: [datePicker]
})

/**
 * The parts of DatePicker with the classes of its theme, to arrange its DOM yourself.
 * `DatePicker` is UI SDK's root, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `loading`, `mode`), `ui` and `class`. Like `UDatePicker`, it takes
 * its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * `DatePickerTrigger`, `DatePickerClear` and `DatePickerPreset` are a Button and take its props.
 * In `DatePickerContent`, render a `UCalendar`, or the parts of `@nuxt/ui/calendar`, which read the picker's calendar.
 */
export const DatePicker: Parts['root'] = parts.root
export const DatePickerInput: Parts['input'] = parts.input
export const DatePickerTrigger: Parts['trigger'] = parts.trigger
export const DatePickerClear: Parts['clear'] = parts.clear
export const DatePickerContent: Parts['content'] = parts.content
export const DatePickerPreset: Parts['preset'] = parts.preset
export const DatePickerHint: Parts['hint'] = parts.hint
export const DatePickerLeading: Parts['leading'] = parts.leading
export const DatePickerTrailing: Parts['trailing'] = parts.trailing
export const DatePickerPresets: Parts['presets'] = parts.presets

/** Gives the parts below the calling component the classes of the DatePicker theme, for a component of your own around them. */
export const useDatePickerParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Input: typeof Input
  Trigger: typeof Trigger
  Clear: typeof Clear
  Content: typeof Content
  Preset: typeof Preset
  Hint: typeof Hint
} = { Root, Input, Trigger, Clear, Content, Preset, Hint }
