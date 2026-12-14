/**
 * The theme editor's panel, in dev only. Each change goes to the dev server,
 * which writes `theme.css`, and Tailwind CSS's HMR repaints the page. While a
 * slider moves, its variable is set on the root, until the new CSS is in.
 *
 * Plain DOM in a shadow root: neither the app's styles nor the theme being
 * edited reach it, and it doesn't depend on the app's Vue.
 */

interface Palette {
  name: string
  swatch: string
  gray: boolean
}

interface ThemeDoc {
  colors?: Record<string, string>
  radius?: number
  font?: { sans?: string, heading?: string, mono?: string }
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
  palettes: Palette[]
  error?: string
}

const ENDPOINT = '/__nuxt-ui/theme'
const OPEN_KEY = 'nuxt-ui-theme-editor:open'
const FONTS = ['sans', 'heading', 'mono'] as const

const STYLE = `
:host { all: initial; }
* { box-sizing: border-box; }
.root {
  --bg: #fff; --fg: #18181b; --muted: #71717a; --border: #e4e4e7; --soft: #f4f4f5; --accent: #0ea5e9; --warn-bg: #fef3c7; --warn-fg: #78350f;
  position: fixed; inset-inline-end: 12px; bottom: 12px; z-index: 2147483646;
  font: 12px/1.4 ui-sans-serif, system-ui, sans-serif; color: var(--fg);
}
.root.dark { --bg: #18181b; --fg: #fafafa; --muted: #a1a1aa; --border: #3f3f46; --soft: #27272a; --warn-bg: #422006; --warn-fg: #fde68a; }
button { font: inherit; color: inherit; cursor: pointer; }
.toggle { display: flex; align-items: center; gap: 6px; border: 1px solid var(--border); background: var(--bg); border-radius: 999px; padding: 6px 10px; box-shadow: 0 2px 8px rgb(0 0 0 / .12); }
.toggle i { width: 10px; height: 10px; border-radius: 999px; background: var(--accent); }
.panel { width: 280px; max-height: min(640px, calc(100vh - 24px)); overflow: auto; background: var(--bg); border: 1px solid var(--border); border-radius: 10px; box-shadow: 0 8px 24px rgb(0 0 0 / .16); }
.panel[hidden], .toggle[hidden] { display: none; }
header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--bg); border-bottom: 1px solid var(--border); font-weight: 600; }
header button { border: 0; background: none; font-size: 16px; line-height: 1; padding: 0 2px; color: var(--muted); }
section { padding: 10px 12px; border-bottom: 1px solid var(--border); }
h2 { margin: 0 0 6px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--muted); }
.row { display: grid; grid-template-columns: 72px 1fr; align-items: center; gap: 8px; margin: 4px 0; }
.row > span:first-child { text-transform: capitalize; }
.select { position: relative; display: block; }
.select i { position: absolute; inset-inline-start: 7px; top: 50%; width: 10px; height: 10px; margin-top: -5px; border-radius: 3px; pointer-events: none; }
select, input[type="text"] { width: 100%; font: inherit; color: inherit; background: var(--soft); border: 1px solid var(--border); border-radius: 6px; padding: 3px 6px; }
select { padding-inline-start: 22px; }
select:disabled, input:disabled { cursor: not-allowed; opacity: .5; }
.radius { display: flex; align-items: center; gap: 8px; }
.radius input { flex: 1; accent-color: var(--accent); }
.radius output { width: 52px; text-align: end; color: var(--muted); font-variant-numeric: tabular-nums; }
.note { margin: 0 0 6px; padding: 6px 8px; border-radius: 6px; background: var(--warn-bg); color: var(--warn-fg); }
.note button { display: block; margin-top: 4px; padding: 2px 6px; border: 1px solid currentColor; border-radius: 4px; background: none; }
footer { padding: 8px 12px; color: var(--muted); word-break: break-all; }
code { font: 11px ui-monospace, SFMono-Regular, Menlo, monospace; }
`

const host = document.createElement('nuxt-ui-theme-editor')
const shadow = host.attachShadow({ mode: 'open' })
const root = document.createElement('div')
root.className = 'root'
root.innerHTML = `<style>${STYLE}</style>
<button type="button" class="toggle" aria-expanded="false"><i></i>Theme</button>
<div class="panel" role="dialog" aria-label="Theme editor" hidden>
  <header>Nuxt UI theme <button type="button" class="close" aria-label="Close">×</button></header>
  <div class="notes"></div>
  <section><h2>Colors</h2><div class="colors"></div></section>
  <section><h2>Radius</h2><div class="radius"><input type="range" min="0" max="1" step="0.0625" aria-label="Radius"><output></output></div></section>
  <section><h2>Fonts</h2><div class="fonts"></div></section>
  <footer></footer>
</div>`
shadow.appendChild(root)
document.body.appendChild(host)

const $ = <T extends Element>(selector: string) => root.querySelector(selector) as T
const toggle = $<HTMLButtonElement>('.toggle')
const panel = $<HTMLDivElement>('.panel')
const notes = $<HTMLDivElement>('.notes')
const colors = $<HTMLDivElement>('.colors')
const radius = $<HTMLInputElement>('.radius input')
const radiusOutput = $<HTMLOutputElement>('.radius output')
const fonts = $<HTMLDivElement>('.fonts')
const footer = $<HTMLElement>('footer')

