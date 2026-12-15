import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { h } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ColorModeSelect from '../../../src/runtime/components/color-mode/ColorModeSelect.vue'
import Field from '../../../src/runtime/components/Field.vue'

describe('ColorModeSelect', () => {
  it('names the select after the color mode', async () => {
    const wrapper = await mountSuspended(ColorModeSelect)

    expect(wrapper.find('[aria-haspopup="listbox"]').attributes('aria-label')).toBe('Color mode')
  })

  it('takes the name it is given', async () => {
    const wrapper = await mountSuspended(ColorModeSelect, { attrs: { 'aria-label': 'Theme' } })

    expect(wrapper.find('[aria-haspopup="listbox"]').attributes('aria-label')).toBe('Theme')
  })

  it('leaves the name to the label of a Field around it', async () => {
    const wrapper = await mountSuspended({ render: () => h(Field, { label: 'Appearance' }, () => h(ColorModeSelect)) })
    const trigger = wrapper.find('[aria-haspopup="listbox"]')

    expect(trigger.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find(`[id="${trigger.attributes('aria-labelledby')}"]`).text()).toBe('Appearance')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ColorModeSelect)

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
