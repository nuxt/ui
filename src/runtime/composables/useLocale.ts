import { computed, effectScope, getCurrentInstance, inject, onScopeDispose, provide, shallowRef, toValue, unref } from 'vue'
import type { App, ComputedRef, InjectionKey, MaybeRef, MaybeRefOrGetter, Ref, ShallowRef } from 'vue'
import { useHead } from '#imports'
import type { Direction, Locale, Messages } from '../types/locale'
import { buildLocaleContext } from '../utils/locale'
import type { LocaleContext } from '../utils/locale'
import en from '../locale/en'

export const localeContextInjectionKey: InjectionKey<Ref<Locale<unknown> | undefined>> = Symbol.for('nuxt-ui.locale-context')

// One context per locale source, shared by every component that reads it: a nested `provideLocale` keeps its own.
// Built outside the component that reads it first, so it outlives it.
const contexts = new WeakMap<object, LocaleContext<Messages>>()
const noLocale = {}

export function useLocale(localeOverrides?: Ref<Locale<Messages> | undefined>): LocaleContext<Messages> {
  const source = localeOverrides ?? inject<MaybeRef<Locale<Messages> | undefined> | undefined>(localeContextInjectionKey, undefined)
  const key = source ?? noLocale
  let context = contexts.get(key)
  if (!context) {
    context = effectScope(true).run(() => buildLocaleContext<Messages>(computed(() => unref(source) || en)))!
    contexts.set(key, context)
  }

  return context
}

export interface ProvideLocaleOptions {
  /** Overrides the direction of the locale, like `rtl` with the English messages. */
  dir?: MaybeRefOrGetter<Direction | undefined>
}

interface AppLocale {
  /** What the app provided before, like the locale of the i18n plugin */
  base: Ref<Locale<unknown> | undefined> | undefined
  /** The value of the top-level `provideLocale` */
  top: ShallowRef<ComputedRef<Locale<Messages>> | undefined>
  value: ComputedRef<Locale<unknown> | undefined>
}

const appLocales = new WeakMap<App, AppLocale>()

// One app-wide value, provided once, that the top-level `provideLocale` writes into.
// Providing again on the app would warn in dev, on every HMR run too.
function useAppLocale(app: App): AppLocale {
  let state = appLocales.get(app)
  if (state) {
    return state
  }

  const provides = app._context.provides as Record<symbol, unknown>
  const base = provides[localeContextInjectionKey as symbol] as AppLocale['base']
  const top: AppLocale['top'] = shallowRef()
  const value = computed(() => top.value?.value ?? base?.value)
  state = { base, top, value }
  appLocales.set(app, state)

  if (base) {
    // Wraps the value already provided, which `app.provide()` would warn about
    provides[localeContextInjectionKey as symbol] = value
  } else {
    app.provide(localeContextInjectionKey, value)
  }

  return state
}

/**
 * Sets the locale of every component below. Call it once in `app.vue`. Without it, components speak English.
 * The top-level call also writes its `lang` and `dir` on `<html>`, which gives the page and UI SDK their direction, and sets the locale
 * of what renders outside the component tree, like the overlays of `useOverlay`.
 * A nested call only sets the locale of its subtree: give the element around it a `dir` for another direction.
 */
export function provideLocale<T extends Messages>(locale?: MaybeRefOrGetter<Locale<T> | undefined>, options: ProvideLocaleOptions = {}) {
  const app = getCurrentInstance()?.appContext.app
  const appLocale = app && useAppLocale(app)
  // Without a locale, one provided higher up still applies, like the i18n plugin's
  const parent = inject(localeContextInjectionKey, undefined)
  // No other `provideLocale` above: this one is app wide
  const isTop = !!appLocale && parent === appLocale.value
  const fallback = isTop ? appLocale.base : parent
  const value = computed(() => {
    const current = (toValue(locale) ?? fallback?.value ?? en) as Locale<Messages>
    const dir = toValue(options.dir)
    return dir ? { ...current, dir } : current
  })

  provide(localeContextInjectionKey, value)
  if (!isTop) {
    return value
  }

  appLocale.top.value = value
  onScopeDispose(() => {
    if (appLocale.top.value === value) {
      appLocale.top.value = undefined
    }
  })

  // A nested call leaves `<html>` alone, the page keeps the direction of the app
  useHead({
    htmlAttrs: {
      lang: () => value.value.code,
      dir: () => value.value.dir
    }
  })

  return value
}
