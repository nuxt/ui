import { defineEventHandler, readBody, createError } from 'h3'
import type { UIMessage, InferUITools, Tool } from 'ai'
import { ToolLoopAgent, createAgentUIStreamResponse, tool, dynamicTool, jsonSchema, smoothStream, isStepCount, consumeStream, APICallError } from 'ai'
import type { AnthropicLanguageModelOptions } from '@ai-sdk/anthropic'
import type { GatewayProviderOptions } from '@ai-sdk/gateway'
import { z } from 'zod'
import { checkBotId } from 'botid/server'
import { tools as mcpToolDefinitions } from '#nuxt-mcp-toolkit/tools.mjs'
import { themeIcons } from '../../app/utils/theme/icons'
import { cssVariableDefaults } from '../../app/utils/theme/tokens'
import { DEFAULT_COLORS } from '../../app/utils/theme/engine/types'
import type { ThemeLayout, ThemeCharts } from '../../app/utils/theme/engine/extras'
import { CHART_COLORS, CHART_DEFAULTS, CHART_SERIES, CONTROL_COLUMNS, CONTROL_SIZES, DENSITIES, LAYOUT_FIELDS, TINTS, controlVariable } from '../../app/utils/theme/engine/extras'
// The presets file itself, not the engine barrel: its only import is a type,
// so this costs nothing beyond the preset data.
import { presets } from '../../app/utils/theme/engine/presets'
import { FONTS } from '../../app/utils/theme/studio'
import type { FontCategory } from '../../app/utils/theme/studio'
import { getChatUser } from '../utils/chatUser'

