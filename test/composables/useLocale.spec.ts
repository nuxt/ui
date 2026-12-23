import { describe, it, expect, afterEach, vi } from 'vitest'
import { computed, defineComponent, getCurrentInstance, h, inject, nextTick, provide, ref, shallowRef } from 'vue'
import type { Component, Ref, VNode } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { localeContextInjectionKey, provideLocale, useLocale } from '../../src/runtime/composables/useLocale'
import UToaster from '../../src/runtime/components/Toaster.vue'
import UBreadcrumb from '../../src/runtime/components/Breadcrumb.vue'
import UButton from '../../src/runtime/components/Button.vue'
import { UIcon } from '#components'
import UCalendar from '../../src/runtime/components/Calendar.vue'
import UCarousel from '../../src/runtime/components/Carousel.vue'
import UCommand from '../../src/runtime/components/Command.vue'
import UDateInput from '../../src/runtime/components/DateInput.vue'
import UCombobox from '../../src/runtime/components/Combobox.vue'
import UNumberInput from '../../src/runtime/components/NumberInput.vue'
import URating from '../../src/runtime/components/Rating.vue'
import UTimeInput from '../../src/runtime/components/TimeInput.vue'
import UPagination from '../../src/runtime/components/Pagination.vue'
import UPasswordInput from '../../src/runtime/components/PasswordInput.vue'
import USkeleton from '../../src/runtime/components/Skeleton.vue'
import USlider from '../../src/runtime/components/Slider.vue'
import UStepper from '../../src/runtime/components/Stepper.vue'
import ar from '../../src/runtime/locale/ar'
import de from '../../src/runtime/locale/de'
import en from '../../src/runtime/locale/en'
import { useToast } from '../../src/runtime/composables/useToast'
import fr from '../../src/runtime/locale/fr'

const teardowns: Array<() => void> = []

// What an app does without `<UApp>`: `provideLocale()` in its root, and a `<UToaster>`
type AppProps = { locale?: typeof ar, dir?: 'ltr' | 'rtl' }
const UApp = defineComponent({
  props: { locale: Object, dir: String },
  setup(props, { slots }) {
    provideLocale(() => props.locale as typeof ar | undefined, { dir: () => props.dir as 'ltr' | 'rtl' | undefined })
    return () => [slots.default?.(), h(UToaster)]
  }
})

afterEach(() => {
  teardowns.splice(0).forEach(fn => fn())
})

async function mountDir(appProps?: Pick<AppProps, 'dir' | 'locale'>, localeOverride?: typeof ar, providedLocale?: typeof ar) {
  let dir: string | undefined

  const Probe = defineComponent({
    setup() {
      dir = useLocale(localeOverride && shallowRef(localeOverride)).dir.value
      return () => null
    }
  })

  const wrapper = await mountSuspended(defineComponent({
    setup: () => {
      if (providedLocale) {
        provide(localeContextInjectionKey, shallowRef(providedLocale))
      }
    },
    render: () => appProps ? h(UApp, appProps, () => h(Probe)) : h(Probe)
  }))
  teardowns.push(() => wrapper.unmount())

  return dir
}

async function mountInApp(appProps: Pick<AppProps, 'locale'>, render: () => VNode) {
  const wrapper = await mountSuspended(defineComponent({
    render: () => h(UApp, appProps, render)
  }))
  teardowns.push(() => wrapper.unmount())

  return wrapper
}

