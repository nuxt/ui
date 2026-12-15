<script lang="ts">
import type { SelectProps, SelectItemObject } from '../Select.vue'
import type { Locale } from '../../types/locale'

export interface LocaleSelectProps extends Omit<SelectProps<SelectItemObject[]>, 'items' | 'modelValue' | 'defaultValue' | 'multiple' | 'itemToValue' | 'itemToLabel' | 'isItemEqualToValue'> {
  locales?: Locale<any>[]
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { useForwardAssignedProps } from '../../composables/useForwardProps'
import { reactiveOmit } from '@vueuse/core'
import { useLocale } from '../../composables/useLocale'
import { formFieldInjectionKey } from '../../composables/useFormField'
import USelect from '../Select.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps<LocaleSelectProps>()

const { t } = useLocale()
// Named after the language, unless a Field around names it with its label
const inField = !!inject(formFieldInjectionKey, undefined)

const selectProps = useForwardAssignedProps(reactiveOmit(props, 'locales'))

const modelValue = defineModel<string>({ required: true })

const items = computed(() => (props.locales ?? []).map(locale => ({ value: locale.code, label: locale.name })))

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
  <USelect
    :model-value="modelValue"
    v-bind="{ 'aria-label': inField ? undefined : t('localeSelect.label'), ...selectProps, ...$attrs }"
    :items="items"
    @update:model-value="value => value && (modelValue = value)"
  >
    <template #leading>
      <span v-if="modelValue" class="size-(--ui-control-icon-size) text-center" aria-hidden="true">
        {{ getEmojiFlag(modelValue) }}
      </span>
    </template>

    <template #item-leading="{ item }">
      <span class="size-(--ui-control-icon-size) text-center" aria-hidden="true">
        {{ getEmojiFlag(item.value) }}
      </span>
    </template>
  </USelect>
</template>