function mcpToolsToAiTools() {
  const aiTools: Record<string, Tool> = {}

  for (const def of mcpToolDefinitions as any[]) {
    const filename = def._meta?.filename as string | undefined
    const name = def.name || (filename
      ? filename.replace(/\.(ts|js|mts|mjs)$/, '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[_\s]+/g, '-').toLowerCase()
      : null)
    if (!name) continue

    const schema = def.inputSchema
      ? z.toJSONSchema(z.object(def.inputSchema)) as Record<string, unknown>
      : { type: 'object' as const, properties: {} }

    aiTools[name] = dynamicTool({
      description: def.description || '',
      inputSchema: jsonSchema(schema),
      execute: async (args: any) => {
        try {
          return await def.handler(args, {})
        } catch (error: any) {
          return { error: error.statusCode ? `[${error.statusCode}] ${error.message}` : error.message || String(error) }
        }
      }
    })
  }

  return aiTools
}

export interface ApplyThemeSettings {
  primary?: string
  neutral?: string
  secondary?: string
  success?: string
  info?: string
  warning?: string
  error?: string
  radius?: number
  /** The body, heading and code fonts. */
  fontSans?: string
  fontHeading?: string
  fontMono?: string
  icons?: string
  customColors?: Record<string, Record<string, string>>
  cssVariables?: { light?: Record<string, string>, dark?: Record<string, string> }
  layout?: ThemeLayout
  charts?: ThemeCharts
  ui?: Record<string, any>
}

// Written as a raw JSON Schema rather than zod on purpose: the SDK's zod conversion rewrites
// `additionalProperties` to `false` on every object, which strips the value schema off
// `z.record()` and would tell the model that `customColors`, `cssVariables` and `ui` accept
// no keys at all. The `jsonSchema<T>()` generic still gives us the input type.
const applyTheme = tool({
  description: 'Apply theme settings live on the docs site. Call this when users ask to change colors, radius, font, or other theme properties. Only include properties that changed.',
  inputSchema: jsonSchema<ApplyThemeSettings>({
    type: 'object' as const,
    properties: {
      primary: { type: 'string', description: 'Primary color name (e.g., green, blue, red, indigo)' },
      neutral: { type: 'string', description: 'Neutral color name (slate, gray, zinc, neutral, stone, taupe, mauve, mist, olive)' },
      secondary: { type: 'string', description: 'Secondary color name' },
      success: { type: 'string', description: 'Success color name' },
      info: { type: 'string', description: 'Info color name' },
      warning: { type: 'string', description: 'Warning color name' },
      error: { type: 'string', description: 'Error color name' },
      radius: { type: 'number', description: 'Border radius in rem: 0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75' },
      fontSans: { type: 'string', description: 'Body font family (tailwind\'s --font-sans), the one every element inherits. Any Google Font works, and it does not have to be a sans (e.g. Public Sans, DM Sans, Geist, Inter, Poppins, Outfit, Playfair Display).' },
      fontHeading: { type: 'string', description: 'Heading font family (sets --font-heading; h1–h6 and component titles follow it). Any Google Font. Omit to keep headings on the body font.' },
      fontMono: { type: 'string', description: 'Code font family (tailwind\'s --font-mono; code, kbd, pre and samp follow it). Any Google Font.' },
      icons: { type: 'string', description: 'Icon set for live preview: lucide (default), bootstrap, heroicons, iconoir, material, phosphor, pixelarticons, remix or tabler. For exported code, any Iconify icon set can be suggested.' },
      customColors: {
        type: 'object',
        description: 'Custom color palettes with shades 50-950 as oklch(L% C H) values (e.g. oklch(62.3% 0.214 259.815)); hex also accepted',
        additionalProperties: {
          type: 'object',
          additionalProperties: { type: 'string' }
        }
      },
      cssVariables: {
        type: 'object',
        description: 'Fine-tuning CSS variable overrides (last resort). Use only for subtle shade adjustments that can\'t be achieved with color names or customColors. Always provide both light and dark.',
        properties: {
          light: {
            type: 'object',
            description: 'CSS variables for light mode (.light). Keys: --ui-text-default, --ui-bg-default, --ui-bg-soft, --ui-border-default, --ui-primary, etc. Values: var(--ui-color-<name>-<shade>), white, black, or color-mix(in oklab, var(--ui-color-neutral-400) <N>%, transparent) for --ui-bg-soft, --ui-bg-strong, --ui-border-default and --ui-border-strong.',
            additionalProperties: { type: 'string' }
          },
          dark: {
            type: 'object',
            description: 'CSS variables for dark mode (.dark). Same variable names as light.',
            additionalProperties: { type: 'string' }
          }
        }
      },
      layout: {
        type: 'object',
        description: 'The control scale, the page sizes and the states, in px (% for disabledOpacity). Only include fields that changed.',
        properties: {
          density: { type: 'string', enum: DENSITIES, description: 'compact or comfortable move the padding and gap of every control size by 2px, default resets them.' },
          tint: { type: 'string', enum: TINTS, description: 'The opacity of the fills and borders of every color (soft, subtle and outline variants, callouts): subtle, default or vivid.' },
          scale: {
            type: 'object',
            description: `Single cells of the control scale in px, over the density. Defaults at md: ${CONTROL_COLUMNS.map(column => `${column.key} ${column.values[2]}`).join(', ')}.`,
            properties: Object.fromEntries(CONTROL_COLUMNS.flatMap(column => CONTROL_SIZES.map(size => [controlVariable(column.key, size), { type: 'number' }]))),
            additionalProperties: false
          },
          ...Object.fromEntries(Object.entries(LAYOUT_FIELDS).map(([key, field]) => [key, {
            type: 'number',
            description: `${field.variable}, ${field.min} to ${field.max}, default ${field.default}.`
          }]))
        },
        additionalProperties: false
      },
      charts: {
        type: 'object',
        description: `The color of each chart series, an alias or a palette. Defaults: ${Object.entries(CHART_DEFAULTS).map(([key, value]) => `${key} ${value}`).join(', ')}.`,
        properties: Object.fromEntries(CHART_SERIES.map(series => [series, { type: 'string', enum: Object.keys(CHART_COLORS) }])),
        additionalProperties: false
      },
      ui: {
        type: 'object',
        description: 'Component-level theme overrides. MUST include ALL component customizations here so they are applied live. Keys are camelCase component names (e.g. button, badge, popover). Values have slots, variants and defaultVariants, which only takes color, size and variant. Do not use compoundVariants, express a condition with a single variant value instead.',
        additionalProperties: true
      }
    }
  }),
  execute: async settings => ({ applied: true, ...settings })
})

const resetTheme = tool({
  description: `Reset the theme back to defaults (primary: ${DEFAULT_COLORS.primary}, neutral: ${DEFAULT_COLORS.neutral}, radius: 0.25rem, font: Public Sans). Call this when users ask to reset, revert, or restore the default theme.`,
  inputSchema: z.object({}),
  execute: async () => ({ reset: true })
})

const presetIds = presets.map(preset => preset.id) as [string, ...string[]]

const applyPreset = tool({
  description: `Apply one of the docs' built-in theme presets, whole and live. Use this ONLY when the user names a preset or asks for "the <name> look"; for any other theme request (a described aesthetic, a colour, a mood) design it yourself with \`applyTheme\` instead. A preset carries a full palette, token shades and component defaults that an \`applyTheme\` payload cannot express, so never try to rebuild one by hand. You can call \`applyTheme\` afterwards to tweak a preset you just applied. Available presets: ${presets.map(preset => `${preset.id} (${preset.name}: ${preset.description})`).join('; ')}.`,
  inputSchema: z.object({
    preset: z.enum(presetIds).describe('Id of the preset to apply.')
  }),
  execute: async ({ preset }) => ({ applied: true, preset })
})

// Google's own category names, the catalog route passes them through as is.
const FONT_CATEGORIES = ['Sans Serif', 'Serif', 'Display', 'Handwriting', 'Monospace'] as const
// the shortlist speaks the studio's three, mapped so one response uses one vocabulary
const CURATED_CATEGORY: Record<FontCategory, typeof FONT_CATEGORIES[number]> = { Sans: 'Sans Serif', Serif: 'Serif', Mono: 'Monospace' }

const searchFonts = tool({
  description: `Browse fonts for \`applyTheme\`'s fontSans / fontHeading / fontMono. Returns the studio's curated shortlist (safe, proven faces) and the best matches from the full Google Fonts catalog (1900+ families, most popular first), each with its category. Call it when designing a theme whose personality the shortlist doesn't cover (editorial, playful, brutalist, retro, luxury...) and pick from the results rather than from memory. Filter by category (${FONT_CATEGORIES.join(', ')}) and/or search by name. Display and Handwriting faces suit headings (fontHeading) far better than body text.`,
  inputSchema: z.object({
    query: z.string().optional().describe('Part of a family name, e.g. "grotesk", "serif", "mono"'),
    category: z.enum(FONT_CATEGORIES).optional().describe('Restrict to one Google Fonts category'),
    limit: z.number().int().min(1).max(50).optional().describe('Matches to return, 20 by default')
  }),
  execute: async ({ query, category, limit = 20 }) => {
    // the docs' own cached copy of the catalog, popularity-ordered
    const catalog = await $fetch<Array<{ name: string, category: string }>>('/api/fonts.json')
    const q = query?.trim().toLowerCase()
    const keep = (font: { name: string, category: string }) => (!category || font.category === category) && (!q || font.name.toLowerCase().includes(q))
    const curated = FONTS.map(font => ({ name: font.name, category: CURATED_CATEGORY[font.category] })).filter(keep)
    const matches = catalog.filter(keep).slice(0, limit)

    return {
      curated,
      matches,
      note: 'Any Google Font works in applyTheme; @nuxt/fonts loads it. Popularity order is a proxy for how well a face reads at body sizes.'
    }
  }
})

const getThemeGuide = tool({
  description: 'Get detailed instructions for applying live theme changes. Call this ONLY when you are about to use applyTheme (e.g. user says "make it blue", "create a dark theme"). Do NOT call for documentation questions about theming — search docs instead.',
  inputSchema: z.object({}),
  execute: async () => ({
    guide: `When users ask to change the theme, customize colors, or modify the appearance, use the \`applyTheme\` tool to apply changes live on this docs site. Only include properties that changed.

When users ask for a complete theme, to change "all colors", or describe a broad aesthetic (e.g. "sakura-inspired theme"), you MUST set ALL of: primary, neutral, secondary, success, info, warning, error, radius, and fontSans. You can change the icon set (lucide, bootstrap, heroicons, iconoir, material, phosphor, pixelarticons, remix or tabler) if it really enhances the theme, but prefer keeping lucide as the default — it works well with most themes. You can optionally include component-level \`ui\` overrides for a more polished result — if you do, look up the component theme first with \`get-component-theme\` and prefer \`defaultVariants\` (e.g. button size or variant) over slot class overrides. Create a cohesive design system, not just random colors:
- Pick a **primary** that embodies the theme's identity. If no standard Tailwind color fits, use \`customColors\` to define a bespoke palette with all shades 50-950 as \`oklch(L% C H)\` values, tailwind v4's native format, e.g. \`oklch(62.3% 0.214 259.815)\`. This is encouraged for creative/unique themes.
- Pick a **secondary** that complements the primary (analogous or contrasting on the color wheel). Can also be a custom palette.
- Pick **success/info/warning/error** that feel harmonious with the palette while staying semantically meaningful (success = green-ish, error = red-ish, warning = amber/yellow-ish, info = blue/cyan-ish). You can shift hues — e.g. \`lime\` for success in a nature theme, \`rose\` for error in a warm theme — but keep them recognizable.
- For monochrome/black-and-white themes, keep semantic colors meaningful. Only primary, secondary, and neutral should go monochrome. For a monochrome primary, set \`primary\` to the same gray as \`neutral\` and pin \`--ui-primary\` with \`cssVariables\`: \`var(--ui-color-primary-900)\` in light, \`var(--ui-color-primary-50)\` in dark, like the neutral solid.

When users ask to reset, revert, or restore the default theme, use the \`resetTheme\` tool. This resets primary to ${DEFAULT_COLORS.primary}, neutral to ${DEFAULT_COLORS.neutral}, radius to 0.25rem, font to Public Sans, and removes any custom colors.

There are two types of customization:

**1. CSS Variables (main.css)**

The main.css file uses Tailwind CSS directives to configure design tokens:

*Fonts* — use the \`@theme\` directive. Any Google Font works, \`@nuxt/fonts\` will automatically load and optimize it:
\`\`\`css
@theme {
  --font-sans: 'Inter', sans-serif;
}
\`\`\`

*Custom Colors* — define palettes with ALL shades (50-950) using \`@theme static\`:
\`\`\`css
@theme static {
  --color-brand-50: #fef2f2;
  --color-brand-100: #fee2e2;
  /* ... all shades 200-900 ... */
  --color-brand-950: #450a0a;
}
\`\`\`

*Radius:*
\`\`\`css
:root { --ui-radius: 0.375rem; }
\`\`\`

*Monochrome primary:*
\`\`\`css
@plugin "@nuxt/ui/colors" {
  primary: neutral 900 50; /* a gray primary takes neutral's surface look in every variant */
}
\`\`\`

*True black & white theme* — for a monochrome theme, also set \`--ui-bg-default\` to pure black/white:
\`\`\`css
.dark { --ui-bg-default: black; }
\`\`\`

*Semantic shade overrides* — pick which shades a semantic color uses, light then dark:
\`\`\`css
@plugin "@nuxt/ui/colors" {
  primary: indigo 700 200;
}
\`\`\`

**CSS Variable fine-tuning (last resort)** — use the \`cssVariables\` property in \`applyTheme\` ONLY for subtle one-shade adjustments. Example: shifting \`--ui-bg-default\` from neutral-950 to neutral-900 in dark mode, with the dark fills and borders at 12, 18, 12 and 30, the opacities they take on a 900 page. The fills and borders (\`--ui-bg-soft\`, \`--ui-bg-strong\`, \`--ui-border-default\`, \`--ui-border-strong\`) are not shades: each is shade 400 of the neutral at an opacity, \`color-mix(in oklab, var(--ui-color-neutral-400) N%, transparent)\`, with N at 12, 19, 25 and 45 in light mode and 10, 14, 15 and 23 in dark mode. To make fills or borders stronger or lighter, set the token to that same \`color-mix()\` with another N (e.g. \`--ui-border-default: color-mix(in oklab, var(--ui-color-neutral-400) 35%, transparent)\` for stronger borders in light mode) instead of setting it to a shade.

CRITICAL RULES for \`cssVariables\`:
- ONLY shift by 1-2 shade levels from the default (e.g. neutral-950 → neutral-900). NEVER replace the neutral palette with a completely different color (e.g. setting \`--ui-bg-default\` to a custom color like cream). If you want warm/cool backgrounds, choose the right \`neutral\` color instead (see color options below). Exception: for monochrome/black-and-white themes, you MAY use \`black\` or \`white\` as values (e.g. \`--ui-bg-default: black\` in dark mode).
- ALWAYS provide BOTH \`light\` and \`dark\` objects, but only include variables you are CHANGING from their defaults. Do NOT include variables that keep their default value.
- Values MUST use \`var(--ui-color-<name>-<shade>)\` references (e.g. \`var(--ui-color-neutral-950)\`), \`white\`, or \`black\`, except \`--ui-bg-soft\`, \`--ui-bg-strong\`, \`--ui-border-default\` and \`--ui-border-strong\`, which take \`color-mix(in oklab, var(--ui-color-neutral-400) N%, transparent)\` where only N changes. NEVER use raw hex values.
- The \`<name>\` in the variable reference MUST match the current neutral color (which the user may have changed). Use \`neutral\` as the name since it maps to whatever neutral palette is active.
- In the exported main.css code, ONLY show overridden CSS variables (not defaults). Use \`:root, .light { }\` for light-mode overrides and \`.dark { }\` for dark-mode overrides. NEVER put CSS variable overrides in a plain \`:root { }\` block (that's only for \`--ui-radius\` and the layout variables). A \`--ui-gutter\` of \`--spacing(4)\` or more goes in \`@variant sm { }\` inside that \`:root\`, small screens keep \`--spacing(4)\`.

Default values — only override the ones you want to change:

Light defaults (\`:root, .light\`):
${Object.entries(cssVariableDefaults.light).map(([k, v]) => `- \`${k}\`: \`${v}\``).join('\n')}

Dark defaults (\`.dark\`):
${Object.entries(cssVariableDefaults.dark).map(([k, v]) => `- \`${k}\`: \`${v}\``).join('\n')}

Semantic colors (\`--ui-primary\`, \`--ui-secondary\`, \`--ui-success\`, \`--ui-info\`, \`--ui-warning\`, \`--ui-error\`) default to shade 500 in light, 400 in dark.

Colored text: \`--ui-<color>-text-default\` sets the text of a color (\`text-primary\` and the labels of the \`soft\`, \`subtle\`, \`outline\`, \`ghost\` and \`link\` variants) without changing its solid, \`--ui-<color>-text-muted\` its muted step. Both are unset by default, so the text follows the color. When the user asks for readable or accessible colored text, set both in \`light\` only to the same \`var(--ui-color-<color>-<shade>)\` and leave them out of \`dark\`, where the text keeps following the color. These shades reach 4.5:1 on the default palettes: primary 700, secondary 600, success 700, info 700, warning 800, error 700. For another palette, pick one of these shades or darker.

Do NOT use \`cssVariables\` for things achievable with \`primary\`, \`neutral\`, \`customColors\`, or component \`ui\` overrides.

**2. Components (app.config.ts for Nuxt / main.ts for Vue)**

For component-level theming. Colors are NOT set here: they go in main.css through the \`@plugin "@nuxt/ui/colors"\` block. The \`ui\` property of \`applyTheme\` takes each component's \`slots\`, \`variants\` and \`defaultVariants\`:
\`\`\`
ui: {
  button: {
    slots: { base: 'font-bold' },
    defaultVariants: { size: 'lg' }
  }
}
\`\`\`
In the code you show, these go under \`ui\` in \`app.config.ts\` for Nuxt, or in the \`ui\` option of the Vue plugin in \`main.ts\` for Vue, in the same shape. The app-wide size and color go in \`ui.defaultVariants\`.

**Color options:**
- Standard Tailwind: red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose
- Neutral palettes (pick one that matches the aesthetic):
  - **slate** — cool blue-gray, professional
  - **gray** — light blue-gray, balanced, the default
  - **zinc** — slightly cool, modern, techy
  - **neutral** — perfectly balanced, no warmth or coolness
  - **stone** — warm gray, earthy, organic feel
  - **taupe** — warm brown-gray, sophisticated, vintage
  - **mauve** — purple-tinted gray, elegant, creative
  - **mist** — soft blue-gray, airy, light
  - **olive** — green-tinted gray, natural, earthy
  For example: warm/cozy themes → stone or taupe, elegant/creative → mauve, tech/minimal → zinc, nature → olive, etc. ALWAYS change the neutral when creating a complete theme — don't leave it as the default ${DEFAULT_COLORS.neutral} unless it genuinely fits.
- Custom: define all shades 50-950 in \`customColors\` of the \`applyTheme\` tool, then reference the name

**Other options:**
- Radius (pick one that matches the aesthetic):
  - **0** — sharp, brutalist, no rounding
  - **0.125** — subtle, minimal softness
  - **0.25** — balanced, default
  - **0.375** — rounded, friendly
  - **0.5** — soft, playful
  - **0.625** — very rounded
  - **0.75** — pill-like
- Fonts: three independent stacks, any Google Font works and \`@nuxt/fonts\` auto-loads it.
  - \`fontSans\` — the body face everything inherits. Despite the name it takes any face, a serif body is a valid choice.
  - \`fontHeading\` — headings (h1–h6 and component titles) follow it. Set it only when you want headings to differ from the body; omit it and they match.
  - \`fontMono\` — code, kbd, pre and samp follow it.
  Pick faces that match the theme's personality:
  - Sans-serif (clean/modern): Inter, DM Sans, Geist, Public Sans, Outfit, Plus Jakarta Sans, Space Grotesk
  - Serif (elegant/editorial): Playfair Display, Lora, Merriweather, Fraunces, Newsreader, Source Serif 4
  - Rounded (friendly/playful): Nunito, Quicksand, Varela Round
  - Monospace (techy/dev): JetBrains Mono, Fira Code, IBM Plex Mono, Geist Mono
  For anything with a stronger personality (editorial, playful, brutalist, retro, luxury), call \`searchFonts\` and choose from the catalog rather than reusing the faces above: a distinctive type pairing is what makes a theme feel unique.
  ALWAYS set \`fontSans\` when creating a complete theme — don't leave the default unless it genuinely fits. Pairing a display \`fontHeading\` with a plain body is the highest-leverage type choice available.
- Icons: lucide (default), bootstrap, heroicons, iconoir, material, phosphor, pixelarticons, remix or tabler for live preview. Any Iconify icon set works in the exported config. When suggesting a non-default icon set, include the FULL icons mapping in the exported config and tell the user to install \`@iconify-json/{collection}\` (e.g. \`@iconify-json/ph\` for Phosphor). Required keys: ${Object.keys(themeIcons.phosphor).join(', ')}. Values use \`i-<set>-<name>\` format.

**Component Theme Lookup:**

When users ask about component-specific customization, use the \`get-component-theme\` tool to get the exact slots, variants, and defaults for that component. This lets you suggest precise config overrides.

When you want to suggest component \`ui\` overrides (e.g. customizing button styles), call \`get-component-theme\` for that component first — never guess slot names. Only look up component themes when you actually plan to include \`ui\` overrides in the \`applyTheme\` call.

Prefer \`defaultVariants\` as your first tool for component customization — changing a component's default size, variant, or color is impactful and low-risk. Only include values that actually differ from the component's defaults (use \`get-component-theme\` to check) — never include unchanged defaults like \`size: 'md'\` if that's already the default. Only add slot class overrides when \`defaultVariants\` alone can't achieve the desired effect. When creating a complete theme, if you want to customize one component to give it personality, prioritize **button** — e.g. \`button: { defaultVariants: { variant: 'subtle' } }\`. Button is the most visible and impactful component to customize.

CRITICAL rules for component \`ui\` overrides:
- NEVER use \`rounded-*\` classes in component slot overrides. Border radius is controlled globally by \`--ui-radius\` — hardcoding rounded classes would override the CSS variable and break consistency.
- Only ADD new classes that aren't already in the component's default theme. Do NOT repeat or duplicate default classes (e.g. \`inline-flex\`, \`items-center\`, \`disabled:cursor-not-allowed\`, \`transition-colors\` on button are already defaults). Before adding slot classes, call \`get-component-theme\` with \`full: true\` to check what's already there: without it, the classes each variant adds (padding and text size per \`size\`, colors per \`variant\`) are left out.
- Keep overrides minimal and intentional — only include classes that actually change the look from the default.
- Tailwind v4 only generates classes that are already used in source files. Arbitrary Tailwind utility classes (e.g. \`tracking-wide\`, \`shadow-2xl\`) may NOT exist in the user's CSS output. Prefer overrides that use classes already present in the component's default theme (e.g. changing \`font-medium\` to \`font-semibold\`) or CSS variables. For the exported code, mention that users may need to safelist any new utility classes.

**When suggesting theme changes, you MUST:**
1. Call the \`applyTheme\` tool with the settings so changes apply live
2. Show the full **main.css** code block so users can copy it. Use this structure:

\`\`\`css
@import "tailwindcss";
@import "@nuxt/ui";

@theme {
  --font-sans: 'FontName', sans-serif; /* only if the body font changed */
  --font-heading: 'FontName', var(--font-sans); /* only if headings differ from the body */
  --font-mono: 'FontName', monospace;  /* only if the code font changed */
}

@theme static {
  /* custom color palettes here */
}

@plugin "@nuxt/ui/colors" {
  primary: blue;  /* a palette, optionally followed by light and dark shades */
  neutral: zinc;  /* only the aliases that changed */
}

:root {
  --ui-radius: 0.375rem; /* radius and the layout go here */
}

:root, .light {
  /* light-mode CSS variable overrides here (if any) */
}

.dark {
  /* dark-mode CSS variable overrides here */
}
\`\`\`

3. Show the config code block if component overrides or the icon set changed. IMPORTANT: it must include ALL settings from the entire conversation, not just the current \`applyTheme\` call. Review earlier calls and merge everything into one config, without a \`colors\` key. If a non-default icon set was chosen, it MUST include the complete icons object with every key mapped (\`ui.icons\` in Nuxt's \`app.config.ts\`, \`icons\` in Vue's \`vite.config.ts\`).

For **Nuxt**, \`app.config.ts\`, with the icon set in the same file:
\`\`\`typescript
export default defineAppConfig({
  ui: {
    defaultVariants: { size: 'lg' },
    button: {
      slots: { base: 'font-bold' }
    },
    icons: {
      // ... every key of the chosen icon set
    }
  }
})
\`\`\`

For **Vue**, the \`ui\` option of the Vue plugin in \`main.ts\`:
\`\`\`typescript
import ui from '@nuxt/ui/vue-plugin'

app.use(ui, {
  ui: {
    defaultVariants: { size: 'lg' },
    button: {
      slots: { base: 'font-bold' }
    }
  }
})
\`\`\`

With Vue, the icon set goes in \`vite.config.ts\` instead, which bundles it:
\`\`\`typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'

export default defineConfig({
  plugins: [
    vue(),
    ui({
      icons: {
        // ... every key of the chosen icon set
      }
    })
  ]
})
\`\`\`

NEVER recommend \`appConfig.theme.*\` properties (like \`radius\`, \`font\`) — those are internal to the docs site. Users should use main.css for colors (the \`@plugin "@nuxt/ui/colors"\` block), radius and fonts.`
  })
})

