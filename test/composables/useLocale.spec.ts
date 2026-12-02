import { describe, it, expect, afterEach, vi } from 'vitest'
import { defineComponent, h, provide, shallowRef } from 'vue'
import type { Component, VNode } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { CalendarDate, Time } from '@internationalized/date'
import { localeContextInjectionKey, useLocale } from '../../src/runtime/composables/useLocale'
import UApp from '../../src/runtime/components/App.vue'
import UBreadcrumb from '../../src/runtime/components/Breadcrumb.vue'
import UButton from '../../src/runtime/components/Button.vue'
import UCalendar from '../../src/runtime/components/Calendar.vue'
import UCarousel from '../../src/runtime/components/Carousel.vue'
import UCommand from '../../src/runtime/components/Command.vue'
import UDateInput from '../../src/runtime/components/DateInput.vue'
import UCombobox from '../../src/runtime/components/Combobox.vue'
import UNumberInput from '../../src/runtime/components/NumberInput.vue'
import URating from '../../src/runtime/components/Rating.vue'
import UTimeInput from '../../src/runtime/components/TimeInput.vue'
import UPagination from '../../src/runtime/components/Pagination.vue'
import UOtpInput from '../../src/runtime/components/OtpInput.vue'
import USkeleton from '../../src/runtime/components/Skeleton.vue'
import USlider from '../../src/runtime/components/Slider.vue'
import UStepper from '../../src/runtime/components/Stepper.vue'
import type { AppProps } from '../../src/runtime/components/App.vue'
import ar from '../../src/runtime/locale/ar'
import de from '../../src/runtime/locale/de'
import en from '../../src/runtime/locale/en'
import { useToast } from '../../src/runtime/composables/useToast'
import fr from '../../src/runtime/locale/fr'

const teardowns: Array<() => void> = []

afterEach(() => {
  teardowns.splice(0).forEach(fn => fn())
})

async function mountDir(appProps?: Pick<AppProps, 'dir' | 'locale' | 'toaster'>, localeOverride?: typeof ar, providedLocale?: typeof ar) {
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

async function mountInApp(appProps: Pick<AppProps, 'locale' | 'toaster'>, render: () => VNode) {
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
    // `useLocale` is shared on the client: without `toaster: null`, `UToaster` would call it first.
    expect(await mountDir({ dir: 'ltr', toaster: null }, ar)).toBe('rtl')
  })

  it('flips Pagination icons with the App dir prop and no locale', async () => {
    const wrapper = await mountSuspended(defineComponent({
      render: () => h(UApp, { dir: 'rtl' }, () => h(UPagination, { total: 100, page: 5, showEdges: true }))
    }))
    teardowns.push(() => wrapper.unmount())

    const labels = en.messages.pagination
    const icon = (control: 'first' | 'prev' | 'next' | 'last') => wrapper.findAllComponents(UButton).find(b => b.attributes('aria-label') === labels[control])?.props('icon')

    expect(icon('first')).toBe('i-lucide-chevrons-right')
    expect(icon('prev')).toBe('i-lucide-chevron-right')
    expect(icon('next')).toBe('i-lucide-chevron-left')
    expect(icon('last')).toBe('i-lucide-chevrons-left')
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

  it.each([
    ['date', 'Date de l\'événement'],
    ['month', 'Sélecteur de mois'],
    ['year', 'Sélecteur d\'année']
  ] as const)('labels the %s Calendar in the App locale', async (type, label) => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UCalendar, { type }))

    expect(wrapper.get('[data-slot="calendar"]').attributes('aria-label')).toMatch(new RegExp(`^${label}, `))
  })

  it('describes Carousel and its slides in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UCarousel, { items: [1, 2] }, { default: ({ item }: { item: number }) => h('span', item) }))

    expect(wrapper.get('[data-slot="carousel"]').attributes('aria-roledescription')).toBe('carrousel')
    expect(wrapper.findAll('[data-slot="carousel-item"]').map(item => item.attributes('aria-roledescription'))).toEqual(['diapositive', 'diapositive'])
  })

  it('labels the Command listbox in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UCommand as Component))

    expect(wrapper.get('[role="listbox"]').attributes('aria-label')).toBe('Résultats')
  })

  it('labels DateInput segments in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UDateInput))

    expect(['day', 'month', 'year'].map(part => wrapper.get(`[data-segment="${part}"]`).attributes('aria-label'))).toEqual(['jour', 'mois', 'année'])
  })

  it('describes empty DateInput segments in the App locale', async () => {
    const empty = await mountInApp({ locale: fr }, () => h(UDateInput))
    const filled = await mountInApp({ locale: fr }, () => h(UDateInput, { modelValue: new CalendarDate(2025, 1, 15) }))

    expect(['day', 'month', 'year'].map(part => empty.get(`[data-segment="${part}"]`).attributes('aria-valuetext'))).toEqual(['Vide', 'Vide', 'Vide'])
    expect(filled.get('[data-segment="year"]').attributes('aria-valuetext')).toBe('2025')
  })

  it('labels the Combobox trigger in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UCombobox))

    expect(wrapper.get('[data-slot="combobox-trailing"]').attributes('aria-label')).toBe('Afficher les options')
  })

  it('describes NumberInput in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UNumberInput))

    expect(wrapper.get('input').attributes('aria-roledescription')).toBe('champ numérique')
  })

  it('labels Rating values in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(URating, { length: 3 }))

    expect(wrapper.findAll('[data-slot="rating-indicator"]').map(indicator => indicator.attributes('aria-label'))).toEqual(['Noter 1 sur 3', 'Noter 2 sur 3', 'Noter 3 sur 3'])
  })

  it('labels TimeInput segments in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UTimeInput, { granularity: 'second' }))

    expect(['hour', 'minute', 'second'].map(part => wrapper.get(`[data-segment="${part}"]`).attributes('aria-label'))).toEqual(['heure', 'minute', 'seconde'])
  })

  it('describes empty TimeInput segments in the App locale', async () => {
    const empty = await mountInApp({ locale: fr }, () => h(UTimeInput, { granularity: 'second' }))
    const filled = await mountInApp({ locale: fr }, () => h(UTimeInput, { granularity: 'second', modelValue: new Time(9, 30, 15) }))

    expect(['hour', 'minute', 'second'].map(part => empty.get(`[data-segment="${part}"]`).attributes('aria-valuetext'))).toEqual(['Vide', 'Vide', 'Vide'])
    expect(filled.get('[data-segment="minute"]').attributes('aria-valuetext')).toBe('30')
  })

  it('labels OtpInput inputs in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UOtpInput, { length: 3 }))

    expect(wrapper.findAll('input[data-slot="otp-input-base"]').map(input => input.attributes('aria-label'))).toEqual([
      'code PIN, caractère 1 sur 3',
      'code PIN, caractère 2 sur 3',
      'code PIN, caractère 3 sur 3'
    ])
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

  it('announces the Stepper step in the App locale', async () => {
    const wrapper = await mountInApp({ locale: fr }, () => h(UStepper, { items: [{ title: 'A' }, { title: 'B' }] }))

    expect(wrapper.get('[role="status"]').text()).toBe('Étape 1 sur 2')
  })

  it('labels Toaster in the App locale', async () => {
    const wrapper = await mountInApp({ locale: de }, () => h('div'))
    useToast().add({ title: 'Toast', duration: 0 })

    await vi.waitFor(() => expect(wrapper.get('[data-slot="toast-region"]').attributes('aria-label')).toBe('Benachrichtigungen (F6)'))
    useToast().clear()
  })
})
