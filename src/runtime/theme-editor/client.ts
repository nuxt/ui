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
[hidden] { display: none !important; }
header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--bg); border-bottom: 1px solid var(--border); font-weight: 600; }
header span { display: flex; align-items: center; gap: 6px; }
header button { border: 0; background: none; font-weight: 400; line-height: 1; padding: 0 2px; color: var(--muted); }
header .close { font-size: 16px; }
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
<button type="button" class="toggle" aria-expanded="false"><i></i>Theme</button>
<div class="panel" role="dialog" aria-label="Theme editor" hidden>
  <header>Theme Studio <span><button type="button" class="reset" title="Reset to the defaults">Reset</button><button type="button" class="close" aria-label="Close">×</button></span></header>
  <div class="notes"></div>
  <div class="controls" hidden>
    <section><h2>Colors</h2><div class="colors"></div></section>
    <section><h2>Radius</h2><div class="radius"><input type="range" min="0" max="1" step="0.0625" aria-label="Radius"><output></output></div></section>
    <section><h2>Fonts</h2><div class="fonts"></div></section>
    <footer></footer>
  </div>
</div>`
  shadow.appendChild(root)
  document.body.appendChild(host)

  const $ = <T extends Element>(selector: string) => root.querySelector(selector) as T
  const toggle = $<HTMLButtonElement>('.toggle')
  const panel = $<HTMLDivElement>('.panel')
  const reset = $<HTMLButtonElement>('.reset')
  const notes = $<HTMLDivElement>('.notes')
  const controls = $<HTMLDivElement>('.controls')
  const colors = $<HTMLDivElement>('.colors')
  const radius = $<HTMLInputElement>('.radius input')
  const radiusOutput = $<HTMLOutputElement>('.radius output')
  const fonts = $<HTMLDivElement>('.fonts')
  const footer = $<HTMLElement>('footer')
  // Built once, so a change of palettes never takes an edit from them
  fonts.innerHTML = FONTS.map(key =>
    `<label class="row"><span>${key}</span><input type="text" data-font="${key}" placeholder="Default"></label>`
  ).join('')

  let status: Status | undefined
  // The aliases and palettes the color rows were built for
  let built = ''
  // Inputs changed since their last save, which an answer doesn't overwrite
  const dirty = new Set<HTMLInputElement>()
  // Variables set on the root while a slider moves, with the app's own inline value of
  // each, put back once the new CSS is in
  const previews = new Map<string, { value: string, priority: string }>()
  let previewTimer: ReturnType<typeof setTimeout> | undefined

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
      request()
    }
  }
  toggle.addEventListener('click', () => setOpen(true))
  $<HTMLButtonElement>('.close').addEventListener('click', () => setOpen(false))
  reset.addEventListener('click', () => post({ patch: { reset: true } }))

  // The font the page uses where the editor sets none, the app's own or Nuxt UI's
  function pageFont(key: string) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(`--font-${key}`)
    const family = value.split(',')[0]!.trim().replace(/^(["'])(.*)\1$/, '$2')
    return family && !/^(?:ui-|system-ui|sans-serif|serif|monospace|var\()/.test(family) ? family : 'Default'
  }

  function buildColors(current: Extract<Status, { ready: true }>) {
    const key = JSON.stringify([current.aliases, current.palettes])
    if (key === built) {
      return
    }
    built = key
    // The app's palettes changed: the select in use keeps the focus
    const focused = shadow.activeElement?.closest<HTMLSelectElement>('select[data-alias]')?.dataset.alias
    colors.innerHTML = current.aliases.map((alias) => {
      const palettes = current.palettes.filter(palette => alias !== 'neutral' || palette.gray)
      return `<label class="row"><span>${escape(alias)}</span><span class="select"><i></i><select data-alias="${escape(alias)}">${palettes.map(palette =>
        `<option value="${escape(palette.name)}">${escape(palette.name)}${palette.name === current.defaults.colors[alias] ? ' (default)' : ''}</option>`
      ).join('')}</select></span></label>`
    }).join('')
    if (focused) {
      colors.querySelector<HTMLSelectElement>(`select[data-alias="${CSS.escape(focused)}"]`)?.focus()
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
      notes.innerHTML = `<section><p class="note">${escape(current.reason)}</p></section>`
      controls.hidden = true
      reset.hidden = true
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
    // Only what the editor sets: the app's own font or color is no conflict until then
    for (const conflict of current.conflicts.filter(conflict => isSet(doc, conflict.key))) {
      items.push(`<code>${escape(conflict.key)}</code> is also set in <code>${escape(conflict.at)}</code>.`)
    }
    notes.innerHTML = items.length ? `<section>${items.map(item => `<p class="note">${item}</p>`).join('')}</section>` : ''
    notes.querySelector('.link')?.addEventListener('click', () => post({ link: true }))

    buildColors(current)
    for (const select of colors.querySelectorAll<HTMLSelectElement>('select[data-alias]')) {
      const alias = select.dataset.alias!
      select.value = doc.colors?.[alias] ?? defaults.colors[alias]!
      select.disabled = !editable
      const swatch = current.palettes.find(palette => palette.name === select.value)?.swatch
      select.previousElementSibling!.setAttribute('style', `background:${swatch ?? 'transparent'}`)
    }

    radius.disabled = !editable
    if (!dirty.has(radius)) {
      const value = doc.radius ?? defaults.radius
      radius.value = String(value)
      radiusOutput.textContent = `${value}rem`
    }

    for (const input of fonts.querySelectorAll<HTMLInputElement>('input[data-font]')) {
      input.disabled = !editable
      if (!dirty.has(input)) {
        input.value = doc.font?.[input.dataset.font as typeof FONTS[number]] ?? ''
      }
      input.placeholder = pageFont(input.dataset.font!)
    }

    reset.hidden = !current.exists
    reset.disabled = !editable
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
    dirty.add(radius)
    // A new preview: the last one's timer mustn't clear it
    clearTimeout(previewTimer)
    radiusOutput.textContent = `${radius.value}rem`
    const style = document.documentElement.style
    if (!previews.has('--ui-radius')) {
      previews.set('--ui-radius', { value: style.getPropertyValue('--ui-radius'), priority: style.getPropertyPriority('--ui-radius') })
    }
    style.setProperty('--ui-radius', `${radius.value}rem`)
  })
  radius.addEventListener('change', async () => {
    dirty.delete(radius)
    const before = status?.ready ? status.doc.radius : undefined
    await post({ patch: { radius: Number(radius.value) } })
    if (dirty.has(radius)) {
      return
    }
    const after = status?.ready ? status.doc.radius : undefined
    // No new CSS is coming when the write failed or changed nothing, else it clears the preview
    if (!status?.ready || status.error || before === after) {
      clearPreviews()
    } else {
      previewTimer = setTimeout(clearPreviews, 10_000)
    }
  })

  fonts.addEventListener('input', (event) => {
    const input = (event.target as HTMLElement).closest<HTMLInputElement>('input[data-font]')
    if (input) {
      dirty.add(input)
    }
  })
  fonts.addEventListener('change', (event) => {
    const input = (event.target as HTMLElement).closest<HTMLInputElement>('input[data-font]')
    if (input) {
      dirty.delete(input)
      post({ patch: { font: { [input.dataset.font!]: input.value || null } } })
    }
  })

  function clearPreviews() {
    // Still sliding: the preview stays until the next save
    if (dirty.has(radius)) {
      return
    }
    clearTimeout(previewTimer)
    const style = document.documentElement.style
    for (const [variable, before] of previews) {
      if (before.value) {
        style.setProperty(variable, before.value, before.priority)
      } else {
        style.removeProperty(variable)
      }
    }
    previews.clear()
  }

  const hot = (import.meta as ImportMeta & { hot?: { on: (event: string, callback: () => void) => void } }).hot
  hot?.on('vite:afterUpdate', clearPreviews)

  if (sessionStorage.getItem(OPEN_KEY)) {
    setOpen(true)
  }
}
