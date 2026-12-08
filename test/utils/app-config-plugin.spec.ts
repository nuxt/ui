import { describe, it, expect } from 'vitest'
import AppConfigPlugin from '../../src/plugins/app-config'

async function load(appConfig: Record<string, any>) {
  const plugin = AppConfigPlugin({ theme: {} } as any, appConfig)
  const code = (plugin.load as any)() as string
  const url = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`
  return (await import(/* @vite-ignore */ url)).default
}

describe('nuxt:ui:app-config', () => {
  it('keeps function slot values', async () => {
    const config = await load({ ui: { button: { slots: { label: (_: any) => 'text-base font-bold', base: 'px-4' } } } })

    expect(config.ui.button.slots.base).toBe('px-4')
    expect(config.ui.button.slots.label).toBeTypeOf('function')
    expect(config.ui.button.slots.label({ class: 'font-medium' })).toBe('text-base font-bold')
  })

  // Built at runtime since the test transform rewrites the parameter list
  it.each([
    ['a unicode parameter', 'défauts => `text-base ${défauts.class}`'],
    ['a comment before the arrow', 'défauts /* defaults */ => `text-base ${défauts.class}`']
  ])('keeps arrow slot values with %s', async (_, source) => {
    const label = new Function(`return ${source}`)()
    const config = await load({ ui: { button: { slots: { label } } } })

    expect(config.ui.button.slots.label({ class: 'font-bold' })).toBe('text-base font-bold')
  })

  it('keeps shorthand method slot values', async () => {
    const config = await load({
      ui: {
        button: {
          slots: {
            label() {
              return 'text-base font-bold'
            },
            'leading-icon'() {
              return 'size-4'
            }
          }
        }
      }
    })

    expect(config.ui.button.slots.label()).toBe('text-base font-bold')
    expect(config.ui.button.slots['leading-icon']()).toBe('size-4')
  })

  it('throws on a function without readable source', async () => {
    await expect(load({ ui: { button: { slots: { label: String } } } })).rejects.toThrow('`ui.button.slots.label`')
  })
})