describe('useLocale', () => {
  it('defaults to ltr without an App', async () => {
    expect(await mountDir()).toBe('ltr')
  })

  it('follows the App dir prop without a locale', async () => {
    expect(await mountDir({ dir: 'rtl' })).toBe('rtl')
  })

  it('follows the locale dir', async () => {
    expect(await mountDir({ locale: ar })).toBe('rtl')
  })

  it('lets the App dir prop override the locale dir', async () => {
    expect(await mountDir({ locale: ar, dir: 'ltr' })).toBe('ltr')
  })

  it('follows a locale provided above the App', async () => {
    expect(await mountDir({}, undefined, ar)).toBe('rtl')
  })

  it('lets the App locale prop override a locale provided above it', async () => {
    expect(await mountDir({ locale: en }, undefined, ar)).toBe('ltr')
  })

  it('keeps the dir of a locale passed to useLocale without an App', async () => {
    expect(await mountDir(undefined, ar)).toBe('rtl')
  })

  it('keeps the dir of a locale passed to useLocale over the App dir prop', async () => {
    expect(await mountDir({ dir: 'ltr' }, ar)).toBe('rtl')
  })

  describe('provideLocale', () => {
    const codeOf = (locale?: Ref<{ code: string, dir?: string } | undefined>) => locale?.value && `${locale.value.code} ${locale.value.dir}`

    // What the generated i18n plugin does: provide the app locale on the app
    async function mountUnderAppLocale(render: () => VNode | null) {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      teardowns.push(() => warn.mockRestore())
      let app: Record<symbol, unknown> = {}
      const wrapper = await mountSuspended(defineComponent({
        setup() {
          app = getCurrentInstance()!.appContext.provides as Record<symbol, unknown>
          return render
        }
      }), { global: { provide: { [localeContextInjectionKey as symbol]: computed(() => de) } } })
      teardowns.push(() => wrapper.unmount())

      return {
        wrapper,
        appLocale: () => codeOf(app[localeContextInjectionKey as symbol] as Ref<typeof de>),
        warnings: () => warn.mock.calls.map(call => String(call[0])).filter(message => message.includes('already provides'))
      }
    }

    const Provider = (locale?: typeof de, dir?: 'rtl', inner?: () => VNode) => defineComponent({
      setup() {
        provideLocale(locale, { dir })
        return () => inner?.() ?? null
      }
    })

    it('sets the app locale from the top-level call without a warning, also when it runs again', async () => {
      const show = ref(true)
      const App = Provider(fr)
      const { appLocale, warnings } = await mountUnderAppLocale(() => show.value ? h(App) : null)

      expect(appLocale()).toBe('fr ltr')
      show.value = false
      await nextTick()
      expect(appLocale()).toBe('de ltr')
      show.value = true
      await nextTick()
      expect(appLocale()).toBe('fr ltr')
      expect(warnings()).toEqual([])
    })

    it('falls back to the app locale in the top-level call', async () => {
      const { appLocale } = await mountUnderAppLocale(() => h(Provider(undefined, 'rtl')))

      expect(appLocale()).toBe('de rtl')
    })

    it('keeps a nested call to its subtree', async () => {
      let subtree: string | undefined
      const Probe = defineComponent({
        setup() {
          subtree = codeOf(inject(localeContextInjectionKey))
          return () => null
        }
      })
      const { appLocale, warnings } = await mountUnderAppLocale(() => h(Provider(fr, undefined, () => h(Provider(ar, undefined, () => h(Probe))))))

      expect(subtree).toBe('ar rtl')
      expect(appLocale()).toBe('fr ltr')
      expect(warnings()).toEqual([])
    })

    it('leaves the lang and dir of <html> to the top-level call', async () => {
      const html = () => `${document.documentElement.getAttribute('lang')} ${document.documentElement.getAttribute('dir')}`
      const top = shallowRef<typeof de>(fr)
      const Top = defineComponent({
        setup() {
          provideLocale(() => top.value)
          return () => h(Provider(ar))
        }
      })
      await mountUnderAppLocale(() => h(Top))

      await vi.waitFor(() => expect(html()).toBe('fr ltr'))
      top.value = de
      await vi.waitFor(() => expect(html()).toBe('de ltr'))
    })

    it('keeps the components of a nested call to its subtree once another subtree reads the locale', async () => {
      const codes: Record<string, string> = {}
      const Probe = (name: string) => defineComponent({
        setup() {
          const { code, dir, t } = useLocale()
          return () => {
            codes[name] = `${code.value} ${dir.value} ${t('pagination.next')}`
            return null
          }
        }
      })
      const nested = shallowRef<typeof de>(ar)
      const Nested = defineComponent({
        setup() {
          provideLocale(() => nested.value)
          return () => h(Probe('nested'))
        }
      })
      const show = ref(true)
      await mountUnderAppLocale(() => h(Provider(fr, undefined, () => h('div', [h(Probe('app')), show.value ? h(Nested) : null]))))

      expect(codes).toEqual({ app: `fr ltr ${fr.messages.pagination.next}`, nested: `ar rtl ${ar.messages.pagination.next}` })

      nested.value = de
      await nextTick()
      expect(codes.nested).toBe(`de ltr ${de.messages.pagination.next}`)
      expect(codes.app).toBe(`fr ltr ${fr.messages.pagination.next}`)

      // Remounted, the subtree reads its own locale again
      show.value = false
      await nextTick()
      show.value = true
      await nextTick()
      nested.value = ar
      await nextTick()
      expect(codes.nested).toBe(`ar rtl ${ar.messages.pagination.next}`)
    })
  })

  // The step icons point the LTR way and the theme mirrors them from the DOM direction,
  // so a `dir="rtl"` subtree under an LTR locale gets them right too
  const mirror = 'rtl:*:data-[slot=button-leading-icon]:-scale-x-100'

  it('keeps the LTR Pagination icons in RTL and mirrors them in CSS', async () => {
    const wrapper = await mountInApp({ locale: ar }, () => h(UPagination, { total: 100, page: 5 }))

    const icon = (step: 'first' | 'previous' | 'next' | 'last') => wrapper.findAllComponents(UButton).find(button => button.attributes('data-slot') === `pagination-${step}`)!

    expect(icon('first').props('icon')).toBe('i-lucide-chevrons-left')
    expect(icon('previous').props('icon')).toBe('i-lucide-chevron-left')
    expect(icon('next').props('icon')).toBe('i-lucide-chevron-right')
    expect(icon('last').props('icon')).toBe('i-lucide-chevrons-right')
    for (const step of ['first', 'previous', 'next', 'last'] as const) {
      expect(icon(step).classes(), step).toContain(mirror)
    }
  })

  it('keeps the LTR Breadcrumb separator in RTL and mirrors it in CSS', async () => {
    const wrapper = await mountInApp({ locale: ar }, () => h(UBreadcrumb, { items: [{ label: 'Home' }, { label: 'Docs' }] }))
    const separator = wrapper.findAllComponents(UIcon).find(icon => icon.attributes('data-slot') === 'breadcrumb-separator-icon')!

    expect(separator.props('name')).toBe('i-lucide-chevron-right')
    expect(separator.classes()).toContain('rtl:-scale-x-100')
  })

  it('keeps the LTR Calendar icons in RTL and mirrors them in CSS', async () => {
    const wrapper = await mountInApp({ locale: ar }, () => h(UCalendar, { yearControls: true }))

    const button = (slot: string) => wrapper.findAllComponents(UButton).find(button => button.attributes('data-slot') === `calendar-${slot}`)!

    expect(button('prev-year').props('icon')).toBe('i-lucide-chevrons-left')
    expect(button('previous').props('icon')).toBe('i-lucide-chevron-left')
    expect(button('next').props('icon')).toBe('i-lucide-chevron-right')
    expect(button('next-year').props('icon')).toBe('i-lucide-chevrons-right')
    for (const slot of ['prev-year', 'previous', 'next', 'next-year']) {
      expect(button(slot).classes(), slot).toContain(mirror)
    }
  })

  it('keeps the LTR Carousel arrows in RTL and mirrors them in CSS when horizontal', async () => {
    const render = (orientation: 'horizontal' | 'vertical') => () => h(UCarousel, { items: [1, 2], arrows: true, orientation }, { default: ({ item }: { item: number }) => h('span', item) })
    const horizontal = await mountInApp({ locale: ar }, render('horizontal'))
    const vertical = await mountInApp({ locale: ar }, render('vertical'))

    const button = (wrapper: typeof horizontal, step: 'previous' | 'next') => wrapper.findAllComponents(UButton).find(button => button.attributes('data-slot') === `carousel-${step}`)!

    expect(button(horizontal, 'previous').props('icon')).toBe('i-lucide-arrow-left')
    expect(button(horizontal, 'next').props('icon')).toBe('i-lucide-arrow-right')
    expect(button(horizontal, 'previous').classes()).toContain(mirror)
    expect(button(horizontal, 'next').classes()).toContain(mirror)
    // A vertical carousel turns the LTR arrows a quarter, whatever the direction
    expect(button(vertical, 'previous').props('icon')).toBe('i-lucide-arrow-left')
    expect(button(vertical, 'previous').classes()).not.toContain(mirror)
    expect(button(vertical, 'previous').classes()).not.toContain('rtl:-rotate-90')
  })

  it('labels Pagination controls and pages in the App locale', async () => {
    const wrapper = await mountSuspended(defineComponent({
      render: () => h(UApp, { locale: de }, () => h(UPagination, { total: 30 }))
    }))
    teardowns.push(() => wrapper.unmount())

    expect(wrapper.findAll('button').map(button => button.attributes('aria-label'))).toEqual([
      'Erste Seite',
      'Vorherige Seite',
      'Seite 1',
      'Seite 2',
      'Seite 3',
      'Nächste Seite',
      'Letzte Seite'
    ])
    expect(wrapper.get('nav').attributes('aria-label')).toBe('Seitennavigation')
  })

  it('lets an aria-label attribute override the Pagination label', async () => {
    const wrapper = await mountInApp({ locale: de }, () => h(UPagination, { 'total': 30, 'aria-label': 'Ergebnisse' }))

    expect(wrapper.get('nav').attributes('aria-label')).toBe('Ergebnisse')
  })

  it('labels Breadcrumb in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UBreadcrumb, { items: [{ label: 'Accueil' }] }))

    expect(wrapper.findComponent(UBreadcrumb).attributes('aria-label')).toBe('fil d\'Ariane')
  })

  it('labels Calendar in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UCalendar))

    expect(wrapper.get('[data-slot="calendar-previous"]').attributes('aria-label')).toBe('Mois précédent')
    expect(wrapper.get('[data-slot="calendar-next"]').attributes('aria-label')).toBe('Mois suivant')
    expect(wrapper.get('[data-slot="calendar-weekday"]').attributes('aria-label')).toBe('lundi')
  })

  it('describes Carousel and its slides in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UCarousel, { items: [1, 2] }, { default: ({ item }: { item: number }) => h('span', item) }))

    expect(wrapper.get('[data-slot="carousel"]').attributes('aria-roledescription')).toBe('carrousel')
    expect(wrapper.findAll('[data-slot="carousel-item"]').map(item => item.attributes('aria-roledescription'))).toEqual(['diapositive', 'diapositive'])
  })

  it('labels the Command listbox in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UCommand as Component))

    expect(wrapper.get('[role="listbox"]').attributes('aria-label')).toBe('Tapez une commande ou recherchez…')
  })

  it('labels DateInput segments in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UDateInput))

    expect(wrapper.findAll('[data-slot="date-input-segment"][aria-label]').map(segment => segment.attributes('aria-label'))).toEqual(['jour', 'mois', 'année'])
  })

  it('labels the Combobox trigger in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UCombobox))

    expect(wrapper.get('[data-slot="combobox-trigger"]').attributes('aria-label')).toBe('Afficher les options')
  })

  it('describes NumberInput in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UNumberInput))

    expect(wrapper.get('input').attributes('aria-roledescription')).toBe('champ numérique')
  })

  it('labels Rating values in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(URating, { max: 3 }))

    expect(wrapper.findAll('[data-slot="rating-radio"]').map(radio => radio.attributes('aria-label'))).toEqual(['Noter 1 sur 3', 'Noter 2 sur 3', 'Noter 3 sur 3'])
  })

  it('labels TimeInput segments in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UTimeInput, { granularity: 'second' }))

    expect(wrapper.findAll('[data-slot="time-input-segment"][aria-label]').map(segment => segment.attributes('aria-label'))).toEqual(['heure', 'minute', 'seconde'])
  })

  it('labels the PasswordInput toggle in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UPasswordInput))

    expect(wrapper.get('[data-slot="password-input-toggle"]').attributes('aria-label')).toBe('Afficher le mot de passe')
  })

  it('labels Skeleton in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(USkeleton))

    expect(wrapper.findComponent(USkeleton).attributes('aria-label')).toBe('chargement')
  })

  it.each([
    [10, ['Curseur']],
    [[0, 10, 20], ['Valeur 1 sur 3', 'Valeur 2 sur 3', 'Valeur 3 sur 3']]
  ])('labels Slider thumbs of %j in the App locale', async (modelValue, labels) => {
    const wrapper = await mountInApp({ locale: fr }, () => h(USlider, { modelValue }))

    expect(wrapper.findAll('[role="slider"]').map(thumb => thumb.attributes('aria-label'))).toEqual(labels)
  })

  it('labels Stepper in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UStepper, { items: [{ title: 'A' }] }))

    expect(wrapper.findComponent(UStepper).attributes('aria-label')).toBe('progression')
  })

  it('labels Stepper in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UStepper, { items: [{ title: 'A' }, { title: 'B' }] }))

    expect(wrapper.get('[data-slot="stepper"]').attributes('aria-label')).toBe('progression')
  })

  it('labels Toaster in the App locale', async () => {
    const wrapper = await mountInApp({ locale: de }, () => h('div'))
    useToast().add({ title: 'Toast', duration: 0 })

    await vi.waitFor(() => expect(wrapper.get('[data-slot="toast-region"]').attributes('aria-label')).toBe('Benachrichtigungen (F6)'))
    useToast().clear()
  })
})