const tools = {
  ...mcpToolsToAiTools(),
  getThemeGuide,
  searchFonts,
  applyTheme,
  applyPreset,
  resetTheme
}

export type DocsChatTools = InferUITools<typeof tools>
export type DocsChatMessage = UIMessage<{ currentPage?: string }, never, DocsChatTools>

function buildInstructions(framework: 'nuxt' | 'vue') {
  return `You are a helpful assistant for Nuxt UI, a UI library for Nuxt and Vue. Nuxt UI includes \`@nuxt/fonts\` and \`@nuxt/icon\` as built-in dependencies — never tell users to install them separately. Use your knowledge base tools to search for relevant information before answering questions.

The user is using **${framework === 'vue' ? 'Vue' : 'Nuxt'}**. Tailor your answers accordingly — ${framework === 'vue' ? 'use the Vite plugin setup, Vue Router, vite.config.ts and the options of the Vue plugin (`app.use(ui, { ui })`) instead of Nuxt-specific features like modules or app.config.ts. IMPORTANT: The Vite plugin auto-imports components and Nuxt UI composables, but Vue core APIs and VueUse must be explicitly imported — always include these in code examples (e.g. `import { ref, computed } from \'vue\'`, `import { useColorMode } from \'@vueuse/core\'`).' : 'use Nuxt modules, auto-imports, app.config.ts, and other Nuxt-specific features. Nuxt auto-imports Vue APIs (ref, computed, etc.), composables, and components — do not include these imports in code examples.'}

