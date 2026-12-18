import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents, migrateExposed } from '../components'

const SECTION = 'otpinput-and-passwordinput'

/** PinInput is OtpInput: `length` is `max-length`, `type="number"` and `otp` go, `type="text"` is `pattern="alphanumeric"`, `@complete` is `@value-commit`. The value is a string, reported. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    PinInput: {
      props: {
        length: { to: 'maxLength' },
        // `text` took letters, `pattern` defaults to digits now
        type: { replace: { number: '', text: 'pattern="alphanumeric"' }, otherwise: 'removed: `pattern` defaults to digits, pass `pattern="alphanumeric"` for letters' },
        otp: { remove: true },
        as: { remove: true },
        modelValue: { report: 'the value is a string now, not an array' }
      },
      events: { complete: { to: 'valueCommit', report: 'it is `@value-commit` now, and gets the code as a string, not an array' } },
      slots: { base: 'slot' }
    }
  })
  migrateExposed(ctx, SECTION, { inputsRef: { report: 'OtpInput has one native input: it exposes `inputRef`' } })
}

export default {
  section: SECTION,
  run
} satisfies Migration
