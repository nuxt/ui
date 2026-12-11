<script setup lang="ts">
import { useClipboard } from '@vueuse/core'
import { encodeThemeDoc } from '../../utils/theme/link'
import { parseCode } from '../../utils/markdown'
import { isThemeName } from '../../utils/theme/engine/serialize'
import type { MarkdownDoc } from '../../utils/markdown'

/**
 * The export modal: a link that carries the whole theme, then the generated
 * files, one tab each, to copy or download.
 */
const open = defineModel<boolean>('open', { default: false })

const appConfig = useAppConfig()
const studioIcons = useStudioIcons()
const { exportCSS, exportConfig, exportViteConfig, configLabel, currentDoc } = useTheme()
const { presets, activePreset, dirty } = useThemeStudio()
const { framework } = useFrameworks()
const { track } = useAnalytics()

// One clipboard per action, or copying a file would light up the link button.
const { copy: copyToClipboard, copied: linkCopied } = useClipboard()
const { copy: copyFileToClipboard, copied: fileCopied } = useClipboard()

// A named theme goes next to the page's own colors, on any element with
// `data-theme`, instead of replacing them. Its file says so in its header.
const modes = [{ label: 'App', value: 'app' }, { label: 'Theme', value: 'theme' }]
const mode = ref<'app' | 'theme'>('app')
const asTheme = computed(() => mode.value === 'theme')
const themeName = ref('')
const validName = computed(() => isThemeName(themeName.value))

watch(asTheme, (on) => {
  if (on && !themeName.value) {
    themeName.value = activePreset.value && !dirty.value ? activePreset.value : 'custom'
  }
})

const css = ref('')
const config = ref('')
const vite = ref('')
const link = ref('')

/** The URL the studio reads back on load, theme and all. */
async function buildLink() {
  const doc = currentDoc()
  const preset = presets.find(entry => entry.id === activePreset.value)
  // the id only while nothing has been touched since, so a tweak still
  // travels whole; the studio's own measure, a raw comparison would miss
  // every preset whose tokens applyDoc promotes into shades
  const payload = preset && !dirty.value ? { version: 1 as const, preset: preset.id } : doc
  // a query, not a hash, so the server renders the linked theme (pages/theme.vue)
  return `${window.location.origin}${window.location.pathname}?doc=${await encodeThemeDoc(payload)}`
}

function copyThemeLink() {
  copyToClipboard(link.value)
  track('Theme Exported', { type: 'Link' })
}

// the pane shows the plain file for the frame the highlighter takes to arrive
type PaneKey = 'css' | 'config' | 'vite'

const docs = shallowRef<Partial<Record<PaneKey, MarkdownDoc>>>({})

// the Vite config only carries a Vue icon set, so it only shows when that changes
// A theme is one file of its own: icons and component classes can't be scoped
const panes = computed(() => {
  if (asTheme.value) {
    return [{ key: 'css' as const, filename: `${themeName.value}.css`, code: css.value }]
  }

  return [
    { key: 'css' as const, filename: 'main.css', code: css.value },
    { key: 'config' as const, filename: configLabel.value, code: config.value },
    ...vite.value ? [{ key: 'vite' as const, filename: 'vite.config.ts', code: vite.value }] : []
  ]
})

const exportType: Record<PaneKey, string> = { css: 'CSS', config: 'Config', vite: 'Vite' }

const tab = ref<PaneKey>('css')
const pane = computed(() => panes.value.find(entry => entry.key === tab.value) ?? panes.value[0]!)

/** Copy and Download both act on the file the tab is showing. */
function copyFile() {
  copyFileToClipboard(pane.value.code)
  track('Theme Exported', { type: exportType[pane.value.key], action: 'Copy' })
}

function downloadFile() {
  const url = URL.createObjectURL(new Blob([pane.value.code], { type: 'text/plain;charset=utf-8' }))
  const anchor = Object.assign(document.createElement('a'), { href: url, download: pane.value.filename })
  // in the document for the click, and the URL outlives the handler: Safari
  // starts the download after the click returns
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 0)
  track('Theme Exported', { type: exportType[pane.value.key], action: 'Download' })
}

// framework too: only one half of the export is framework-agnostic. The last
// change wins: a run for a framework that has moved on is dropped.
let version = 0
watch([open, framework, asTheme, themeName], async ([isOpen]) => {
  const current = ++version
  css.value = ''
  config.value = ''
  vite.value = ''
  docs.value = {}

  // nothing to copy until the name is one
  if (!isOpen || (asTheme.value && !validName.value)) {
    return
  }

  const [nextCss, nextConfig, nextVite] = await Promise.all([exportCSS(asTheme.value ? { name: themeName.value } : undefined), exportConfig(), exportViteConfig()])
  const [cssDoc, configDoc, viteDoc] = await Promise.all([parseCode(nextCss, 'css'), parseCode(nextConfig, 'ts'), nextVite ? parseCode(nextVite, 'ts') : undefined])
  if (current !== version) return

  css.value = nextCss
  config.value = nextConfig
  vite.value = nextVite
  docs.value = { css: cssDoc, config: configDoc, vite: viteDoc }
})

