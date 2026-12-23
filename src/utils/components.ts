import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { consola } from 'consola'
import { dirname, join, normalize, resolve } from 'pathe'
import { globSync } from 'tinyglobby'
import { kebabCase, pascalCase } from 'scule'
import { resolvePathSync } from 'mlly'

/**
 * Pattern to match:
 * - <UButton in templates
 * - <u-button in templates (kebab-case, mandatory for in-DOM templates)
 * - UButton in script (imports, usage)
 * - <LazyUButton / <lazy-u-button (lazy components)
 * - LazyUButton in script
 * - 'u-button' as a whole string, like `resolveComponent('u-button')`
 * - u-button in Pug templates, with `pug`: at the start of a line, after `: `
 *   (block expansion) or in `#[...]` (tag interpolation). Only for `.vue` files,
 *   where Pug templates live: in Markdown or scripts those positions would match
 *   indented code and comments.
 *
 * The kebab form only matches in tag position or as a whole string: bare kebab
 * identifiers in scripts and prose would match far too much ordinary text.
 */
function createComponentPattern(prefix: string, pug = false): RegExp {
  // The prefix is user-configured, so it can carry regex metacharacters.
  const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const kebabPrefix = kebabCase(prefix).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  const kebabStart = pug ? `(?:<|['"\`]|#\\[|^[ \\t]*|:[ \\t]+)` : `(?:<|['"\`])`
  const kebabEnd = pug ? `(?=[\\s/>'"\`(.#:\\]]|$)` : `(?=[\\s/>'"\`])`

  return new RegExp(`<(?:Lazy)?${escapedPrefix}([A-Z][a-zA-Z]+)|${kebabStart}(?:lazy-)?${kebabPrefix}-([a-z][a-z0-9-]*)${kebabEnd}|\\b(?:Lazy)?${escapedPrefix}([A-Z][a-zA-Z]+)\\b`, 'gm')
}

/**
 * Pattern to match the MDC syntax of Markdown content, block and inline:
 * `::u-callout`, `:u-badge{label="New"}`. Nuxt Content resolves these to the
 * prefixed component.
 */
function createMdcPattern(prefix: string): RegExp {
  const kebabPrefix = kebabCase(prefix).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  return new RegExp(`(?<![\\w-]):+${kebabPrefix}-([a-z][a-z0-9-]*)`, 'g')
}

/**
 * Pattern to match a component imported from its file, for apps that don't
 * register them: `import Button from '@nuxt/ui/components/Button.vue'`, or
 * `#ui/components/prose/Callout.vue` in Nuxt, subdirectories included
 * (`color-mode/ColorModeButton.vue`, `prose/callout/Note.vue`).
 */
