import { otpInput } from '@ui-sdk/core/otp-input'
import { OTPInput as Root, OTPInputGroup as Group, OTPInputSlot as Slot, OTPInputSeparator as Separator } from '@ui-sdk/vue/otp-input'
import theme from '../theme/otp-input'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'otpInput', {
  root: typeof Root
  group: typeof Group
  slot: typeof Slot
  separator: typeof Separator
}, {}>

const parts: Parts = styledParts('otpInput', theme, {
  root: Root,
  group: Group,
  slot: Slot,
  separator: Separator
}, {}, {
  variants: fieldVariants,
  primitives: [otpInput]
})

/**
 * The parts of OtpInput with the classes of its theme, to arrange its DOM yourself.
 * `OTPInput` is UI SDK's root, with the one native input that holds the code, and takes the variants
 * (`color`, `variant`, `size`, `highlight`), `ui` and `class`. Like `UOtpInput`, it takes its size,
 * its error color and its highlight from the Field around it. `OTPInputGroup`, `OTPInputSlot` and
 * `OTPInputSeparator` are UI SDK's, with the same props and slots. A slot shows its character
 * unless it has content.
 */
export const OTPInput: Parts['root'] = parts.root
export const OTPInputGroup: Parts['group'] = parts.group
export const OTPInputSlot: Parts['slot'] = parts.slot
export const OTPInputSeparator: Parts['separator'] = parts.separator

/** Gives the parts below the calling component the classes of the OtpInput theme, for a component of your own around them. */
export const useOtpInputParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Group: typeof Group
  Slot: typeof Slot
  Separator: typeof Separator
} = { Root, Group, Slot, Separator }
