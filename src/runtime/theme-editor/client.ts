/**
 * The theme studio's panel, in dev only. Each change goes to the dev server,
 * which writes `theme.css`, and Tailwind CSS's HMR repaints the page. A slider
 * saves as it moves, a few times a second.
 *
 * Plain DOM in a shadow root: neither the app's styles nor the theme being
 * edited reach it, and it doesn't depend on the app's Vue. Only the swatches
 * read the page's own color variables.
 */

interface Palette {
  name: string
  swatch: string
  gray: boolean
}

type Mode = 'light' | 'dark'
type Stop = 'white' | 'black' | number

interface ThemeDoc {
  colors?: Record<string, string>
  radius?: number
  fontSize?: number
  font?: {
    sans?: string
    heading?: string
    mono?: string
    weights?: { body?: number, heading?: number }
    letterSpacing?: number
    lineHeight?: number
    uppercase?: boolean
    italic?: boolean
  }
  layout?: Record<string, unknown> & { density?: string, tint?: Record<string, number> }
  charts?: Record<string, string>
  style?: {
    tokenShades?: Record<string, Partial<Record<Mode, Stop>>>
    tokenOpacities?: Record<string, Partial<Record<Mode, number>>>
  }
}

interface Range { min: number, max: number, step: number }

interface Schema {
  type: {
    fontSize: Range & { default: number }
    weight: Range & { defaults: { body: number, heading: number } }
    letterSpacing: Range & { default: number }
    lineHeight: Range & { default: number }
  }
  layout: Record<string, Range & { label: string, default: number, unit: string }>
  densities: string[]
  tints: string[]
  tintLevels: Record<string, Record<string, number>>
  charts: { defaults: Record<string, string>, options: string[] }
  ladder: Stop[]
  shades: Array<{ token: string, label: string, group: string, defaults: Record<Mode, Stop> }>
  opacities: Array<{ token: string, label: string, group: string, defaults: Record<Mode, number> }>
}

type Status = {
  ready: false
  reason: string
} | {
  ready: true
  framework: 'nuxt' | 'vue'
  main: string
  file: string
  exists: boolean
  linked: boolean
  editable: boolean
  doc: ThemeDoc
  conflicts: Array<{ key: string, at: string }>
  aliases: string[]
  defaults: { colors: Record<string, string>, radius: number }
  schema: Schema
  palettes: Palette[]
  error?: string
}

type Ready = Extract<Status, { ready: true }>

const OPEN_KEY = 'nuxt-ui-theme-editor:open'
const TAB_KEY = 'nuxt-ui-theme-editor:tab'
const FONTS = ['sans', 'heading', 'mono'] as const
const TABS = ['colors', 'surfaces', 'type', 'layout'] as const
const RADII = [0, 0.125, 0.25, 0.375, 0.5]

