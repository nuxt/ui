// Generates every class of the library with Tailwind CSS and with UnoCSS, and
// compares what each does in Chromium: conditions, selector and computed values.
// A class UnoCSS reads but writes wrong shows up here, where a coverage list misses it.
//
// A difference is fixed in `src/runtime/css/unocss.ts`, or listed in `known` with the
// reason once you checked that it renders the same.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'
import { chromium } from 'playwright-core'
import { glob } from 'tinyglobby'
import { cn } from 'cn'
import { createGenerator, toEscapedSelector } from 'unocss'
import { __unstable__loadDesignSystem, compile } from 'tailwindcss'

const root = fileURLToPath(new URL('..', import.meta.url))
const require = createRequire(import.meta.url)
const jiti = createJiti(import.meta.url)
const { parseTokens, presetNuxtUI } = await jiti.import('../src/runtime/css/unocss.ts')
const { getPrefixedBase } = await jiti.import('../src/utils/theme.ts')
const { applyUnoPrefix } = await jiti.import('../src/utils/unocss.ts')

// `pnpm run test:css tw` compares them with a class prefix
const prefix = process.argv[2]
const css = resolve(root, 'src/runtime/css')
const entry = `@import "tailwindcss" theme(static)${prefix ? ` prefix(${prefix})` : ''};\n@import "${css}/index.css";`
const loadStylesheet = async (id, base) => {
  const path = id === 'tailwindcss' ? require.resolve('tailwindcss/index.css') : resolve(base, id)
  return { path, base: dirname(path), content: id.startsWith('#build') ? prefix && id === '#build/ui.base.css' ? getPrefixedBase(readFileSync(resolve(css, 'accent.css'), 'utf8'), prefix) : '' : readFileSync(path, 'utf8') }
}
const options = { base: root, loadStylesheet, loadModule: async () => ({ base: root, module: () => {} }) }

