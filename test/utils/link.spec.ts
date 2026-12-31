import { describe, expect, it } from 'vitest'
import { getSameOriginPath } from '../../src/runtime/utils/link'

describe('getSameOriginPath', () => {
  const origin = 'https://app.test'

  it.each([
    ['https://app.test', '/'],
    ['https://app.test/users?page=2#list', '/users?page=2#list'],
    ['https://app.test:443/users', '/users'],
    ['HTTPS://APP.TEST/users', '/users'],
    ['//app.test/users', '/users']
  ])('returns the path of %s', (href, expected) => {
    expect(getSameOriginPath(href, origin)).toBe(expected)
  })

  it.each([
    'http://app.test/users',
    'https://app.test:8443/users',
    'https://admin.app.test/users',
    'https://app.test.evil.com/users',
    'https://app.test@evil.com/users',
    '//evil.com/users',
    'mailto:hi@app.test',
    'tel:+123456789',
    'blob:https://app.test/5f0c',
    'http://'
  ])('returns undefined for %s', (href) => {
    expect(getSameOriginPath(href, origin)).toBeUndefined()
  })
})