const STYLE = `
:host { all: initial; }
* { box-sizing: border-box; }
.root {
  --bg: #fff; --fg: #18181b; --muted: #71717a; --faint: #a1a1aa; --border: #e4e4e7; --soft: #f4f4f5; --strong: #e4e4e7; --accent: #18181b; --on-accent: #fff; --warn-bg: #fef3c7; --warn-fg: #78350f;
  font: 12px/1.4 ui-sans-serif, system-ui, -apple-system, sans-serif; color: var(--fg); -webkit-font-smoothing: antialiased;
}
.root.dark { --bg: #18181b; --fg: #fafafa; --muted: #a1a1aa; --faint: #71717a; --border: #27272a; --soft: #232326; --strong: #3f3f46; --accent: #fafafa; --on-accent: #18181b; --warn-bg: #422006; --warn-fg: #fde68a; }
[hidden] { display: none !important; }
button { font: inherit; color: inherit; cursor: pointer; background: none; border: 0; padding: 0; }
button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
.toggle { position: fixed; inset-inline-end: 16px; bottom: 16px; z-index: 2147483646; display: flex; align-items: center; gap: 8px; border: 1px solid var(--border); background: var(--bg); border-radius: 999px; padding: 7px 12px 7px 8px; box-shadow: 0 4px 16px rgb(0 0 0 / .12); font-weight: 500; }
.toggle .dots { display: flex; }
.toggle .dots i { width: 12px; height: 12px; border-radius: 999px; border: 2px solid var(--bg); margin-inline-start: -4px; }
.toggle .dots i:first-child { margin: 0; }
.panel { position: fixed; top: 12px; bottom: 12px; inset-inline-end: 12px; z-index: 2147483646; width: 320px; display: flex; flex-direction: column; background: var(--bg); border: 1px solid var(--border); border-radius: 12px; box-shadow: 0 12px 40px rgb(0 0 0 / .18); overflow: hidden; }
header { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px 0; }
header strong { font-size: 13px; font-weight: 600; }
header span { display: flex; align-items: center; gap: 2px; }
.icon { display: inline-grid; place-items: center; min-width: 26px; height: 26px; padding: 0 6px; border-radius: 6px; color: var(--muted); }
.icon:hover:not(:disabled) { background: var(--soft); color: var(--fg); }
.icon:disabled { opacity: .4; cursor: default; }
nav { display: flex; gap: 2px; margin: 10px 14px 0; padding: 2px; background: var(--soft); border-radius: 8px; }
nav button { flex: 1; padding: 5px 0; border-radius: 6px; color: var(--muted); font-weight: 500; }
nav button[aria-selected="true"] { background: var(--bg); color: var(--fg); box-shadow: 0 1px 2px rgb(0 0 0 / .08); }
.body { flex: 1; overflow: auto; padding: 4px 0 8px; }
.notes { padding: 8px 14px 0; }
.note { margin: 0 0 6px; padding: 7px 9px; border-radius: 8px; background: var(--warn-bg); color: var(--warn-fg); }
.note button { display: block; margin-top: 4px; padding: 2px 6px; border: 1px solid currentColor; border-radius: 4px; }
section { padding: 10px 14px 4px; }
h3 { display: flex; justify-content: space-between; align-items: center; margin: 0 0 6px; font-size: 11px; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: .04em; }
.row { display: grid; grid-template-columns: 84px 1fr auto; align-items: center; gap: 8px; min-height: 30px; }
.row > label, .row > span:first-child { color: var(--muted); text-transform: capitalize; }
.reset-one { width: 18px; height: 18px; border-radius: 4px; color: var(--faint); font-size: 13px; line-height: 1; visibility: hidden; }
.reset-one.on { visibility: visible; }
.reset-one:hover { color: var(--fg); background: var(--soft); }
.slider { display: flex; align-items: center; gap: 8px; }
.slider input { flex: 1; min-width: 0; margin: 0; accent-color: var(--accent); }
.slider output { min-width: 44px; text-align: end; font-variant-numeric: tabular-nums; }
.shade input { appearance: none; -webkit-appearance: none; height: 10px; border-radius: 999px; border: 1px solid var(--border); background: var(--ramp); }
.shade input::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border-radius: 999px; background: var(--thumb, #fff); border: 2px solid var(--bg); box-shadow: 0 0 0 1px var(--fg); }
.shade input::-moz-range-thumb { width: 12px; height: 12px; border-radius: 999px; background: var(--thumb, #fff); border: 2px solid var(--bg); box-shadow: 0 0 0 1px var(--fg); }
input[type="text"], select { width: 100%; height: 28px; font: inherit; color: inherit; background: var(--soft); border: 1px solid transparent; border-radius: 6px; padding: 0 8px; }
input[type="text"]:hover, select:hover { border-color: var(--border); }
input::placeholder { color: var(--faint); }
:disabled { cursor: not-allowed; }
input:disabled, select:disabled, .chip:disabled { opacity: .5; }
.segmented { display: flex; gap: 2px; padding: 2px; background: var(--soft); border-radius: 7px; }
.row > .segmented { grid-column: span 2; }
.segmented button { flex: 1; padding: 4px 4px; border-radius: 5px; color: var(--muted); text-transform: capitalize; white-space: nowrap; }
.segmented button[aria-pressed="true"] { background: var(--bg); color: var(--fg); box-shadow: 0 1px 2px rgb(0 0 0 / .08); }
.chip { display: flex; align-items: center; gap: 8px; width: 100%; height: 28px; padding: 0 8px; border-radius: 6px; background: var(--soft); text-align: start; }
.chip:hover:not(:disabled) { background: var(--strong); }
.chip em { margin-inline-start: auto; color: var(--faint); font-style: normal; }
.dot { flex: none; width: 14px; height: 14px; border-radius: 999px; box-shadow: inset 0 0 0 1px rgb(0 0 0 / .1); }
.grid { display: grid; grid-template-columns: repeat(9, 1fr); gap: 6px; padding-block: 8px 10px; padding-inline: 92px 26px; }
.grid button { aspect-ratio: 1; border-radius: 999px; box-shadow: inset 0 0 0 1px rgb(0 0 0 / .1); }
.grid button[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--bg), 0 0 0 4px var(--fg); }
.grid button.default::after { content: ''; display: block; width: 4px; height: 4px; margin: auto; border-radius: 999px; background: #fff; }
.switches { display: flex; gap: 6px; }
.switches button { flex: 1; padding: 5px 8px; border-radius: 6px; background: var(--soft); color: var(--muted); }
.switches button[aria-pressed="true"] { background: var(--accent); color: var(--on-accent); }
.radii { display: flex; gap: 4px; padding-block: 2px 6px; padding-inline: 92px 26px; }
.radii button { flex: 1; height: 26px; border-radius: 6px; background: var(--soft); display: grid; place-items: center; }
.radii button i { width: 14px; height: 14px; border-top: 2px solid var(--muted); border-inline-start: 2px solid var(--muted); }
.radii button[aria-pressed="true"] { box-shadow: inset 0 0 0 1px var(--fg); }
.radii button[aria-pressed="true"] i { border-color: var(--fg); }
.hint { margin: 2px 0 6px; color: var(--faint); }
footer { padding: 10px 14px; border-top: 1px solid var(--border); color: var(--muted); }
footer code { word-break: break-all; }
code { font: 11px ui-monospace, SFMono-Regular, Menlo, monospace; }
`

