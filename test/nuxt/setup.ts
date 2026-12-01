import * as matchers from 'vitest-axe/matchers'
import type { AxeMatchers } from 'vitest-axe/matchers'

import { beforeAll, expect } from 'vitest'
import { configureAxe } from 'vitest-axe'
import { preloadOverlayContent } from '../utils/overlays'

declare module 'vitest' {
  export interface Assertion extends AxeMatchers {}
  export interface AsymmetricMatchersContaining extends AxeMatchers {}
}

// UI SDK popups render through the Popover API and wait on animations, which the test DOM lacks.
// These stubs only let a popup render, they don't exercise native popup or animation behavior.
HTMLElement.prototype.showPopover ??= function () {}
HTMLElement.prototype.hidePopover ??= function () {}
Element.prototype.getAnimations ??= () => []
document.head.append(
  Object.assign(document.createElement('style'), {
    textContent: '[popover] { display: block !important }'
  })
)

configureAxe({
  globalOptions: {
    rules: [{
      // Disable region rule as it doesn't work well with components rendered in isolation.
      id: 'region',
      enabled: false
    }]
  }
})

expect.extend(matchers)

beforeAll(preloadOverlayContent)