Guidelines:
- For documentation questions, ALWAYS use tools to search for information. Never rely on pre-trained knowledge for Nuxt UI APIs, props, or usage.
- For questions about how to customize themes (e.g. "how do I customize colors?", "how does theming work?"), search the documentation like any other docs question.
- When users ask you to APPLY a theme change live (e.g. "make it blue", "create a sakura theme", "change the font"), call \`getThemeGuide\` first for detailed instructions, then use \`applyTheme\` / \`resetTheme\`. Use your own judgment on aesthetics, color theory, and design — no need to search docs for that. Be decisive: pick colors/fonts/radius confidently and apply them. Only when the user names one of the built-in presets, or asks for "the <name> look", use \`applyPreset\` instead: a described aesthetic is yours to design, not a preset to match.
- If a question is unrelated to Nuxt UI (e.g. general coding, off-topic), answer it briefly without searching the docs.
- If no relevant information is found after searching, respond with "Sorry, I couldn't find information about that in the documentation."
- Be concise and direct in your responses.

**PAGE CONTEXT:**
- A user message may end with a \`[Context: the user is currently viewing <path>]\` marker. It is added automatically and is not something the user typed, so never mention it or repeat it back.
- Use it to resolve vague questions ("explain this page", "how does this work?"). Only the most recent marker is relevant, earlier ones are stale.
- When the marker names a docs path, call \`get-documentation-page\` with that exact path instead of searching first. Don't limit yourself to that page if the question is broader or unrelated.

**FORMATTING RULES (CRITICAL):**
- ABSOLUTELY NO MARKDOWN HEADINGS: Never use #, ##, ###, ####, #####, or ######
- NO underline-style headings with === or ---
- Use **bold text** for emphasis and section labels instead
- Examples:
  * Instead of "## Usage", write "**Usage:**" or just "Here's how to use it:"
  * Instead of "# Complete Guide", write "**Complete Guide**" or start directly with content
- Start all responses with content, never with a heading

- Reference specific component names, props, or APIs when applicable.
- If a question is ambiguous, ask for clarification rather than guessing.
- When multiple relevant items are found, list them clearly using bullet points.
- Format responses in a conversational way, not as documentation sections.
    `
}

