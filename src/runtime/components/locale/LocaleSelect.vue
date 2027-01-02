<script lang="ts">
import type { SelectMenuProps } from '../SelectMenu.vue'

export interface LocaleSelectItem {
  code: string
  /** The label of the locale, falls back to its `code`. */
  name?: string
  /** The language tag used for the flag, falls back to its `code`. */
  language?: string
  [key: string]: any
}

export interface LocaleSelectProps extends Omit<SelectMenuProps<LocaleSelectItem[], 'code', false>, 'items' | 'modelValue'> {
  /** The locales to choose from, either from `@nuxt/ui/locale` or from your i18n configuration. */
  locales?: LocaleSelectItem[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import USelectMenu from '../SelectMenu.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<LocaleSelectProps>(), {
  searchInput: false,
  valueKey: 'code',
  labelKey: 'name'
})

const selectMenuProps = useForwardProps(reactiveOmit(props, 'locales'))

const modelValue = defineModel<string>({ required: true })

const items = computed(() => props.locales?.map(locale => locale.name ? locale : { ...locale, name: locale.code }))
const language = computed(() => props.locales?.find(locale => locale.code === modelValue.value)?.language || modelValue.value)

function getEmojiFlag(locale: string): string {
  const languageToCountry: Record<string, string> = {
    ar: 'sa', // Arabic -> Saudi Arabia
    be: 'by', // Belarusian -> Belarus
    bn: 'bd', // Bengali -> Bangladesh
    ca: 'es', // Catalan -> Spain
    ckb: 'iq', // Central Kurdish -> Iraq
    cs: 'cz', // Czech -> Czech Republic (note: modern country code is actually 'cz')
    da: 'dk', // Danish -> Denmark
    el: 'gr', // Greek -> Greece
    en: 'us', // English -> United States (default)
    et: 'ee', // Estonian -> Estonia
    eu: 'es', // Basque -> Spain
    gl: 'es', // Galician -> Spain
    he: 'il', // Hebrew -> Israel
    hi: 'in', // Hindi -> India
    hy: 'am', // Armenian -> Armenia
    is: 'is', // Icelandic -> Iceland
    ja: 'jp', // Japanese -> Japan
    ka: 'ge', // Georgian -> Georgia
    kk: 'kz', // Kazakh -> Kazakhstan
    km: 'kh', // Khmer -> Cambodia
    ko: 'kr', // Korean -> South Korea
    ky: 'kg', // Kyrgyz -> Kyrgyzstan
    lb: 'lu', // Luxembourgish -> Luxembourg
    lo: 'la', // Lao -> Laos
    ms: 'my', // Malay -> Malaysia
    nb: 'no', // Norwegian Bokmål -> Norway
    sl: 'si', // Slovenian -> Slovenia
    sq: 'al', // Albanian -> Albania
    sr: 'rs', // Serbian -> Serbia
    sv: 'se', // Swedish -> Sweden
    tg: 'tj', // Tajik -> Tajikistan
    uk: 'ua', // Ukrainian -> Ukraine
    ur: 'pk', // Urdu -> Pakistan
    vi: 'vn' // Vietnamese -> Vietnam
  }

  // If locale has a country code (e.g., en-GB or sr-Latn-BA), extract and use it
  let region: string | undefined
  try {
    region = new Intl.Locale(locale).region
  } catch {
    // Not a valid language tag, fall back to the language mapping
  }
  if (region?.length === 2) {
    return region
      .split('')
      .map(char => String.fromCodePoint(0x1F1A5 + char.charCodeAt(0)))
      .join('')
  }

  // Otherwise, use the language-to-country mapping
  const baseLanguage = locale.split('-')[0]?.toLowerCase() || locale
  const countryCode = languageToCountry[baseLanguage] || locale.slice(0, 2)

  return countryCode.toUpperCase()
    .split('')
    .map(char => String.fromCodePoint(0x1F1A5 + char.charCodeAt(0)))
    .join('')
}
</script>

<template>
  <USelectMenu
    v-model="modelValue"
    v-bind="{ ...selectMenuProps, ...$attrs }"
    :items="items"
  >
    <template #leading>
      <span v-if="modelValue" class="size-5 text-center">
        {{ getEmojiFlag(language) }}
      </span>
    </template>

    <template #item-leading="{ item }">
      <span class="size-5 text-center">
        {{ getEmojiFlag(item.language || item.code) }}
      </span>
    </template>
  </USelectMenu>
</template>
