import { expect } from 'vitest'

type Wrapper = { find: (selector: string) => { exists: () => boolean, classes: () => string[] } }

/** Checks that each slot carries the same classes in a DOM built from the parts and in the assembled component. */
export function expectSameClasses(parts: Wrapper, assembled: Wrapper, slots: string[]) {
  for (const slot of slots) {
    const selector = `[data-slot="${slot}"]`
    expect(parts.find(selector).exists(), `${slot} in the parts`).toBe(true)
    expect(assembled.find(selector).exists(), `${slot} in the component`).toBe(true)
    expect(parts.find(selector).classes().sort(), slot).toEqual(assembled.find(selector).classes().sort())
  }
}