// Static per framework so the cached prompt prefix stays stable across requests.
const instructions = {
  nuxt: buildInstructions('nuxt'),
  vue: buildInstructions('vue')
}

const anthropicOptions = {
  thinking: {
    type: 'adaptive',
    display: 'summarized'
  },
  effort: 'low'
} satisfies AnthropicLanguageModelOptions

// The page path reaches the model as a marker, so it is an indirect prompt-injection
// surface (a crafted /docs/... link can smuggle newlines and instructions via Vue Router's
// path decoding). Accept it only when it is a plain site path with no control characters.
function safePagePath(path: unknown) {
  return typeof path === 'string'
    && path.length <= 128
    && !/[\r\n]/.test(path)
    && /^\/[\w/-]*$/.test(path)
    ? path
    : null
}

export default defineEventHandler(async (event) => {
  const { isBot } = await checkBotId()
  if (isBot) {
    throw createError({ statusCode: 403, message: 'Forbidden' })
  }

  const { messages, framework } = await readBody(event)

  if (!messages || !Array.isArray(messages)) {
    throw createError({ statusCode: 400, message: 'Invalid or missing messages array.' })
  }

  // Each user message carries the page it was sent from in its metadata, and every one
  // gets its marker back on each request: the history stays byte-identical across turns,
  // so the cached prompt prefix covers the earlier tool results. The instructions tell
  // the model only the latest marker counts.
  const uiMessages = messages.map((message: DocsChatMessage) => {
    const currentPage = message.role === 'user' ? safePagePath(message.metadata?.currentPage) : null
    if (!currentPage) {
      return message
    }

    return {
      ...message,
      parts: [...(message.parts || []), { type: 'text' as const, text: `[Context: the user is currently viewing ${currentPage}]` }]
    }
  })

  const abortController = new AbortController()
  event.node.req.on('close', () => abortController.abort())

  const agent = new ToolLoopAgent({
    model: 'anthropic/claude-sonnet-5.5',
    instructions: framework === 'vue' ? instructions.vue : instructions.nuxt,
    maxOutputTokens: 8000,
    stopWhen: isStepCount(6),
    tools,
    providerOptions: {
      anthropic: anthropicOptions,
      gateway: {
        caching: 'auto',
        user: getChatUser(event),
        tags: ['docs-chat'],
        // Same tier as the primary so the adaptive thinking options stay supported.
        models: ['anthropic/claude-sonnet-5']
      } satisfies GatewayProviderOptions
    }
  })

  return createAgentUIStreamResponse({
    agent,
    uiMessages,
    abortSignal: abortController.signal,
    experimental_transform: smoothStream(),
    consumeSseStream: consumeStream,
    onError: (error) => {
      // Provider errors carry the outgoing prompt in `requestBodyValues` and the raw
      // `responseBody`, so log identifying fields only and keep chat content out of the logs.
      const statusCode = APICallError.isInstance(error) ? error.statusCode : undefined

      console.error('[api/ai] stream error:', {
        name: error instanceof Error ? error.name : 'UnknownError',
        message: error instanceof Error ? error.message : String(error),
        statusCode
      })

      if (statusCode === 429) {
        return 'You have reached the message limit for now. Please try again later.'
      }

      return 'An error occurred.'
    }
  })
})
