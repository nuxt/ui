import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'chat-components'

const COLLAPSIBLE: ComponentRule = {
  props: { unmountOnHide: { replace: { '': ':hidden-until-found="false"', ':true': ':hidden-until-found="false"', ':false': '' }, otherwise: 'removed: a closed panel stays in the page, `:hidden-until-found="false"` unmounts it' } },
  slots: { content: 'panel' }
}

const RULES: Record<string, ComponentRule> = {
  ChatTool: COLLAPSIBLE,
  ChatReasoning: COLLAPSIBLE,
  ChatPrompt: {
    props: {
      autoresize: { to: 'autoResize' },
      autoresizeDelay: { remove: true },
      submitOnEnter: { replace: { ':false': 'submit-shortcut="mod+enter"', ':true': '', '': '' }, otherwise: 'it is `submit-shortcut` now, `mod+enter` where it was false' }
    },
    slotReports: { queueTriggerIcon: 'the icon no longer has `data-state`, use `group-data-open/queue-trigger:` for the open queue' }
  },
  ChatMessages: { props: { spacingOffset: { remove: true, report: 'removed, render the prompt in the `#footer` slot' } } },
  ChatMessage: { props: { content: { report: 'removed, pass the AI SDK `parts`: `[{ type: \'text\', text }]`' } } },
  ChatPalette: { slotReports: { close: 'the unused `close` slot is removed' } }
}

/** ChatTool and ChatReasoning are Collapsibles, ChatPrompt props are renamed, the deprecated props go. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)
}

export default {
  section: SECTION,
  run
} satisfies Migration
