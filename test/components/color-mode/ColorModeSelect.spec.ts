import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ColorModeSelect from '../../../src/runtime/components/color-mode/ColorModeSelect.vue'

describe('ColorModeSelect', () => {
  it('names the select after the color mode', async () => {
    const wrapper = await mountSuspended(ColorModeSelect)

    expect(wrapper.find('[aria-haspopup="listbox"]').attributes('aria-label')).toBe('Color mode')
  })

  it('takes the name it is given', async () => {
    const wrapper = await mountSuspended(ColorModeSelect, { attrs: { 'aria-label': 'Theme' } })

    expect(wrapper.find('[aria-haspopup="listbox"]').attributes('aria-label')).toBe('Theme')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ColorModeSelect)

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
