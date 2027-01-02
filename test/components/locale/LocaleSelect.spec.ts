import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import LocaleSelect from '../../../src/runtime/components/locale/LocaleSelect.vue'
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

  it.each([
    ['en-US', 'English (US)'],
    ['fr', 'fr']
  ])('renders the label of the %s i18n locale', async (code, label) => {
    // Same shape as the `LocaleObject` of `@nuxtjs/i18n`
    const i18nLocales: { [key: string]: unknown, code: 'en-US' | 'fr', name?: string, dir?: 'ltr' | 'rtl' | 'auto' }[] = [
      { code: 'en-US', name: 'English (US)', dir: 'auto' },
      { code: 'fr' }
    ]

    const wrapper = await mountSuspended(LocaleSelect, {
      props: {
        modelValue: code,
        locales: i18nLocales
      }
    })

    expect(wrapper.text()).toContain(label)
  })

  it('renders the flag of the `language` of an i18n locale', async () => {
    const wrapper = await mountSuspended(LocaleSelect, {
      props: {
        modelValue: 'uk',
        locales: [{ code: 'uk', language: 'en-GB', name: 'English (UK)' }],
        open: true,
        portal: false
      }
    })

    // In the trigger and in the item
    expect(wrapper.text().match(/🇬🇧/gu)).toHaveLength(2)
  })
})
