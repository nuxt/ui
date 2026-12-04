import { describe, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import Tooltip from '../../src/runtime/components/Tooltip.vue'
import { TooltipRoot, TooltipTrigger, TooltipContent, TooltipText } from '../../src/runtime/parts/tooltip'
import { expectSameClasses } from '../utils/parts'

describe('Tooltip parts', () => {
  const Composed = defineComponent({
    setup: () => () => h(TooltipRoot, { open: true }, () => [
      h(TooltipTrigger, () => 'Save'),
      h(TooltipContent, () => [h('strong', 'Tip'), h(TooltipText, () => 'Saves the draft')])
    ])
  })

  it('gives each part the classes UTooltip gives it', async () => {
    const parts = await mountSuspended(Composed)
    const tooltip = await mountSuspended(Tooltip, { props: { open: true, text: 'Saves the draft' }, slots: { default: () => h('button', 'Save') } })
    await flushPromises()

    expectSameClasses(parts, tooltip, ['tooltip-content', 'tooltip-text'])
  })
})
