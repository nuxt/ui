import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { h, nextTick } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { useColorMode } from '#imports'
import ColorModeSwitch from '../../../src/runtime/components/color-mode/ColorModeSwitch.vue'
import Field from '../../../src/runtime/components/Field.vue'

describe('ColorModeSwitch', () => {
  it('keeps its name when dark mode turns on, its checked state changes', async () => {
    const colorMode = useColorMode()
    const preference = colorMode.preference
    colorMode.preference = 'light'
    await nextTick()

    const wrapper = await mountSuspended(ColorModeSwitch)
    const control = () => wrapper.find('[role="switch"]')

    expect(control().attributes('aria-label')).toBe('Dark')
    expect(control().attributes('aria-checked')).toBe('false')

    colorMode.preference = 'dark'
    await nextTick()

    expect(control().attributes('aria-label')).toBe('Dark')
    expect(control().attributes('aria-checked')).toBe('true')

    colorMode.preference = preference
  })

  it('takes the name it is given', async () => {
    const wrapper = await mountSuspended(ColorModeSwitch, { attrs: { 'aria-label': 'Dark theme' } })

    expect(wrapper.find('[role="switch"]').attributes('aria-label')).toBe('Dark theme')
  })

  it('leaves the name to the label of a Field around it', async () => {
    const wrapper = await mountSuspended({ render: () => h(Field, { label: 'Dark mode' }, () => h(ColorModeSwitch)) })
    const control = wrapper.find('[role="switch"]')

    expect(control.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find(`[id="${control.attributes('aria-labelledby')}"]`).text()).toBe('Dark mode')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ColorModeSwitch)

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