const IMPORT_PATTERN = /(?:@nuxt\/ui|#ui)\/(?:runtime\/)?components\/(prose\/)?(?:[a-z-]+\/)*([A-Z]\w+)\.vue/g

/** Pattern to match the prose barrel passed to a Markdown renderer: `@nuxt/ui/components/prose`. */
const PROSE_PATTERN = /(?:@nuxt\/ui|#ui)\/(?:runtime\/)?components\/prose['"`/]/

/**
 * Pattern to match a prose component by name: a `Prose*` tag or identifier, lazy or not,
 * so an aliased `#components` import counts, or a kebab-case name in a tag, a string
 * (`resolveComponent('prose-callout')`) or a Pug line. Names that aren't prose components,
 * like `ProseMirror` or a `prose-sm` class, are dropped against the component files.
 */
// Kebab names start where a tag or a string does, Pug positions included in Vue files. A `class` value and a `prose-code:` variant are not names.
const PROSE_NAME_PATTERN = /\b(?:Lazy)?Prose([A-Z]\w*)|(?:<|(?<!class\s*=\s*)['"`])(?:lazy-)?prose-([a-z][a-z0-9-]*)(?=[\s/>'"`]|:(?!\S))/g
const VUE_PROSE_NAME_PATTERN = /\b(?:Lazy)?Prose([A-Z]\w*)|(?:<|(?<!class\s*=\s*)['"`]|#\[|^[ \t]*|:[ \t]+)(?:lazy-)?prose-([a-z][a-z0-9-]*)(?=[\s/>'"`(.#\]]|:(?!\S)|$)/gm

/**
 * Pattern to match a theme imported to style a component of the app's own:
 * `import theme from '#build/ui/button'`, `#ui/theme/button` or
 * `@nuxt/ui/runtime/theme/button`. The parts of a component carry its theme too:
 * `#ui/parts/tabs`, `@nuxt/ui/runtime/parts/tabs`.
 */
const THEME_IMPORT_PATTERN = /(?:#build\/ui|(?:@nuxt\/ui|#ui)\/(?:runtime\/)?(?:theme|parts))\/(prose\/)?(?:content\/)?([a-z][a-z0-9-]*)(?![\w-])/g

/**
 * Pattern to match the parts of a component, imported from its own path: `@nuxt/ui/tabs`.
 * Only the names of components count, so `@nuxt/ui/vite` or `@nuxt/ui/utils` match nothing.
 */
const PARTS_PACKAGE_PATTERN = /@nuxt\/ui\/([a-z][a-z0-9-]*)(?=['"`])/g

/**
 * The component name a pattern match refers to, normalised to prefix-less
 * PascalCase (`match[2]` is the kebab-case tag capture).
 */
function getMatchedComponent(match: RegExpMatchArray): string | undefined {
  if (match[2]) {
    return pascalCase(match[2])
  }

  return match[1] || match[3]
}

/**
 * A component built from its parts (`import { DialogClose } from '../parts/dialog'`) uses the
 * components its parts module imports, like the Button of a close part. Returns the source of
 * the component followed by the source of each parts module it imports.
 */
const PARTS_IMPORT_PATTERN = /from\s+['"](\.\.\/parts\/[a-z][a-z0-9-]*)['"]/g

/**
 * A theme a component styles itself with, like the `checkbox` theme CheckboxGroup gives its items
 * without rendering a Checkbox: its classes have to reach the CSS like a component's.
 */
const OWN_THEME_IMPORT_PATTERN = /from\s+['"](?:\.\.\/)+theme\/(?:content\/)?((?:prose\/)?[a-z][a-z0-9-]*)(?:\.[mc]?[jt]s)?['"]/g

async function withParts(componentFile: string, content: string): Promise<string> {
  let source = content
  for (const match of content.matchAll(PARTS_IMPORT_PATTERN)) {
    const base = resolve(dirname(componentFile), match[1]!)
    // `.ts` in the repository, `.js` in the published build
    const file = ['.ts', '.js', '.mjs'].map(extension => base + extension).find(candidate => existsSync(candidate))
    if (file) {
      source += `\n${await readFile(file, 'utf-8')}`
    }
  }
  return source
}

/**
 * Build a dependency graph of components by scanning their source files.
 *
 * Nuxt UI's own components always reference each other with the `U` prefix,
 * regardless of the user-configured prefix, so the graph pattern is fixed. The
 * user prefix only applies to the app scan in `detectUsedComponents`.
 */
async function buildComponentDependencyGraph(componentDir: string): Promise<Map<string, Set<string>>> {
  const dependencyGraph = new Map<string, Set<string>>()
  const componentPattern = createComponentPattern('U')

  const componentFiles = globSync(['**/*.vue'], {
    cwd: componentDir,
    absolute: true,
    // Prose components share file basenames with nine regular components
    // (`prose/Tabs.vue` vs `Tabs.vue`), so they get their own `Prose` keys below
    ignore: ['prose/**']
  })
  const proseFiles = globSync(['prose/**/*.vue'], { cwd: componentDir, absolute: true })

  const nameOf = (file: string) => pascalCase(file.split('/').pop()!.replace('.vue', ''))

  // The pattern also matches ordinary identifiers (`URL` -> `RL`), so an edge
  // only counts when it points at a real component file.
  const componentNames = new Set(componentFiles.map(nameOf))
  const byThemeFile = new Map([
    ...componentFiles.map(file => [kebabCase(nameOf(file)), nameOf(file)] as const),
    ...proseFiles.map(file => [`prose/${kebabCase(nameOf(file))}`, `Prose${nameOf(file)}`] as const)
  ])

  for (const componentFile of [...componentFiles, ...proseFiles]) {
    try {
      const content = await withParts(componentFile, await readFile(componentFile, 'utf-8'))
      const componentName = proseFiles.includes(componentFile) ? `Prose${nameOf(componentFile)}` : nameOf(componentFile)
      const dependencies = new Set<string>()

      const matches = content.matchAll(componentPattern)
      for (const match of matches) {
        const depName = getMatchedComponent(match)
        if (depName && depName !== componentName && componentNames.has(depName)) {
          dependencies.add(depName)
        }
      }

      for (const match of content.matchAll(OWN_THEME_IMPORT_PATTERN)) {
        const depName = byThemeFile.get(match[1]!)
        if (depName && depName !== componentName) {
          dependencies.add(depName)
        }
      }

      dependencyGraph.set(componentName, dependencies)
    } catch {
      // Ignore files that can't be read
    }
  }

  return dependencyGraph
}

/**
 * Recursively resolve all dependencies for a component
 */
function resolveComponentDependencies(
  component: string,
  dependencyGraph: Map<string, Set<string>>,
  resolved: Set<string> = new Set()
): Set<string> {
  if (resolved.has(component)) {
    return resolved
  }

  resolved.add(component)
  const dependencies = dependencyGraph.get(component)

  if (dependencies) {
    for (const dep of dependencies) {
      resolveComponentDependencies(dep, dependencyGraph, resolved)
    }
  }

  return resolved
}

/**
 * Resolve additional directories component detection should scan besides the root:
 * packages from `scanPackages` (they live in `node_modules`, which the root scan
 * skips) and user component dirs pointing outside the root.
 */
export function resolveExtraScanDirs(root: string, scanPackages?: string[], componentDirs?: string | string[]): string[] {
  const dirs = new Set<string>()

  for (const pkg of scanPackages || []) {
    try {
      // `<pkg>/package.json` resolves to the package root in every layout,
      // including pnpm's `.pnpm` store and workspace links (whose entry files
      // resolve to a realpath outside `node_modules`, where an entry-based
      // lookup would land on the build output directory instead).
      dirs.add(dirname(normalize(resolvePathSync(`${pkg}/package.json`, { url: join(root, '_index.mjs') }))))
    } catch {
      try {
        // Fallback for packages whose `exports` don't expose `./package.json`:
        // resolve the entry and slice at the last `node_modules/<pkg>/`.
        const entry = normalize(resolvePathSync(pkg, { url: join(root, '_index.mjs') }))
        const marker = `node_modules/${pkg}`
        const index = entry.lastIndexOf(`${marker}/`)
        dirs.add(index === -1 ? dirname(entry) : entry.slice(0, index + marker.length))
      } catch {
        consola.warn(`Nuxt UI could not resolve \`${pkg}\` from \`scanPackages\`: it will not be scanned for component detection`)
      }
    }
  }

  const rootDir = normalize(root)
  const userDirs = Array.isArray(componentDirs) ? componentDirs : componentDirs ? [componentDirs] : []
  for (const dir of userDirs) {
    // `dirs` entries can be globs: scan from the static prefix.
    const resolved = resolve(root, dir.split(/[*{]/)[0]!)
    // Dirs inside the root are already covered by the root scan.
    if (resolved !== rootDir && !resolved.startsWith(`${rootDir}/`) && existsSync(resolved)) {
      dirs.add(resolved)
    }
  }

  return [...dirs]
}

/**
 * Detect components used in the project by scanning source files
 */
export async function detectUsedComponents(
  dirs: string[],
  prefix: string,
  componentDir: string,
  includeComponents?: string[],
  { prose = false, files = [], packages = [], components = [], warn = true }: {
    /** Markdown renders prose components without a trace in the code, like with `@nuxt/content`, so they are always included. */
    prose?: boolean
    /** Files to scan besides the dirs, like components registered from elsewhere. */
    files?: string[]
    /** `scanPackages` directories, scanned with their build output. */
    packages?: string[]
    /** Prefix-less names found without scanning, like the components `@nuxt/content` renders. */
    components?: string[]
    /** Warn about unknown `includeComponents` names. */
    warn?: boolean
  } = {}
): Promise<Set<string> | undefined> {
  const detectedComponents = new Set<string>()
  // Theme files by path (`page-cta`, `prose/callout`), matched to a component
  // once the graph is built, since their kebab-case name loses acronyms (`PageCTA`)
  const themeImports = new Set<string>()

  // Add manually specified components
  if (includeComponents && includeComponents.length > 0) {
    for (const component of includeComponents) {
      detectedComponents.add(component)
    }
  }

  for (const component of components) {
    detectedComponents.add(component)
  }

  const componentPattern = createComponentPattern(prefix)
  const vuePattern = createComponentPattern(prefix, true)
  const mdcPattern = createMdcPattern(prefix)
  let usesProse = prose

  const scan = (file: string, content: string) => {
    for (const match of content.matchAll(file.endsWith('.vue') ? vuePattern : componentPattern)) {
      const componentName = getMatchedComponent(match)
      if (componentName) {
        detectedComponents.add(componentName)
      }
    }
    for (const match of content.matchAll(IMPORT_PATTERN)) {
      detectedComponents.add(match[1] ? `Prose${match[2]}` : match[2]!)
    }
    if (!usesProse && PROSE_PATTERN.test(content)) {
      usesProse = true
    }
    for (const match of content.matchAll(file.endsWith('.vue') ? VUE_PROSE_NAME_PATTERN : PROSE_NAME_PATTERN)) {
      detectedComponents.add(`Prose${match[1] ?? pascalCase(match[2]!)}`)
    }
    for (const match of content.matchAll(THEME_IMPORT_PATTERN)) {
      themeImports.add(`${match[1] ?? ''}${match[2]}`)
    }
    // Names that aren't components are dropped with the rest, once the scan is over
    for (const match of content.matchAll(PARTS_PACKAGE_PATTERN)) {
      detectedComponents.add(pascalCase(match[1]!))
    }
    if (file.endsWith('.md')) {
      for (const match of content.matchAll(mdcPattern)) {
        detectedComponents.add(pascalCase(match[1]!))
      }
    }
  }

  // Scan all source files for component usage across all layers
  for (const dir of [...dirs, ...packages]) {
    // `scanPackages` directories ship their code in `dist/` (and as
    // `.mjs`/`.cjs`), so the build-output ignores only apply to project dirs.
    // A workspace package resolves to its real path, outside `node_modules`.
    const isPackageDir = packages.includes(dir) || normalize(dir).includes('node_modules/')

    const appFiles = globSync(['**/*.{vue,ts,mts,js,mjs,cjs,tsx,jsx,md,html}'], {
      cwd: dir,
      // `**/` prefixes so nested dirs are skipped too: the Vue integration
      // scans the whole Vite root, not just Nuxt layer `app/` directories.
      // Declaration files can't render components, and the generated
      // `components.d.ts` declares every component ever rendered, which would
      // keep anything used once detected forever.
      ignore: isPackageDir
        ? ['**/node_modules/**', '**/*.d.ts']
        : ['**/node_modules/**', '**/.nuxt/**', '**/dist/**', '**/*.d.ts']
    })

    for (const file of appFiles) {
      try {
        scan(file, await readFile(join(dir, file), 'utf-8'))
      } catch {
        // Ignore files that can't be read
      }
    }
  }

  for (const file of files) {
    try {
      scan(file, await readFile(file, 'utf-8'))
    } catch {
      // Ignore files that can't be read
    }
  }

  // Nothing found in the app keeps every theme, prose or not
  if (detectedComponents.size === 0 && themeImports.size === 0 && !usesProse) {
    return undefined
  }

  // Build dependency graph of components
  const dependencyGraph = await buildComponentDependencyGraph(componentDir)

  const byThemeFile = new Map([...dependencyGraph.keys()].map(name => [name.startsWith('Prose') ? `prose/${kebabCase(name.slice('Prose'.length))}` : kebabCase(name), name]))
  for (const file of themeImports) {
    const component = byThemeFile.get(file)
    if (component) {
      detectedComponents.add(component)
    }
  }

  // Markdown can render any prose component, so using one brings them all
  if (usesProse || [...detectedComponents].some(component => component.startsWith('Prose') && dependencyGraph.has(component))) {
    for (const component of dependencyGraph.keys()) {
      if (component.startsWith('Prose')) {
        detectedComponents.add(component)
      }
    }
  }

  // The pattern also matches ordinary identifiers (`URL` -> `RL`, `UUID` ->
  // `UID`), and `includeComponents` names arrive unvalidated: filter against
  // the real component files so junk can't defeat the include-everything
  // fallback below (blanking every theme in the Vue integration), and so a
  // typo in `componentDetection: [...]` surfaces instead of silently doing
  // nothing.
  const unknownComponents = includeComponents?.filter(component => !dependencyGraph.has(component))
  if (warn && unknownComponents?.length) {
    consola.warn(`Nuxt UI \`componentDetection\` includes unknown components: ${unknownComponents.join(', ')}`)
  }

  const validComponents = Array.from(detectedComponents).filter(component => dependencyGraph.has(component))
  if (validComponents.length === 0) {
    return undefined
  }

  // Resolve all dependencies for detected components
  const allComponents = new Set<string>()
  for (const component of validComponents) {
    resolveComponentDependencies(component, dependencyGraph, allComponents)
  }

  return allComponents
}
