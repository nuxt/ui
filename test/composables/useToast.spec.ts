import { describe, it, expect, beforeEach } from 'vitest'
import { toast as uiToast } from '@ui-sdk/vue/toast'
import { useToast } from '../../src/runtime/composables/useToast'

// `useToast` maps our toasts onto UI SDK's queue: the fields it knows go to it, the rest to `data`
describe('useToast', () => {
  let toast: ReturnType<typeof useToast>

  const find = (id: string | number) => uiToast.toasts().find(item => item.id === String(id))

  beforeEach(() => {
    toast = useToast()
    toast.clear()
  })

  describe('add', () => {
    it('queues the toast and returns its id', () => {
      const added = toast.add({ title: 'Hello', icon: 'i-lucide-check', color: 'success' })

      const item = find(added.id)
      expect(item?.title).toBe('Hello')
      expect(item?.data).toMatchObject({ icon: 'i-lucide-check', color: 'success' })
    })

    it('keeps an explicit id', () => {
      expect(toast.add({ id: 'explicit', title: 'Hello' }).id).toBe('explicit')
      expect(find('explicit')).toBeTruthy()
    })

    it('keeps a toast with `duration: 0` until dismissed', () => {
      const { id } = toast.add({ title: 'Sticky', duration: 0 })

      expect(find(id)?.duration).toBe(Infinity)
    })

    it('passes the type and the priority to UI SDK', () => {
      expect(find(toast.add({ title: 'A', type: 'error' }).id)?.type).toBe('error')
      expect(find(toast.error('B').id)?.type).toBe('error')
      expect(find(toast.add({ title: 'C', priority: 'polite' }).id)?.priority).toBe('polite')
    })
  })

  describe('position', () => {
    it('queues a toast with a position on its own toaster, a default one on the shared toaster', async () => {
      const { toasters } = await import('../../src/runtime/composables/useToast')
      const top = useToast({ position: 'top-center' })

      const own = top.add({ title: 'Top' })
      const overridden = top.add({ title: 'Start', position: 'bottom-start' })
      const shared = toast.add({ title: 'Default' })

      expect(toasters.get('top-center')?.toasts().some(item => item.id === own.id)).toBe(true)
      expect(toasters.get('bottom-start')?.toasts().some(item => item.id === overridden.id)).toBe(true)
      expect(find(shared.id)).toBeTruthy()

      top.remove(own.id)
      top.clear()
    })
  })

  describe('update', () => {
    it('updates the fields and keeps the rest of the data', () => {
      const { id } = toast.add({ title: 'Before', icon: 'i-lucide-check' })

      toast.update(id, { title: 'After', color: 'error' })

      expect(find(id)?.title).toBe('After')
      expect(find(id)?.data).toMatchObject({ icon: 'i-lucide-check', color: 'error' })
    })
  })

  describe('promise', () => {
    it('shows a loading toast that stays, then the resolved state', async () => {
      let resolve!: (value: string) => void
      const pending = new Promise<string>(r => (resolve = r))

      toast.promise(pending, { loading: 'Saving', success: value => `Saved ${value}` })

      const loading = uiToast.toasts().find(item => item.title === 'Saving')
      expect(loading?.duration).toBe(Infinity)

      resolve('file')
      await pending

      expect(find(loading!.id)?.title).toBe('Saved file')
      expect(find(loading!.id)?.duration).not.toBe(Infinity)
    })
  })
})
