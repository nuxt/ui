import { ref } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import ChangelogVersion from '../../src/runtime/components/ChangelogVersion.vue'
import fr from '../../src/runtime/locale/fr'
import fa_ir from '../../src/runtime/locale/fa_ir'

describe('ChangelogVersion', () => {
  // First in the file and unmounted after: `useLocale` is shared on the client
  it.each([
    ['a string', '2025-03-20'],
    ['a Date', new Date(Date.UTC(2025, 2, 20))]
  ])('formats %s in the Gregorian calendar of the locale', async (_, date) => {
    const wrapper = await mountSuspended(ChangelogVersion, {
      props: { title: 'Title', date },
      global: { provide: { [Symbol.for('nuxt-ui.locale-context')]: ref(fa_ir) } }
    })

    const time = wrapper.find('[data-slot="changelog-version-date"]')
    expect(time.text()).toBe(new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', calendar: 'gregory', timeZone: 'UTC' }).format(Date.UTC(2025, 2, 20)))
    expect(time.attributes('datetime')).toBe('2025-03-20T00:00:00.000Z')

    wrapper.unmount()
  })

  // First in the file and unmounted after: `useLocale` is shared on the client
  it('names the link from the locale without a title', async () => {
    const wrapper = await mountSuspended(ChangelogVersion, {
      props: { to: '/changelog/v1', image: 'https://picsum.photos/640/360' },
      global: { provide: { [Symbol.for('nuxt-ui.locale-context')]: ref(fr) } }
    })

    expect(wrapper.find('a').attributes('aria-label')).toBe('Lien de la version')

    wrapper.unmount()
  })

  renderEach(ChangelogVersion, [
    // Props
    ['with title', { props: { title: 'Title' } }],
    ['with description', { props: { description: 'Description' } }],
    ['with to', { props: { to: '/changelog' } }],
    ['with image', { props: { image: 'https://picsum.photos/640/360' } }],
    ['with to & image', { props: { to: '/changelog', image: 'https://picsum.photos/640/360' } }],
    ['with date', { props: { date: '2025-01-01' } }],
    ['with badge', { props: { badge: 'Badge' } }],
    ['with badge object', { props: { badge: { label: 'Badge', color: 'primary' } } }],
    ['with authors', { props: { authors: [{ name: 'Benjamin Canac', description: 'benjamincanac', avatar: { src: 'https://github.com/benjamincanac.png', alt: 'benjamincanac' } }] } }],
    ['without indicator', { props: { indicator: false } }],
    ['with as', { props: { as: 'section' } }],
    ['with as object', { props: { title: 'Title', as: { root: 'section', title: 'h3' } } }],
    ['with class', { props: { class: 'absolute' } }],
    ['with ui', { props: { ui: { container: 'max-w-xl' } } }],
    // Slots
    ['with title slot', { slots: { title: () => 'Title slot' } }],
    ['with description slot', { slots: { description: () => 'Description slot' } }],
    ['with header slot', { slots: { header: () => 'Header slot' } }],
    ['with badge slot', { slots: { badge: () => 'Badge slot' } }],
    ['with date slot', { slots: { date: () => 'Date slot' } }],
    ['with title slot', { slots: { title: () => 'Title slot' } }],
    ['with description slot', { slots: { description: () => 'Description slot' } }],
    ['with image slot', { slots: { image: () => 'Image slot' } }],
    ['with body slot', { slots: { body: () => 'Body slot' } }],
    ['with footer slot', { slots: { footer: () => 'Footer slot' } }],
    ['with authors slot', { slots: { authors: () => 'Authors slot' } }],
    ['with actions slot', { slots: { actions: () => 'Actions slot' } }],
    ['with indicator slot', { slots: { indicator: () => 'Indicator slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ChangelogVersion, {
      props: {
        title: 'Version 1.0.0',
        description: 'Initial release',
        date: '2025-01-01',
        badge: 'Badge',
        authors: [{ name: 'Benjamin Canac', description: 'benjamincanac', avatar: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' } }],
        indicator: true,
        to: '/changelog',
        image: 'https://picsum.photos/640/360'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('forwards attrs to root when `to` prop is absent', async () => {
    const wrapper = await mountSuspended(ChangelogVersion, {
      props: { title: 'v1.0.0' },
      attrs: { 'aria-label': 'test-label', 'data-testid': 'test-id' }
    })
    // Root is a fragment (DefineTemplate blocks render leading comments), so target the root element directly
    const root = wrapper.find('[data-slot="changelog-version"]')
    expect(root.attributes('aria-label')).toBe('test-label')
    expect(root.attributes('data-testid')).toBe('test-id')
  })

  it('forwards attrs to link when `to` prop is set', async () => {
    const wrapper = await mountSuspended(ChangelogVersion, {
      props: { title: 'v1.0.0', to: 'https://github.com/benjamincanac' },
      attrs: { 'aria-label': 'test-label' }
    })
    expect(wrapper.find('[data-slot="changelog-version"]').attributes('aria-label')).toBeUndefined()
    expect(wrapper.find('a').attributes('aria-label')).toBe('test-label')
  })

  it('renders a button over the changelog version when `onClick` is set without `to`', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(ChangelogVersion, {
      props: { title: 'Title', description: 'Description', onClick },
      attrs: { 'aria-describedby': 'hint' }
    })

    const buttons = wrapper.findAll('button[type="button"]')
    expect(buttons.length).toBeGreaterThan(0)
    expect(buttons[0]!.attributes('aria-label')).toBe('Title')
    expect(buttons[0]!.attributes('aria-describedby')).toBe('hint')
    expect(wrapper.attributes('aria-describedby')).toBeUndefined()

    await buttons[0]!.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