// The theme can't change while the modal covers the studio, so the link is
// built once per open.
watch(open, async (isOpen) => {
  link.value = isOpen ? await buildLink() : ''
})
</script>

<template>
  <UModal
    v-model:open="open"
    title="Export theme"
    :ui="{ content: 'max-w-4xl', body: 'p-0 sm:p-0' }"
  >
    <template #actions>
      <FrameworkTabs class="w-40 ms-auto me-8" />
    </template>

    <template #body>
      <div class="flex flex-col gap-2 p-4 sm:px-6 bg-tint border-b border-default">
        <div class="flex items-center gap-2">
          <UIcon :name="studioIcons.link" class="size-4 shrink-0 text-faint" />
          <span class="text-sm font-semibold text-strong">Share link</span>
          <span class="text-sm text-muted truncate hidden sm:block">Opens the editor with this theme applied</span>
        </div>

        <div class="flex items-center gap-2">
          <UInput
            :model-value="link"
            readonly
            class="flex-1 min-w-0"
            :ui="{ base: 'font-mono text-xs py-2' }"
            aria-label="Link to this theme"
            @focus="($event.target as HTMLInputElement).select()"
          />

          <UButton
            :icon="linkCopied ? appConfig.ui.icons.copyCheck : appConfig.ui.icons.copy"
            label="Copy link"
            color="neutral"
            @click="copyThemeLink"
          />
        </div>
      </div>

      <div class="flex flex-col gap-3 p-4 sm:p-6">
        <!-- Its own row, like the share link's title: what to export is a
             choice above the files, not one more tab beside them -->
        <div class="flex items-center gap-2">
          <UIcon :name="studioIcons.export" class="size-4 shrink-0 text-faint" />
          <span class="text-sm font-semibold text-strong">Export as</span>

          <UTabs
            v-model="mode"
            :items="modes"
            :content="false"
            color="neutral"
            size="xs"
            class="w-32"
            :ui="{ trigger: 'basis-0 px-1' }"
            aria-label="Export as"
          />
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <!-- A theme is one file of its own, so its name stands where the
               app's file tabs are -->
          <UFieldGroup v-if="asTheme">
            <UBadge color="neutral" variant="outline" size="lg" label="data-theme=" class="font-mono text-xs" />

            <UInput
              v-model.trim="themeName"
              placeholder="forest"
              aria-label="Theme name"
              :color="validName ? 'neutral' : 'error'"
              :highlight="!validName"
              class="w-36"
              :ui="{ base: 'font-mono text-xs' }"
            />
          </UFieldGroup>

          <template v-else>
            <UButton
              v-for="entry in panes"
              :key="entry.key"
              color="neutral"
              variant="ghost"
              :active="tab === entry.key"
              active-variant="soft"
              :label="entry.filename"
              @click="tab = entry.key"
            >
              <template #leading>
                <ProseCodeIcon :filename="entry.filename" class="size-(--ui-control-icon-size) shrink-0" />
              </template>
            </UButton>
          </template>

          <div class="ms-auto flex items-center gap-2">
            <UButton
              :icon="fileCopied ? appConfig.ui.icons.copyCheck : appConfig.ui.icons.copy"
              label="Copy"
              color="neutral"
              variant="outline"
              :ui="{ base: 'px-1.5 sm:px-2.5', label: 'hidden sm:inline-flex' }"
              :disabled="!pane.code"
              @click="copyFile"
            />

            <UButton
              :icon="studioIcons.download"
              label="Download"
              color="neutral"
              variant="outline"
              class="hidden lg:inline-flex"
              :disabled="!pane.code"
              @click="downloadFile"
            />
          </div>
        </div>

        <!-- A fixed pane height: the files and the highlighter both land after
             the modal paints, a box that sized to them would jump. -->
        <CodePane
          v-if="docs[pane.key]"
          :doc="docs[pane.key]!"
          :ui="{ root: 'my-0', base: 'h-96 whitespace-pre text-xs/5' }"
        />
        <ProsePre
          v-else
          :code="pane.code"
          :copy="false"
          :ui="{ root: 'my-0', base: 'h-96 whitespace-pre text-xs/5' }"
        >
          {{ pane.code }}
        </ProsePre>
      </div>
    </template>
  </UModal>
</template>
