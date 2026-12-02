import { computed, getCurrentInstance, inject, provide, toRef, toValue } from 'vue'
import type { InjectionKey, MaybeRefOrGetter, Ref } from 'vue'
import { createSharedComposable } from '@vueuse/core'
import { useHead } from '#imports'
import type { Direction, Locale, Messages } from '../types/locale'
import { buildLocaleContext } from '../utils/locale'
import en from '../locale/en'

export const localeContextInjectionKey: InjectionKey<Ref<Locale<unknown> | undefined>> = Symbol.for('nuxt-ui.locale-context')

const _useLocale = (localeOverrides?: Ref<Locale<Messages> | undefined>) => {
  const locale = localeOverrides || toRef(inject<Locale<Messages>>(localeContextInjectionKey, en))

  return buildLocaleContext<Messages>(computed(() => locale.value || en))
}

export const useLocale = /* @__PURE__ */ import.meta.client ? createSharedComposable(_useLocale) : _useLocale

export interface ProvideLocaleOptions {
  /** Overrides the direction of the locale, like `rtl` with the English messages. */
  dir?: MaybeRefOrGetter<Direction | undefined>
}

/**
 * Sets the locale of every component below, and writes its `lang` and `dir` on `<html>`, where UI SDK reads them.
 * Call it once in `app.vue`. Without it, components speak English.
 */
export function provideLocale<T extends Messages>(locale?: MaybeRefOrGetter<Locale<T> | undefined>, options: ProvideLocaleOptions = {}) {
  // Without a locale, one provided higher up still applies, like the i18n plugin's
  const parent = inject(localeContextInjectionKey, undefined)
  const value = computed(() => {
    const current = (toValue(locale) ?? parent?.value ?? en) as Locale<Messages>
    const dir = toValue(options.dir)
    return dir ? { ...current, dir } : current
  })

  provide(localeContextInjectionKey, value)
  // App wide too, for what renders outside the component tree, like the overlays of `useOverlay`
  getCurrentInstance()?.appContext.app.provide(localeContextInjectionKey, value)

  useHead({
    htmlAttrs: {
      lang: () => value.value.code,
      dir: () => value.value.dir
    }
  })

  return value
}
