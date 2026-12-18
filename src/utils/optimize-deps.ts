import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { dirname, join } from 'pathe'

const PACKAGE = '@nuxt/ui'

// The UI SDK packages our runtime imports. The app doesn't depend on them, we do.
const DEPENDENCIES = ['@ui-sdk/core', '@ui-sdk/vue']

// Entries that don't run in the browser, or aren't JavaScript
const SKIPPED_ENTRIES = new Set(['./package.json', './nuxt', './testing'])

// Where Vite finds a package from a directory: the first `node_modules` that has it, walking up
function findPackageDir(name: string, from: string): string | undefined {
  let dir = from
  while (true) {
    const candidate = join(dir, 'node_modules', name)
    if (existsSync(join(candidate, 'package.json'))) {
      return realpathSync(candidate)
    }
    const parent = dirname(dir)
    if (parent === dir) {
      return
    }
    dir = parent
  }
}

function getEntries(packageDir: string): string[] {
  const { exports } = JSON.parse(readFileSync(join(packageDir, 'package.json'), 'utf-8')) as { exports?: Record<string, unknown> }

  return Object.keys(exports ?? {}).filter(key => !SKIPPED_ENTRIES.has(key) && !key.includes('*') && !key.endsWith('.css'))
}

/**
 * The `optimizeDeps.include` ids that pre-bundle every UI SDK entry, so the app and `@ui-sdk/vue` share one copy of the core
 * (a second copy hides components from the agent bridge), and the entries only auto-imported code reaches are known from the start.
 *
 * Vite resolves these ids from the app root, where pnpm doesn't put our dependencies.
 * The nested form `@nuxt/ui > @ui-sdk/core` resolves them from `@nuxt/ui` instead. Vite doesn't expand globs in it,
 * so every entry is listed, read from the copy that `runtimeDir` resolves.
 */
export function getOptimizeDepsInclude(runtimeDir: string, root: string): string[] {
  const ui = findPackageDir(PACKAGE, root)

  return DEPENDENCIES.flatMap((name) => {
    const own = findPackageDir(name, runtimeDir)
    if (!own) {
      return []
    }

    // An app that only reaches `@nuxt/ui` through a layer: a plain id still works when the package is hoisted
    const prefix = ui ? `${PACKAGE} > ` : findPackageDir(name, root) ? '' : undefined
    if (prefix === undefined) {
      return []
    }

    return getEntries(own).map(entry => `${prefix}${join(name, entry)}`)
  })
}
