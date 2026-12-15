import { describe, it, expect } from 'vitest'
import { h } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import LocaleSelect from '../../../src/runtime/components/locale/LocaleSelect.vue'
import Field from '../../../src/runtime/components/Field.vue'
import * as locales from '../../../src/runtime/locale'

describe('LocaleSelect', () => {
  it.each([
    ['en', '🇺🇸'],
    ['en-GB', '🇬🇧'],
    ['tg', '🇹🇯']
  ])('renders the flag of %s', async (code, flag) => {
    const wrapper = await mountSuspended(LocaleSelect, {
      props: {
        modelValue: code,
        locales: Object.values(locales)
      }
    })

    expect(wrapper.text()).toContain(flag)
  })
  it('names the select after the language', async () => {
    const wrapper = await mountSuspended(LocaleSelect, { props: { modelValue: 'en', locales: Object.values(locales) } })

    expect(wrapper.find('[aria-haspopup="listbox"]').attributes('aria-label')).toBe('Language')
  })

  it('leaves the name to the label of a Field around it', async () => {
    const wrapper = await mountSuspended({ render: () => h(Field, { label: 'Interface language' }, () => h(LocaleSelect, { modelValue: 'en', locales: Object.values(locales) })) })
    const trigger = wrapper.find('[aria-haspopup="listbox"]')

    expect(trigger.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find(`[id="${trigger.attributes('aria-labelledby')}"]`).text()).toBe('Interface language')
  })

  it('takes the name it is given', async () => {
    const wrapper = await mountSuspended(LocaleSelect, { props: { modelValue: 'en', locales: Object.values(locales) }, attrs: { 'aria-label': 'Site language' } })

    expect(wrapper.find('[aria-haspopup="listbox"]').attributes('aria-label')).toBe('Site language')
  })
})
