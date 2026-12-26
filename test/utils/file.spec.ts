import { describe, expect, it } from 'vitest'
import { formatFileSize } from '../../src/runtime/utils/file'

describe('formatFileSize', () => {
  it.each([
    [0, '0B'],
    [1, '1B'],
    [1023, '1023B'],
    [1024, '1KB'],
    [1536, '2KB'],
    [1048576, '1MB'],
    [1073741824, '1GB'],
    [1099511627776, '1TB']
  ])('formats %s bytes as %s', (bytes, expected) => {
    expect(formatFileSize(bytes)).toBe(expected)
  })

  it('carries sizes that round up to 1024 into the next unit', () => {
    expect(formatFileSize(1048575)).toBe('1MB')
    expect(formatFileSize(1073741823)).toBe('1GB')
    expect(formatFileSize(1099511627775)).toBe('1TB')
  })

  it('does not overflow past the largest unit', () => {
    expect(formatFileSize(1024 ** 5)).toBe('1024TB')
  })

  it('handles fractional bytes', () => {
    expect(formatFileSize(0.5)).toBe('0.5B')
  })

  it('returns undefined for missing or invalid sizes', () => {
    expect(formatFileSize()).toBeUndefined()
    expect(formatFileSize(-5)).toBeUndefined()
    expect(formatFileSize(Number.NaN)).toBeUndefined()
    expect(formatFileSize(Number.POSITIVE_INFINITY)).toBeUndefined()
  })
})