function escape(value: string) {
  return value.replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`)
}

/** Whether the theme sets a conflict's key: `radius`, `font.sans` or a color alias. */
function isSet(doc: ThemeDoc, key: string) {
  if (key === 'radius') {
    return doc.radius !== undefined
  }
  if (key.startsWith('font.')) {
    return !!doc.font?.[key.slice(5) as typeof FONTS[number]]
  }
  return !!doc.colors?.[key]
}

/** Any answer that isn't a status, a proxy's error page for instance, shows as a reason. */
function toStatus(data: unknown, response: Response): Status {
  if (data && typeof data === 'object' && typeof (data as Status).ready === 'boolean') {
    return data as Status
  }
  return { ready: false, reason: `The dev server answered ${response.status} ${response.statusText}`.trim() + '.' }
}

/**
 * A control of the panel: what it shows from the document, and the patch that
 * sets it, or with `null` puts the default back.
 */
interface Control {
  input: HTMLInputElement | HTMLSelectElement
  output?: HTMLOutputElement
  reset?: HTMLButtonElement
  read: (current: Ready) => { value: string, set: boolean }
  patch: (value: string | null) => unknown
  format?: (value: string) => string
}

/**
 * Mounts the panel. The virtual module that loads it passes the endpoint, from its own URL
 * so it reaches the dev server wherever the page comes from, and the dev server's token.
 */
export function start({ endpoint, token }: { endpoint: string, token: string }) {
  if (document.querySelector('nuxt-ui-theme-editor')) {
    return
  }

  const host = document.createElement('nuxt-ui-theme-editor')
  const shadow = host.attachShadow({ mode: 'open' })
  const root = document.createElement('div')
  root.className = 'root'
  root.innerHTML = `<style>${STYLE}</style>
<button type="button" class="toggle" aria-expanded="false"><span class="dots"><i style="background:var(--ui-primary,#0ea5e9)"></i><i style="background:var(--ui-secondary,#8b5cf6)"></i><i style="background:var(--ui-color-neutral-500,#71717a)"></i></span>Theme</button>
<div class="panel" role="dialog" aria-label="Theme Studio" hidden>
  <header><strong>Theme Studio</strong><span><button type="button" class="icon reset" title="Reset everything to the defaults">Reset</button><button type="button" class="icon close" aria-label="Close">✕</button></span></header>
  <nav role="tablist">${TABS.map(tab => `<button type="button" role="tab" data-tab="${tab}">${tab === 'type' ? 'Type' : tab[0]!.toUpperCase() + tab.slice(1)}</button>`).join('')}</nav>
  <div class="body">
    <div class="notes"></div>
    <div class="controls" hidden>
      <div data-panel="colors"><section><h3>Colors</h3><div class="colors"></div></section><section><h3>Charts</h3><div class="charts"></div></section></div>
      <div data-panel="surfaces"></div>
      <div data-panel="type"></div>
      <div data-panel="layout"></div>
    </div>
  </div>
  <footer></footer>
</div>`
  shadow.appendChild(root)
  document.body.appendChild(host)

  const $ = <T extends Element>(selector: string, parent: ParentNode = root) => parent.querySelector(selector) as T
  const toggle = $<HTMLButtonElement>('.toggle')
  const panel = $<HTMLDivElement>('.panel')
  const reset = $<HTMLButtonElement>('.reset')
  const notes = $<HTMLDivElement>('.notes')
  const controls = $<HTMLDivElement>('.controls')
  const colors = $<HTMLDivElement>('.colors')
  const footer = $<HTMLElement>('footer')

  let status: Status | undefined
  // The aliases and palettes the color rows were built for
  let built = ''
  let schemaBuilt = false
  // The alias whose palettes are open
  let picking: string | undefined
  // The mode the surface controls edit, the page's until another is picked
  let mode: Mode | undefined
  let tab = (sessionStorage.getItem(TAB_KEY) as typeof TABS[number]) || 'colors'
  const list: Control[] = []
  // Controls changed since their last save, which an answer doesn't overwrite
  const dirty = new Set<Element>()
  const timers = new Map<Element, ReturnType<typeof setTimeout>>()

  const pageMode = (): Mode => document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  // The panel follows the page's color mode
  const syncMode = () => {
    root.classList.toggle('dark', pageMode() === 'dark')
    render()
  }
  new MutationObserver(syncMode).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  root.classList.toggle('dark', pageMode() === 'dark')

  function setOpen(open: boolean) {
    panel.hidden = !open
    toggle.hidden = open
    toggle.setAttribute('aria-expanded', String(open))
    sessionStorage.setItem(OPEN_KEY, open ? '1' : '')
    if (open) {
      request()
    }
  }
  toggle.addEventListener('click', () => setOpen(true))
  $<HTMLButtonElement>('.close').addEventListener('click', () => setOpen(false))
  reset.addEventListener('click', () => post({ reset: true }))

  function setTab(next: typeof TABS[number]) {
    tab = TABS.includes(next) ? next : 'colors'
    sessionStorage.setItem(TAB_KEY, tab)
    for (const button of root.querySelectorAll<HTMLButtonElement>('nav button')) {
      button.setAttribute('aria-selected', String(button.dataset.tab === tab))
    }
    for (const view of root.querySelectorAll<HTMLElement>('[data-panel]')) {
      view.hidden = view.dataset.panel !== tab
    }
  }
  $<HTMLElement>('nav').addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-tab]')
    if (button) {
      setTab(button.dataset.tab as typeof TABS[number])
    }
  })
  setTab(tab)

  // The font the page uses where the studio sets none, the app's own or Nuxt UI's
  function pageFont(key: string) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(`--font-${key}`)
    const family = value.split(',')[0]!.trim().replace(/^(["'])(.*)\1$/, '$2')
    return family && !/^(?:ui-|system-ui|sans-serif|serif|monospace|var\()/.test(family) ? family : 'Default'
  }

  // A row: label, the control, and a button that puts the default back
  function row(label: string, control: string, id: string) {
    return `<div class="row"><label for="${id}">${escape(label)}</label>${control}<button type="button" class="reset-one" title="Back to the default" aria-label="Reset ${escape(label)}">↺</button></div>`
  }
  let ids = 0
  function slider(parent: HTMLElement, label: string, range: Range, read: Control['read'], patch: Control['patch'], format: (value: string) => string, extra = '') {
    const id = `c${ids++}`
    parent.insertAdjacentHTML('beforeend', row(label, `<div class="slider${extra}"><input id="${id}" type="range" min="${range.min}" max="${range.max}" step="${range.step}"><output></output></div>`, id))
    const element = parent.lastElementChild!
    list.push({ input: $('input', element), output: $('output', element), reset: $('.reset-one', element), read, patch, format })
  }
  function text(parent: HTMLElement, label: string, read: Control['read'], patch: Control['patch']) {
    const id = `c${ids++}`
    parent.insertAdjacentHTML('beforeend', row(label, `<input id="${id}" type="text" spellcheck="false" autocomplete="off" data-font="${label}">`, id))
    const element = parent.lastElementChild!
    list.push({ input: $('input', element), reset: $('.reset-one', element), read, patch })
  }
  function select(parent: HTMLElement, label: string, options: string[], read: Control['read'], patch: Control['patch']) {
    const id = `c${ids++}`
    parent.insertAdjacentHTML('beforeend', row(label, `<select id="${id}">${options.map(option => `<option value="${escape(option)}">${escape(option)}</option>`).join('')}</select>`, id))
    const element = parent.lastElementChild!
    list.push({ input: $('select', element), reset: $('.reset-one', element), read, patch })
  }
  function segmented(parent: HTMLElement, label: string, options: string[], key: string) {
    parent.insertAdjacentHTML('beforeend', `<div class="row"><span>${escape(label)}</span><div class="segmented" data-segmented="${key}">${options.map(option => `<button type="button" data-value="${escape(option)}" aria-pressed="false">${escape(option)}</button>`).join('')}</div></div>`)
  }
  function section(parent: HTMLElement, title: string, aside = '') {
    parent.insertAdjacentHTML('beforeend', `<section><h3>${escape(title)}${aside}</h3></section>`)
    return parent.lastElementChild as HTMLElement
  }

  const stopLabel = (stop: Stop) => String(stop)
  const ramp = (ladder: Stop[]) => `linear-gradient(to right, ${ladder.map(stop => typeof stop === 'number' ? `var(--ui-color-neutral-${stop})` : stop).join(', ')})`

  // The controls that don't depend on the app's palettes, built from the first status
  function buildSchema(schema: Schema) {
    if (schemaBuilt) {
      return
    }
    schemaBuilt = true
    const editing = () => mode ?? pageMode()

    // Surfaces: the page, its text, fills and borders, per color mode
    const surfaces = $<HTMLElement>('[data-panel="surfaces"]')
    const top = section(surfaces, 'Mode')
    top.insertAdjacentHTML('beforeend', `<div class="segmented" data-segmented="mode"><button type="button" data-value="light" aria-pressed="false">Light</button><button type="button" data-value="dark" aria-pressed="false">Dark</button></div><p class="hint" data-hint="mode"></p>`)
    const accents = section(surfaces, 'Accents')
    segmented(accents, 'Tint', schema.tints, 'tint')
    accents.insertAdjacentHTML('beforeend', '<p class="hint">How strong the soft and subtle fills and borders of every color are.</p>')
    const groups = [['background', 'Background'], ['text', 'Text']] as const
    for (const [group, title] of groups) {
      const parent = section(surfaces, title)
      for (const target of schema.shades.filter(target => target.group === group)) {
        const range = { min: 0, max: schema.ladder.length - 1, step: 1 }
        slider(parent, target.label, range, () => {
          const own = status?.ready ? status.doc.style?.tokenShades?.[target.token]?.[editing()] : undefined
          const stop = own ?? target.defaults[editing()]
          return { value: String(schema.ladder.indexOf(stop)), set: own !== undefined }
        }, value => ({ shades: { [target.token]: { [editing()]: value === null ? null : schema.ladder[Number(value)] } } }), value => stopLabel(schema.ladder[Number(value)]!), ' shade')
      }
    }
    for (const [group, title] of [['background', 'Fills'], ['border', 'Borders']] as const) {
      const parent = section(surfaces, title)
      for (const target of schema.opacities.filter(target => target.group === group)) {
        slider(parent, target.label, { min: 0, max: 100, step: 1 }, () => {
          const own = status?.ready ? status.doc.style?.tokenOpacities?.[target.token]?.[editing()] : undefined
          return { value: String(own ?? target.defaults[editing()]), set: own !== undefined }
        }, value => ({ opacities: { [target.token]: { [editing()]: value === null ? null : Number(value) } } }), value => `${value}%`)
      }
    }

    // Type: the families, the size of the page, weights and treatment
    const type = $<HTMLElement>('[data-panel="type"]')
    const families = section(type, 'Fonts')
    for (const key of FONTS) {
      text(families, key, current => ({ value: current.doc.font?.[key] ?? '', set: !!current.doc.font?.[key] }), value => ({ font: { [key]: value || null } }))
    }
    const sizes = section(type, 'Text')
    const { fontSize, weight, letterSpacing, lineHeight } = schema.type
    slider(sizes, 'Size', fontSize, current => ({ value: String(current.doc.fontSize ?? fontSize.default), set: current.doc.fontSize !== undefined }), value => ({ fontSize: value === null ? null : Number(value) }), value => `${value}px`)
    slider(sizes, 'Spacing', letterSpacing, current => ({ value: String(current.doc.font?.letterSpacing ?? letterSpacing.default), set: current.doc.font?.letterSpacing !== undefined }), value => ({ font: { letterSpacing: value === null ? null : Number(value) } }), value => `${Number(value)}em`)
    slider(sizes, 'Line height', lineHeight, current => ({ value: String(current.doc.font?.lineHeight ?? lineHeight.default), set: current.doc.font?.lineHeight !== undefined }), value => ({ font: { lineHeight: value === null ? null : Number(value) } }), value => Number(value).toFixed(2))
    const weights = section(type, 'Weights')
    for (const key of ['body', 'heading'] as const) {
      slider(weights, key, weight, current => ({ value: String(current.doc.font?.weights?.[key] ?? weight.defaults[key]), set: current.doc.font?.weights?.[key] !== undefined }), value => ({ font: { weights: { [key]: value === null ? null : Number(value) } } }), value => value)
    }
    const treatment = section(type, 'Treatment')
    treatment.insertAdjacentHTML('beforeend', '<div class="switches"><button type="button" data-switch="uppercase" aria-pressed="false">Uppercase</button><button type="button" data-switch="italic" aria-pressed="false" style="font-style:italic">Italic</button></div>')

    // Layout: the radius, the density of the controls, the page and the states
    const layout = $<HTMLElement>('[data-panel="layout"]')
    const shape = section(layout, 'Shape')
    slider(shape, 'Radius', { min: 0, max: 1, step: 0.0625 }, current => ({ value: String(current.doc.radius ?? current.defaults.radius), set: current.doc.radius !== undefined }), value => ({ radius: value === null ? null : Number(value) }), value => `${value}rem`)
    shape.insertAdjacentHTML('beforeend', `<div class="radii">${RADII.map(value => `<button type="button" data-radius="${value}" title="${value}rem" aria-pressed="false"><i style="border-start-start-radius:${value * 24}px"></i></button>`).join('')}</div>`)
    const sizing = section(layout, 'Controls')
    segmented(sizing, 'Density', schema.densities, 'density')
    const pageFields = section(layout, 'Page')
    const stateFields = section(layout, 'States')
    for (const [key, field] of Object.entries(schema.layout)) {
      const parent = key === 'focusWidth' || key === 'disabledOpacity' ? stateFields : key === 'textStep' ? sizing : pageFields
      const unit = field.unit === '%' ? '%' : key === 'textStep' ? '' : 'px'
      slider(parent, field.label, field, (current) => {
        const own = current.doc.layout?.[key] as number | undefined
        return { value: String(own ?? field.default), set: own !== undefined }
      }, value => ({ layout: { [key]: value === null ? null : Number(value) } }), value => key === 'textStep' && value !== '0' ? `+${value}px` : `${value}${unit}`)
    }

    // Charts: each series takes a color of the theme or a palette
    const charts = $<HTMLElement>('.charts')
    for (const [series, fallback] of Object.entries(schema.charts.defaults)) {
      select(charts, `Series ${series}`, schema.charts.options, current => ({ value: current.doc.charts?.[series] ?? fallback, set: !!current.doc.charts?.[series] }), value => ({ charts: { [series]: value } }))
    }
  }

  function buildColors(current: Ready) {
    const key = JSON.stringify([current.aliases, current.palettes, picking])
    if (key === built) {
      return
    }
    built = key
    // The app's palettes changed: the color in use keeps the focus
    const focused = (shadow.activeElement as HTMLElement | null)?.dataset?.alias
    colors.innerHTML = current.aliases.map((alias) => {
      const palettes = current.palettes.filter(palette => alias !== 'neutral' || palette.gray)
      return `<div class="row"><span>${escape(alias)}</span><button type="button" class="chip" data-alias="${escape(alias)}" aria-expanded="${picking === alias}"><i class="dot"></i><span></span><em></em></button><button type="button" class="reset-one" data-reset-alias="${escape(alias)}" title="Back to the default" aria-label="Reset ${escape(alias)}">↺</button></div>`
        + (picking === alias
          ? `<div class="grid" role="group" aria-label="${escape(alias)} palettes">${palettes.map(palette =>
            `<button type="button" data-pick="${escape(palette.name)}" title="${escape(palette.name)}" aria-label="${escape(palette.name)}" aria-pressed="false" class="${palette.name === current.defaults.colors[alias] ? 'default' : ''}" style="background:${escape(palette.swatch)}"></button>`
          ).join('')}</div>`
          : '')
    }).join('')
    if (focused) {
      colors.querySelector<HTMLElement>(`[data-alias="${CSS.escape(focused)}"]`)?.focus()
    }
  }

  // Builds the controls once, then only updates their values, so an answer never
  // takes the focus from a control or a value from an input being edited
  function render() {
    const current = status
    if (!current) {
      return
    }
    if (!current.ready) {
      notes.innerHTML = `<p class="note">${escape(current.reason)}</p>`
      controls.hidden = true
      reset.hidden = true
      footer.hidden = true
      return
    }
    const { doc, defaults, editable } = current

    const items: string[] = []
    if (current.error) {
      items.push(escape(current.error))
    }
    if (!editable) {
      items.push(`<code>${escape(current.file)}</code> was changed by hand. The studio shows what it reads but won't write over it.`)
    }
    if (current.exists && !current.linked) {
      items.push(`<code>${escape(current.main)}</code> doesn't import <code>${escape(current.file)}</code>, so changes don't show.<button type="button" class="link">Import it</button>`)
    }
    // Only what the studio sets: the app's own font or color is no conflict until then
    for (const conflict of current.conflicts.filter(conflict => isSet(doc, conflict.key))) {
      items.push(`<code>${escape(conflict.key)}</code> is also set in <code>${escape(conflict.at)}</code>.`)
    }
    notes.innerHTML = items.map(item => `<p class="note">${item}</p>`).join('')
    notes.querySelector('.link')?.addEventListener('click', () => post({ link: true }))

    buildSchema(current.schema)
    buildColors(current)
    for (const chip of colors.querySelectorAll<HTMLButtonElement>('.chip')) {
      const alias = chip.dataset.alias!
      const name = doc.colors?.[alias] ?? defaults.colors[alias]!
      chip.disabled = !editable
      $<HTMLElement>('.dot', chip).style.background = current.palettes.find(palette => palette.name === name)?.swatch ?? 'transparent'
      $<HTMLElement>('span', chip).textContent = name
      $<HTMLElement>('em', chip).textContent = name === defaults.colors[alias] ? 'default' : ''
      colors.querySelector(`[data-reset-alias="${CSS.escape(alias)}"]`)?.classList.toggle('on', !!doc.colors?.[alias] && editable)
    }
    for (const button of colors.querySelectorAll<HTMLButtonElement>('[data-pick]')) {
      button.setAttribute('aria-pressed', String(button.dataset.pick === (doc.colors?.[picking!] ?? defaults.colors[picking!])))
      button.disabled = !editable
    }

    for (const control of list) {
      control.input.disabled = !editable
      const { value, set } = control.read(current)
      if (!dirty.has(control.input)) {
        control.input.value = value
        if (control.output) {
          control.output.value = control.format!(control.input.value)
        }
      }
      control.reset?.classList.toggle('on', set && editable)
    }
    for (const input of root.querySelectorAll<HTMLInputElement>('input[data-font]')) {
      input.placeholder = pageFont(input.dataset.font!)
    }

    // The shade sliders paint the neutral ramp of the page, and their thumb the shade
    const ladder = current.schema.ladder
    for (const element of root.querySelectorAll<HTMLElement>('.shade')) {
      const input = $<HTMLInputElement>('input', element)
      const stop = ladder[Number(input.value)]!
      element.style.setProperty('--ramp', ramp(ladder))
      element.style.setProperty('--thumb', typeof stop === 'number' ? `var(--ui-color-neutral-${stop})` : stop)
    }

    const editing = mode ?? pageMode()
    const tint = doc.layout?.tint
    const tintName = !tint ? 'default' : Object.entries(current.schema.tintLevels).find(([, levels]) => JSON.stringify(levels) === JSON.stringify(tint))?.[0] ?? ''
    const pressed: Record<string, string> = { mode: editing, density: doc.layout?.density ?? 'default', tint: tintName }
    for (const group of root.querySelectorAll<HTMLElement>('[data-segmented]')) {
      for (const button of group.querySelectorAll<HTMLButtonElement>('button')) {
        button.setAttribute('aria-pressed', String(button.dataset.value === pressed[group.dataset.segmented!]))
        button.disabled = !editable && group.dataset.segmented !== 'mode'
      }
    }
    const hint = root.querySelector<HTMLElement>('[data-hint="mode"]')
    if (hint) {
      hint.textContent = editing === pageMode() ? `Editing the ${editing} mode values, the page shows them.` : `Editing the ${editing} mode values. Switch the page to ${editing} mode to see them.`
    }
    for (const button of root.querySelectorAll<HTMLButtonElement>('[data-switch]')) {
      button.setAttribute('aria-pressed', String(!!doc.font?.[button.dataset.switch as 'uppercase' | 'italic']))
      button.disabled = !editable
    }
    for (const button of root.querySelectorAll<HTMLButtonElement>('[data-radius]')) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.radius) === (doc.radius ?? defaults.radius)))
      button.disabled = !editable
    }

    reset.hidden = !current.exists
    reset.disabled = !editable
    footer.hidden = false
    footer.innerHTML = `${current.exists ? 'Saves to' : 'The first change creates'} <code>${escape(current.file)}</code>${current.framework === 'vue' ? '. Fonts load from your own CSS in Vue.' : '.'}`
    controls.hidden = false
  }

  async function request(init?: RequestInit) {
    try {
      const response = await fetch(endpoint, { ...init, headers: { 'content-type': 'application/json', 'x-nuxt-ui-theme-editor': token } })
      status = toStatus(await response.json().catch(() => undefined), response)
    } catch (error) {
      status = { ready: false, reason: `The dev server didn't answer: ${(error as Error).message}` }
    }
    render()
  }

  function post(patch: unknown) {
    return request({ method: 'POST', body: JSON.stringify(typeof patch === 'object' && patch && 'link' in patch ? patch : { patch }) })
  }

  const controlOf = (target: EventTarget | null) => list.find(control => control.input === target || control.reset === target)

  // Sliders save while they move, a few times a second: Tailwind CSS's HMR is the preview
  controls.addEventListener('input', (event) => {
    const control = controlOf(event.target)
    if (!control) {
      return
    }
    dirty.add(control.input)
    if (control.output) {
      control.output.value = control.format!(control.input.value)
      const shade = control.input.closest<HTMLElement>('.shade')
      const ladder = status?.ready ? status.schema.ladder : []
      const stop = ladder[Number(control.input.value)]
      if (shade && stop !== undefined) {
        shade.style.setProperty('--thumb', typeof stop === 'number' ? `var(--ui-color-neutral-${stop})` : stop)
      }
      clearTimeout(timers.get(control.input))
      timers.set(control.input, setTimeout(() => post(control.patch(control.input.value)), 150))
    }
  })
  controls.addEventListener('change', async (event) => {
    const control = controlOf(event.target)
    if (!control) {
      return
    }
    clearTimeout(timers.get(control.input))
    dirty.delete(control.input)
    await post(control.patch(control.input.value))
  })

  controls.addEventListener('click', (event) => {
    const target = event.target as HTMLElement
    const control = controlOf(target.closest('.reset-one'))
    if (control) {
      dirty.delete(control.input)
      post(control.patch(null))
      return
    }
    const chip = target.closest<HTMLButtonElement>('.chip')
    if (chip) {
      picking = picking === chip.dataset.alias ? undefined : chip.dataset.alias
      render()
      return
    }
    const pick = target.closest<HTMLButtonElement>('[data-pick]')
    if (pick && picking) {
      post({ colors: { [picking]: pick.dataset.pick } })
      return
    }
    const resetAlias = target.closest<HTMLButtonElement>('[data-reset-alias]')
    if (resetAlias) {
      post({ colors: { [resetAlias.dataset.resetAlias!]: null } })
      return
    }
    const segment = target.closest<HTMLButtonElement>('[data-segmented] button')
    if (segment) {
      const key = segment.closest<HTMLElement>('[data-segmented]')!.dataset.segmented!
      if (key === 'mode') {
        mode = segment.dataset.value === pageMode() ? undefined : segment.dataset.value as Mode
        render()
      } else {
        post({ layout: { [key]: segment.dataset.value } })
      }
      return
    }
    const toggled = target.closest<HTMLButtonElement>('[data-switch]')
    if (toggled) {
      post({ font: { [toggled.dataset.switch!]: toggled.getAttribute('aria-pressed') !== 'true' } })
      return
    }
    const radius = target.closest<HTMLButtonElement>('[data-radius]')
    if (radius) {
      post({ radius: Number(radius.dataset.radius) })
    }
  })

  // Text inputs save on change, typing doesn't
  controls.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (event.target as HTMLElement).matches('input[type="text"]')) {
      (event.target as HTMLInputElement).blur()
    }
  })

  if (sessionStorage.getItem(OPEN_KEY)) {
    setOpen(true)
  }
}
