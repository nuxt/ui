import { describe, it, expect } from 'vitest'
import { getEstimateSize } from '../../src/runtime/utils/virtualizer'

describe('getEstimateSize', () => {
  it('returns the height for each built-in size', () => {
    expect(getEstimateSize('xs')).toBe(24)
    expect(getEstimateSize('xl')).toBe(40)
  })

  it('returns the larger height with a description', () => {
    expect(getEstimateSize('md', true)).toBe(52)
  })

  it('falls back to the `md` size for a custom theme size', () => {
    expect(getEstimateSize('xxs')).toBe(32)
    expect(getEstimateSize('xxs', true)).toBe(52)
  })
})