const files = await glob('src/runtime/{components,theme,vue}/**/*.{vue,ts}', { cwd: root, absolute: true })
// Without the safelist, which would come with every class
const uno = await createGenerator({ presets: presetNuxtUI().map(preset => ({ ...preset, safelist: [] })) })
if (prefix) applyUnoPrefix(uno.config, prefix, () => false)
const candidates = new Set()
for (const file of files) {
  for (const word of readFileSync(file, 'utf8').split(/[\s'"`;]+/)) candidates.add(word.replace(/^[({]+|[,)}]+$/g, '')).add(word)
}
// The semantic utilities an app writes itself, with each way to set an opacity
const tokens = parseTokens(readFileSync(resolve(css, 'tokens.css'), 'utf8'))
const NAMESPACES = { 'text': 'text-color', 'bg': 'background-color', 'bg-opaque': 'background-color', 'from': 'background-color', 'via': 'background-color', 'to': 'background-color', 'border': 'border-color', 'border-t': 'border-color', 'border-s': 'border-color', 'border-x': 'border-color', 'border-bs': 'border-color', 'ring': 'ring-color', 'inset-ring': 'ring-color', 'ring-offset': 'ring-offset-color', 'divide': 'divide-color', 'outline': 'outline-color', 'stroke': 'stroke', 'fill': 'fill' }
for (const [utility, namespace] of Object.entries(NAMESPACES)) {
  for (const name of Object.keys(tokens[namespace] ?? {})) {
    for (const opacity of ['', '/50', '/12.5', '/[0.5]']) candidates.add(`${utility}-${name}${opacity}`)
  }
}
for (const name of ['divide-x-2', 'divide-x-[3px]']) candidates.add(name)
const design = await __unstable__loadDesignSystem(entry, options)
const list = [...candidates].filter(Boolean).map(name => prefix ? `${prefix}:${name}` : name)
const tailwind = Object.fromEntries(design.candidatesToCss(list).flatMap((rule, i) => rule ? [[list[i], rule]] : []))
const classes = Object.keys(tailwind)

const base = { tailwind: (await compile(entry, options)).build(classes), unocss: (await uno.generate(new Set(classes))).getLayers(['properties', 'theme', 'base']) }
const pairs = []
const missing = []
for (const name of classes) {
  const { css, matched } = await uno.generate(new Set([name]), { preflights: false })
  if (matched.size) pairs.push([name, tailwind[name], css])
  else missing.push(name)
}

// The Chrome of the machine, which GitHub's runners come with, or the browser at `CHROME_PATH`
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' })
const read = async (base, rules) => {
  const page = await browser.newPage()
  await page.setContent(`<style>${base}</style><div id="parent"><div id="probe"></div></div>`)
  const result = await page.evaluate((rules) => {
    const probe = document.getElementById('probe')
    // A variable a component sets on a parent: without a value, both sides are invalid and look equal
    const root = getComputedStyle(document.documentElement)
    for (const [, name] of rules.flatMap(rule => [...rule[0].matchAll(/var\((--ui-(?:control|field)-[\w-]+)/g), ...rule[0].matchAll(/\((--ui-(?:control|field)-[\w-]+)/g)])) {
      if (!root.getPropertyValue(name)) probe.parentElement.style.setProperty(name, '7px')
    }
    probe.parentElement.style.setProperty('--ui-accent', 'var(--ui-primary)')
    const canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })
    const COLOR = /(?:oklch|oklab|color|rgba?|lab|hsla?|color-mix)\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/g
    const memo = {}
    // The same condition or selector, written another way
    const condition = value => value.replace(/\(min-width: ([^)]+)\)/, '(width >= $1)').replace(/\(max-width: calc\(([^)]+) - 0\.1px\)\)/, '(width < $1)')
    const select = (value) => {
      let previous
      do {
        previous = value
        value = value.replace(/:is\(&\)/g, '&').replace(/:where\(&\)/g, '&').replace(/^&:is\((.+) \*\)$/, ':is($1 &)').replace(/^(&(?:[^\s:]|:(?!is\(:where\())*):is\((:where\(\.(?:[\w-]+\\:)?(?:group|peer).+?) \*\)$/, ':is($2 $1)').replace(/:has\(:is\((.+)\)\)$/, ':has($1)').replace(/:is\(& \*\):is\((.+)\)$/, ':is(& *)$1')
      } while (value !== previous)
      return value
    }
    const color = value => memo[value] ??= CSS.supports('color', value) ? (canvas.clearRect(0, 0, 1, 1), canvas.fillStyle = value, canvas.fillRect(0, 0, 1, 1), `#${[...canvas.getImageData(0, 0, 1, 1).data].map(x => Math.round(x / 6)).join('_')}`) : value
    const clean = value => value.replace(COLOR, color).replace(/-?\d*\.\d+/g, n => String(+(+n).toFixed(1))).replace(/\s*([,()/*])\s*/g, '$1').replace(/\s+/g, ' ').replace(/currentColor/g, 'currentcolor').trim()
    return rules.map(([name, css]) => {
      const style = document.head.appendChild(document.createElement('style'))
      style.textContent = css
      const escaped = `.${CSS.escape(name)}`
      const found = {}
      const raw = {}
      const walk = (list, conditions, selector) => {
        for (const rule of list) {
          if (rule instanceof CSSPropertyRule || rule instanceof CSSKeyframesRule || rule instanceof CSSLayerStatementRule) continue
          let next = conditions
          let current = selector
          if (rule.selectorText) {
            const own = rule.selectorText.replaceAll(escaped, '&')
            current = selector ? own.includes('&') ? own.replaceAll('&', selector) : `${selector} ${own}` : own
          } else if (rule.conditionText !== undefined) next = [...conditions, `${rule.constructor.name.slice(3, -4)} ${rule.conditionText}`]
          if (rule.style?.length) {
            probe.style.cssText = rule.style.cssText
            const computed = getComputedStyle(probe)
            const key = [...next.filter(c => !/^Supports \(color: color-mix/.test(c)).map(condition).sort(), select(current)].join(' | ')
            for (const property of rule.style) {
              (raw[key] ??= {})[property] = rule.style.getPropertyValue(property).trim()
              let value = computed.getPropertyValue(property).trim()
              // A variable keeps its text: resolve the ones holding a length, `calc(1/2 * 100%)` or `50%`
              if (property.startsWith('--') && value && CSS.supports('margin-left', value)) {
                probe.style.setProperty('margin-left', value)
                value = computed.marginLeft
                probe.style.cssText = rule.style.cssText
              }
              (found[key] ??= {})[property] = clean(value) + (rule.style.getPropertyPriority(property) ? '!' : '')
            }
            probe.style.cssText = ''
          }
          if (rule.cssRules?.length) walk(rule.cssRules, next, current)
        }
      }
      walk(style.sheet.cssRules, [], '')
      style.remove()
      return { found, raw }
    })
  }, rules)
  await page.close()
  return result
}
const [readA, readB] = await Promise.all([read(base.tailwind, pairs.map(p => [p[0], p[1]])), read(base.unocss, pairs.map(p => [p[0], p[2]]))])
await browser.close()
const [a, b] = [readA, readB].map(list => list.map(item => item.found))
const raw = Object.fromEntries(pairs.map(([name], i) => [name, { tailwind: readA[i].raw, unocss: readB[i].raw }]))

// The same result reached another way
const harmless = (property, tailwind, unocss) =>
  // Already `solid` from the reset, or read by utilities `presetWind4` writes in full
  (/border-[\w-]+-style$|--tw-(?:scale-z|font-weight|outline-style)$/.test(property) && (!unocss || !tailwind))
  // Spelled `clip` in one and `clip-path` in the other
  || /^clip(?:-path)?$/.test(property)
  // `--un-gradient-*` ignores `variablePrefix`, and gradients don't transition their stops
  || (property.endsWith('transition-property') && tailwind?.replaceAll('--tw-', '--un-').startsWith(unocss?.replaceAll('--tw-', '--un-').split(',').slice(0, 7).join(',')))

// The parts of a selector, whatever their order and the `:is()` around them. `:has()` stays
// as it is, and `>` and `+` stay with what follows them.
const parts = value => (value.replace(/:(?:is|where)(?=\()/g, '').match(/:has\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|[>+]\s*[^\s()]+|\[[^\]]*\]|[.:][\w\\/-]+|&|~/g) ?? []).sort().join(' ')
const reordered = (tailwind, unocss) => parts(tailwind) === parts(unocss)

const EMOJI_FONTS = '"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji"'
const SYSTEM_FONTS = {
  tailwind: `-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue","Noto Sans",Arial,sans-serif,${EMOJI_FONTS}`,
  unocss: `ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",sans-serif,${EMOJI_FONTS}`
}

// Differences read one by one that render the same, and why: the classes, then the values and
// the selectors that can differ. Anything else about these classes still fails.
const known = [
  {
    // `presetWind4` writes one gradient, Tailwind CSS a second one behind `@supports`
    classes: /bg-linear-to-/,
    values: /(?:^|\{ )(?:--tw-gradient-position: to \w+ → undefined|background-image: (?:none → undefined|undefined → none)|content: (?:"" → undefined|undefined → ""))$/,
    selectors: (tailwind, unocss) => /^Supports \(background-image: linear-gradient\(in lab, red, red\)\) \|/.test(tailwind) && !unocss
  },
  {
    // `presetWind4` leaves out the old `::-webkit-details-marker`, and joins the selectors
    classes: /marker:|selection:/,
    selectors: (tailwind, unocss) => tailwind.split(' , ').filter(key => !key.endsWith('::-webkit-details-marker')).join(', ') === unocss
  },
  // Chained peers are siblings in any order, and `group-has-*` gets one more class of specificity
  { classes: /peer-(?:not-)?data-.*peer-|^group-has-|^rtl:group-active:|not-group-data-|^dark:\*\*:|scroll-shadow-x$/, selectors: reordered },
  // The same value spelled another way, or a default the reset sets
  { classes: /transition-none$/, values: /^transition-(?:behavior: undefined → normal|duration: undefined → 0s|delay: undefined → 0s|timing-function: undefined → ease)$/ },
  { classes: /duration-0$/, values: /^--tw-duration: 0ms → 0s$/ },
  // Each step of the keyframes has its own timing function
  { classes: /animate-bounce$/, values: /^animation-timing-function: ease → linear$/ },
  // The default stack of each engine, both start with the font of the system. Chrome on macOS
  // reads `BlinkMacSystemFont` back as `"system-ui"`
  { classes: /^font-(?:heading|sans)$/, values: new RegExp(`^font-family: ${SYSTEM_FONTS.tailwind} → ${SYSTEM_FONTS.unocss}$`.replaceAll('BlinkMacSystemFont', '(?:BlinkMacSystemFont|"system-ui")')) },
  { classes: /shadow-none$/, values: /^--tw-shadow: 0 0 #0000 → 0 0 #0_0_0_0$/ },
  { classes: /^ring-white$/, values: /^--tw-ring-color: #fff → #43_43_43_43$/ },
  // Tailwind CSS writes `scale` with the value, `presetWind4` through its variables
  { classes: /^(?:lg:)?scale-\[/, values: /^--tw-scale-[xy]: undefined → / }
]

const selectors = []
const values = []
pairs.forEach(([name], i) => {
  const allowed = known.filter(({ classes }) => classes.test(prefix ? name.slice(prefix.length + 1) : name))
  const [ka, kb] = [Object.keys(a[i]).sort(), Object.keys(b[i]).sort()]
  const [onlyA, onlyB] = [ka.filter(k => !kb.includes(k)).join(' , '), kb.filter(k => !ka.includes(k)).join(' , ')]
  if ((onlyA || onlyB) && !allowed.some(({ selectors }) => selectors?.(onlyA, onlyB))) selectors.push([name, onlyA, onlyB])
  const flat = (r, other) => Object.fromEntries(Object.entries(r).flatMap(([key, style]) => Object.entries(style).map(([p, v]) => [Object.keys(r).length > 1 && key in other ? `${key} { ${p}` : p, v])))
  const [va, vb] = [flat(a[i], b[i]), flat(b[i], a[i])]
  const diff = [...new Set([...Object.keys(va), ...Object.keys(vb)])].filter(p => va[p] !== vb[p] && !harmless(p, va[p], vb[p])).map(p => `${p}: ${va[p]} → ${vb[p]}`).filter(line => !allowed.some(({ values }) => values?.test(line)))
  if (diff.length) values.push([name, diff])
})
// Two classes of a slot that set the same property: the same one has to win in both.
// Compares specificity first, then the order of the rules in the stylesheet.
const themes = [await jiti.import('../src/runtime/theme/index.ts'), await jiti.import('../src/runtime/theme/prose/index.ts')].flatMap(m => Object.entries(m)).filter(([, theme]) => theme?.slots)
const all = (await uno.generate(new Set(classes), { preflights: false })).css
const rank = {
  tailwind: Object.fromEntries(design.getClassOrder(classes)),
  unocss: Object.fromEntries(classes.map((name) => {
    const selector = toEscapedSelector(name)
    let index = all.indexOf(selector)
    while (index !== -1 && /[\w\\-]/.test(all[index + selector.length] ?? '')) index = all.indexOf(selector, index + 1)
    return [name, index]
  }))
}
const specificity = (key) => {
  let selector = key.split(' | ').at(-1)
  for (let start = selector.indexOf(':where('); start !== -1; start = selector.indexOf(':where(')) {
    let end = start + 7
    for (let depth = 1; depth; end++) depth += selector[end] === '(' ? 1 : selector[end] === ')' ? -1 : 0
    selector = selector.slice(0, start) + selector.slice(end)
  }
  // Classes, attributes and pseudo-classes, then types and pseudo-elements
  const bare = selector.replace(/\[[^\]]*\]/g, '[]')
  return (bare.match(/&|\.[a-z]|\[|(?<!:):(?!is\(|not\(|has\()[a-z]/g) ?? []).length + (bare.match(/(?<![\w:.&-])[a-z][a-z0-9]*(?![\w(-])/g) ?? []).length / 100
}
// What the rule styles: the element itself, a pseudo-element or a descendant
const target = key => key.split(' | ').at(-1).replace(/:is\((?:[^()]|\((?:[^()]|\([^()]*\))*\))* &\)/g, '&').replace(/&(?:\[[^\]]*\]|:[\w-]+(?:\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))?)*/g, '&')
const info = Object.fromEntries(pairs.map(([name], i) => [name, { tailwind: a[i], unocss: b[i] }]))
const winner = (engine, x, y) => {
  const [rx, ry] = [Object.entries(info[x][engine]), Object.entries(info[y][engine])]
  const results = new Set()
  for (const [kx, sx] of rx) for (const [ky, sy] of ry) {
    if (target(kx) !== target(ky)) continue
    const shared = Object.keys(sx).filter(p => !p.startsWith('--tw-') && p in sy && sx[p] !== sy[p])
    // Both write a composition of variables, or the winner reads the variable the other sets
    const [wx, wy] = [raw[x][engine][kx], raw[y][engine][ky]]
    const reads = (property, one, other) => Object.keys(other).some(name => name.startsWith('--tw-') && one[property].startsWith(`var(${name}`))
    for (const property of shared.filter(p => wx[p] !== wy[p] && !reads(p, wx, wy) && !reads(p, wy, wx))) {
      const important = sx[property].endsWith('!') - sy[property].endsWith('!')
      results.add(`${property}: ${(important || specificity(kx) - specificity(ky) || (rank[engine][x] > rank[engine][y] ? 1 : -1)) > 0 ? x : y}`)
    }
  }
  return [...results].sort()
}
const order = new Map()
for (const [component, theme] of themes) {
  for (const slot of Object.keys(theme.slots)) {
    const split = value => typeof value === 'string' ? value.split(/\s+/).filter(Boolean) : Array.isArray(value) ? value.flatMap(split) : []
    const entries = [...split(theme.slots[slot]).map(name => [name])]
    for (const [variant, values] of Object.entries(theme.variants ?? {})) for (const [value, slots] of Object.entries(values ?? {})) entries.push(...split(slots?.[slot]).map(name => [name, variant, value]))
    for (const compound of [theme.compoundVariants ?? []].flat(Infinity)) entries.push(...split(compound.class?.[slot]).map(name => [name]))
    for (const [i, [x, vx, valueX]] of entries.entries()) for (const [y, vy, valueY] of entries.slice(i + 1)) {
      if (x === y || !info[x] || !info[y] || (vx && vx === vy && valueX !== valueY) || order.has(`${x} ${y}`)) continue
      const tailwindWinner = winner('tailwind', x, y)
      if (!tailwindWinner.length || cn(x, y).split(' ').length < 2) continue
      const unocssWinner = winner('unocss', x, y).filter(w => !tailwindWinner.includes(w) && tailwindWinner.some(t => t.split(': ')[0] === w.split(': ')[0]))
      if (unocssWinner.length) order.set(`${x} ${y}`, [`${component}.${slot}`, x, y, unocssWinner])
    }
  }
}

const report = (title, lines) => {
  if (lines.length) console.log(`\n${title} (${lines.length})\n${lines.map(line => `  ${line}`).join('\n')}`)
}
report('Not generated by UnoCSS', missing)
report('Other values, Tailwind CSS → UnoCSS', values.map(([name, diff]) => `${name}  ${diff.join(' ; ')}`))
report('Other conditions or selectors, Tailwind CSS → UnoCSS', selectors.map(([name, tailwind, unocss]) => `${name}  ${tailwind} → ${unocss}`))
report('Conflicts won by another class with UnoCSS', [...order.values()].map(([slot, x, y, winners]) => `${slot}  ${x} / ${y}  ${winners.join(' ; ')}`))

const failed = missing.length + values.length + selectors.length + order.size
console.log(`${failed ? '\n' : ''}${classes.length} classes compared, ${failed} differences`)
process.exitCode = failed ? 1 : 0