let status: Status | undefined
// Variables set on the root while a slider moves, cleared once the new CSS is in
const previews = new Set<string>()

function escape(value: string) {
  return value.replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`)
}

// The panel follows the page's color mode
const syncMode = () => root.classList.toggle('dark', document.documentElement.classList.contains('dark'))
new MutationObserver(syncMode).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
syncMode()

function setOpen(open: boolean) {
  panel.hidden = !open
  toggle.hidden = open
  toggle.setAttribute('aria-expanded', String(open))
  sessionStorage.setItem(OPEN_KEY, open ? '1' : '')
  if (open) {
    load()
  }
}
toggle.addEventListener('click', () => setOpen(true))
$<HTMLButtonElement>('.close').addEventListener('click', () => setOpen(false))

function render() {
  const current = status
  if (!current) {
    return
  }
  if (!current.ready) {
    notes.innerHTML = `<section><p class="note">${escape(current.reason)}</p></section>`
    return
  }
  const { doc, defaults, editable } = current

  const items: string[] = []
  if (current.error) {
    items.push(escape(current.error))
  }
  if (!editable) {
    items.push(`<code>${escape(current.file)}</code> was changed by hand. The editor shows what it reads but won't write over it.`)
  }
  if (current.exists && !current.linked) {
    items.push(`<code>${escape(current.main)}</code> doesn't import <code>${escape(current.file)}</code>, so changes don't show.<button type="button" class="link">Import it</button>`)
  }
  for (const conflict of current.conflicts) {
    items.push(`<code>${escape(conflict.key)}</code> is also set in <code>${escape(conflict.at)}</code>.`)
  }
  notes.innerHTML = items.length ? `<section>${items.map(item => `<p class="note">${item}</p>`).join('')}</section>` : ''
  notes.querySelector('.link')?.addEventListener('click', () => post({ link: true }))

  colors.innerHTML = current.aliases.map((alias) => {
    const selected = doc.colors?.[alias] ?? defaults.colors[alias]!
    const palettes = current.palettes.filter(palette => alias !== 'neutral' || palette.gray)
    const swatch = palettes.find(palette => palette.name === selected)?.swatch ?? 'transparent'
    return `<label class="row"><span>${alias}</span><span class="select"><i style="background:${swatch}"></i><select data-alias="${alias}"${editable ? '' : ' disabled'}>${palettes.map(palette =>
      `<option value="${palette.name}"${palette.name === selected ? ' selected' : ''}>${palette.name}${palette.name === defaults.colors[alias] ? ' (default)' : ''}</option>`
    ).join('')}</select></span></label>`
  }).join('')

  const value = doc.radius ?? defaults.radius
  radius.value = String(value)
  radius.disabled = !editable
  radiusOutput.textContent = `${value}rem`

  fonts.innerHTML = FONTS.map(key =>
    `<label class="row"><span>${key}</span><input type="text" data-font="${key}" value="${escape(doc.font?.[key] ?? '')}" placeholder="Default"${editable ? '' : ' disabled'}></label>`
  ).join('')

  footer.innerHTML = `${current.exists ? 'Saves to' : 'The first change creates'} <code>${escape(current.file)}</code>${current.framework === 'vue' ? '. Fonts load from your own CSS in Vue.' : '.'}`
}

async function request(init?: RequestInit) {
  try {
    const response = await fetch(ENDPOINT, { ...init, headers: { 'content-type': 'application/json' } })
    status = await response.json() as Status
  } catch (error) {
    status = { ready: false, reason: `The dev server didn't answer: ${(error as Error).message}` }
  }
  render()
}

function load() {
  return request()
}

function post(body: unknown) {
  return request({ method: 'POST', body: JSON.stringify(body) })
}

colors.addEventListener('change', (event) => {
  const select = (event.target as HTMLElement).closest<HTMLSelectElement>('select[data-alias]')
  if (select) {
    post({ patch: { colors: { [select.dataset.alias!]: select.value } } })
  }
})

radius.addEventListener('input', () => {
  radiusOutput.textContent = `${radius.value}rem`
  document.documentElement.style.setProperty('--ui-radius', `${radius.value}rem`)
  previews.add('--ui-radius')
})
radius.addEventListener('change', async () => {
  const before = status?.ready ? status.doc.radius : undefined
  await post({ patch: { radius: Number(radius.value) } })
  const after = status?.ready ? status.doc.radius : undefined
  // No new CSS is coming when the write failed or changed nothing, else it clears the preview
  if (!status?.ready || status.error || before === after) {
    clearPreviews()
  } else {
    setTimeout(clearPreviews, 10_000)
  }
})

fonts.addEventListener('change', (event) => {
  const input = (event.target as HTMLElement).closest<HTMLInputElement>('input[data-font]')
  if (input) {
    post({ patch: { font: { [input.dataset.font!]: input.value || null } } })
  }
})

function clearPreviews() {
  for (const variable of previews) {
    document.documentElement.style.removeProperty(variable)
  }
  previews.clear()
}

const hot = (import.meta as ImportMeta & { hot?: { on: (event: string, callback: () => void) => void } }).hot
hot?.on('vite:afterUpdate', clearPreviews)

if (sessionStorage.getItem(OPEN_KEY)) {
  setOpen(true)
}
