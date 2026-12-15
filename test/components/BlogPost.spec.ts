import { ref } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import BlogPost from '../../src/runtime/components/BlogPost.vue'
import theme from '#build/ui/blog-post'
import fr from '../../src/runtime/locale/fr'
import fa_ir from '../../src/runtime/locale/fa_ir'

describe('BlogPost', () => {
  // First in the file and unmounted after: `useLocale` is shared on the client
  it.each([
    ['a string', '2025-03-20'],
    ['a Date', new Date(Date.UTC(2025, 2, 20))]
  ])('formats %s in the Gregorian calendar of the locale', async (_, date) => {
    const wrapper = await mountSuspended(BlogPost, {
      props: { title: 'Title', date },
      global: { provide: { [Symbol.for('nuxt-ui.locale-context')]: ref(fa_ir) } }
    })

    const time = wrapper.find('[data-slot="blog-post-date"]')
    expect(time.text()).toBe(new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', calendar: 'gregory', timeZone: 'UTC' }).format(Date.UTC(2025, 2, 20)))
    expect(time.attributes('datetime')).toBe('2025-03-20T00:00:00.000Z')

    wrapper.unmount()
  })

  // First in the file and unmounted after: `useLocale` is shared on the client
  it('names the link from the locale without a title', async () => {
    const wrapper = await mountSuspended(BlogPost, {
      props: { to: '/blog/post' },
      global: { provide: { [Symbol.for('nuxt-ui.locale-context')]: ref(fr) } }
    })

    expect(wrapper.find('a').attributes('aria-label')).toBe('Lien de l\'article')

    wrapper.unmount()
  })

  const variants = Object.keys(theme.variants.variant) as any
  const orientations = Object.keys(theme.variants.orientation) as any

  const author1 = {
    name: 'Benjamin Canac',
    description: 'benjamincanac',
    avatar: { src: 'https://github.com/benjamincanac.png', alt: 'benjamincanac' }
  }

  const author2 = {
    name: 'Sebastien Chopin',
    description: 'atinux',
    avatar: { src: 'https://github.com/atinux.png', alt: 'atinux' }
  }

  const props = {
    title: 'Title',
    description: 'Description',
    image: 'https://picsum.photos/640/360',
    to: 'https://github.com/benjamincanac',
    authors: [author1],
    date: '2024-01-01',
    badge: 'Badge'
  }

  renderEach(BlogPost, [
    // Props
    ['with title', { props: { title: 'Title' } }],
    ['with description', { props: { description: 'Description' } }],
    ['with to', { props: { to: 'https://github.com/benjamincanac' } }],
    ['with image', { props: { image: 'https://picsum.photos/640/360' } }],
    ['with to & image', { props: { to: 'https://github.com/benjamincanac', image: 'https://picsum.photos/640/360' } }],
    ['with date', { props: { date: '2024-01-01' } }],
    ['with badge', { props: { badge: 'Badge' } }],
    ['with badge object', { props: { badge: { label: 'Badge', color: 'primary' } } }],
    ['with author', { props: { authors: [author1] } }],
    ['with authors', { props: { authors: [author1, author2] } }],
    ...variants.map((variant: string) => [`with variant ${variant}`, { props: { ...props, variant } }]),
    ...orientations.map((orientation: string) => [`with orientation ${orientation}`, { props: { ...props, orientation } }]),
    ['with as', { props: { ...props, as: 'section' } }],
    ['with as object', { props: { ...props, as: { root: 'section', title: 'h3' } } }],
    ['with class', { props: { ...props, class: 'absolute' } }],
    ['with ui', { props: { ...props, ui: { wrapper: 'items-center' } } }],
    // Slots
    ['with date slot', { props, slots: { date: () => 'Date slot' } }],
    ['with badge slot', { props, slots: { badge: () => 'Badge slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with authors slot', { props, slots: { authors: () => 'Authors slot' } }],
    ['with header slot', { props, slots: { header: () => 'Header slot' } }],
    ['with body slot', { props, slots: { body: () => 'Body slot' } }],
    ['with footer slot', { props, slots: { footer: () => 'Footer slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(BlogPost, {
      props: {
        ...props,
        authors: [author1, author2]
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('forwards attrs to root when `to` prop is absent', async () => {
    const wrapper = await mountSuspended(BlogPost, {
      props: { title: 'Title' },
      attrs: { 'aria-label': 'test-label', 'data-testid': 'test-id' }
    })
    expect(wrapper.attributes('aria-label')).toBe('test-label')
    expect(wrapper.attributes('data-testid')).toBe('test-id')
  })

  it('forwards attrs to link when `to` prop is set', async () => {
    const wrapper = await mountSuspended(BlogPost, {
      props: { title: 'Title', to: 'https://github.com/benjamincanac' },
      attrs: { 'aria-label': 'test-label' }
    })
    expect(wrapper.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find('a').attributes('aria-label')).toBe('test-label')
  })

  it('renders a button over the blog post when `onClick` is set without `to`', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(BlogPost, {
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
