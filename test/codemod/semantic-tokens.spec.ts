import { describe, expect, it } from 'vitest'
import { migrate } from '../../src/codemod'

const run = (code: string, filename = 'app.vue') => migrate(code, filename, { sections: ['semantic-tokens', 'heading-font', 'container-width'] })

describe('semantic-tokens', () => {
  it('renames classes in templates', () => {
    const { code, reports } = run(`<template>
  <h2 class="text-highlighted font-bold">Title</h2>
  <div class="bg-elevated hover:bg-accented md:hover:bg-elevated/50 hover:bg-elevated/75">
    <p class="text-dimmed text-muted text-toned text-sm">Text</p>
  </div>
  <div class="ring ring-accented divide-y divide-muted border-t-muted bg-inverted text-inverted !bg-muted" />
  <div class="bg-default ring-bg text-default outline-primary/25 from-elevated to-accented" />
  <ULink active-class="text-highlighted" inactive-class="text-toned" />
</template>
`)
    expect(code).toBe(`<template>
  <h2 class="text-strong font-bold">Title</h2>
  <div class="bg-soft hover:bg-strong md:hover:bg-tint hover:bg-soft/75">
    <p class="text-faint text-muted text-default text-sm">Text</p>
  </div>
  <div class="ring ring-strong divide-y divide-default border-t-default bg-neutral text-contrast !bg-tint" />
  <div class="bg-default ring-bg text-default outline-focus from-soft to-strong" />
  <ULink active-class="text-strong" inactive-class="text-default" />
</template>
`)
    expect(reports).toEqual([])
  })

  it('renames classes in expressions and scripts', () => {
    const { code, reports } = run(`<script setup lang="ts">
const classes = ['bg-elevated', active ? 'text-highlighted' : 'text-dimmed']
const tone = \`bg-\${color}\`
</script>

<template>
  <UCard :ui="{ root: 'bg-elevated', header: 'border-b border-muted' }" :class="{ 'bg-muted': active }" />
  <div :style="{ color: 'var(--ui-text-highlighted)' }" style="background: var(--ui-bg)" />
</template>
`)
    expect(code).toContain(`['bg-soft', active ? 'text-strong' : 'text-faint']`)
    expect(code).toContain(`:ui="{ root: 'bg-soft', header: 'border-b border-default' }" :class="{ 'bg-tint': active }"`)
    expect(code).toContain(`:style="{ color: 'var(--ui-text-strong)' }" style="background: var(--ui-bg-default)"`)
    expect(reports.map(report => report.line)).toEqual([3])
  })

  it('renames app config classes', () => {
    const { code } = run(`export default defineAppConfig({
  ui: {
    card: { slots: { root: 'bg-elevated ring-accented' } },
    button: { compoundVariants: [{ color: 'neutral', class: { base: 'hover:bg-accented/75' } }] }
  }
})
`, 'app.config.ts')
    expect(code).toContain(`root: 'bg-soft ring-strong'`)
    expect(code).toContain(`base: 'hover:bg-strong/75'`)
  })

  it('renames variables and `@apply` in stylesheets, reports what needs a look', () => {
    const { code, reports } = run(`@import "tailwindcss";
@import "@nuxt/ui";

:root {
  --ui-bg: white;
  --ui-text: var(--ui-color-neutral-700);
  --ui-text-muted: var(--ui-color-neutral-500);
  --ui-border-accented: var(--ui-color-neutral-300);
  --ui-bg-elevated: color-mix(in oklab, var(--ui-color-neutral-400) 12%, transparent);
  --ui-border-muted: var(--ui-color-neutral-200);
}

.card {
  @apply bg-elevated text-highlighted;
  color: var(--ui-text-dimmed);
}

@layer theme {
  :root {
    --ui-radius: 0.5rem;
  }
}
`, 'main.css')
    expect(code).toBe(`@import "tailwindcss";
@import "@nuxt/ui";

:root {
  --ui-bg-default: white;
  --ui-text-default: var(--ui-color-neutral-700);
  --ui-text-muted: var(--ui-color-neutral-500);
  --ui-border-strong: var(--ui-color-neutral-300);
  --ui-bg-soft: color-mix(in oklab, var(--ui-color-neutral-400) 12%, transparent);
  --ui-border-muted: var(--ui-color-neutral-200);
}

.card {
  @apply bg-soft text-strong;
  color: var(--ui-text-faint);
}

@layer theme {
  :root {
    --ui-radius: 0.5rem;
  }
}
`)
    expect(reports.map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [8, '`--ui-border-strong`'],
      [10, '`--ui-border-muted`'],
      [18, 'The']
    ])
  })

  it('reports overrides of merged tokens without moving them', () => {
    const { code, reports } = run(`<template>
  <UFooter class="bg-inverted [--ui-border-inverted:white]" :style="{ color: 'var(--ui-bg-inverted)' }" />
</template>
`)
    expect(code).toContain(`class="bg-neutral [--ui-border-inverted:white]"`)
    expect(code).toContain(`var(--ui-neutral)`)
    expect(reports.map(report => report.message.split('.')[0])).toEqual(['`--ui-border-inverted` is removed'])

    const bound = run(`<template>
  <UFooter :class="['bg-inverted [--ui-border-inverted:white]']" :style="{ '--ui-bg-muted': 'red', color: 'var(--ui-bg-muted)' }" />
</template>

<script setup lang="ts">
const footer = 'dark:[--ui-text-toned:white]'
document.body.style.setProperty('--ui-border-muted', 'red')
const read = getComputedStyle(document.body).getPropertyValue('--ui-border-muted')
</script>
`)
    expect(bound.code).toContain(`'bg-neutral [--ui-border-inverted:white]'`)
    expect(bound.code).toContain(`{ '--ui-bg-muted': 'red', color: 'var(--ui-bg-tint)' }`)
    expect(bound.code).toContain(`'dark:[--ui-text-toned:white]'`)
    expect(bound.code).toContain(`setProperty('--ui-border-muted', 'red')`)
    expect(bound.code).toContain(`getPropertyValue('--ui-border-default')`)
    expect(bound.reports.map(report => report.message.split(' ')[0])).toEqual(['`--ui-border-inverted`', '`--ui-bg-muted`', '`--ui-text-toned`', '`--ui-border-muted`'])
  })

  it('moves merged tokens a rule sets to the same value as the other one', () => {
    const { code, reports } = run(`:root {
  --ui-bg-inverted: var(--ui-color-neutral-950);
  --ui-border: #ededed;
  --ui-border-muted: #ededed;
  --ui-text: var(--ui-color-neutral-950);
  --ui-text-toned: #393c41;
  --ui-border-inverted: var(--ui-color-neutral-950);
}

.dark {
  --ui-bg-inverted: white;
}
`, 'main.css')
    expect(code).toBe(`:root {
  --ui-neutral: var(--ui-color-neutral-950);
  --ui-border-default: #ededed;
  --ui-text-default: var(--ui-color-neutral-950);
  --ui-text-toned: #393c41;
}

.dark {
  --ui-bg-inverted: white;
}
`)
    expect(reports.map(report => report.message.split(' ')[0])).toEqual(['`--ui-border-default`', '`--ui-text-toned`', '`--ui-bg-inverted`'])
    expect(run(`<template>
  <div style="--ui-bg-inverted: black; --ui-border-inverted: black" />
</template>
`).code).toContain(`style="--ui-neutral: black; "`)
    const masked = run(`<template>
  <div style="--ui-bg-inverted: white; --x: ';--ui-border-inverted: white;'" />
  <div style="--ui-bg-inverted: white; --ui-bg-inverted: white;" />
</template>
`)
    expect(masked.code).toContain(`style="--ui-bg-inverted: white; --x: ';--ui-border-inverted: white;'"`)
    expect(masked.code).toContain(`style="--ui-bg-inverted: white; --ui-bg-inverted: white;"`)
    expect(masked.reports.map(report => report.line)).toEqual([2, 2, 3, 3])
    expect(run(`<template>
  <div style="--ui-bg-inverted\\ x: white; --ui-border-inverted: white" />
</template>
`).code).toContain(`style="--ui-bg-inverted\\ x: white; --ui-border-inverted: white"`)
  })

  it('renames `--font-heading` and `--ui-container`', () => {
    const { code } = run(`@theme {
  --font-heading: 'Outfit', sans-serif;
}

:root {
  --ui-container: var(--container-8xl);
}

h1 {
  @apply font-heading max-w-(--ui-container);
}
`, 'main.css')
    expect(code).toBe(`@theme {
  --font-display: 'Outfit', sans-serif;
}

:root {
  --ui-container-width: var(--container-8xl);
}

h1 {
  @apply font-display max-w-(--ui-container-width);
}
`)
  })

  it('leaves the v5 `--font-heading` alone once `--font-display` is declared', () => {
    const source = `@theme {
  --font-display: 'Outfit', sans-serif;
  --font-heading: var(--font-display);
}

h1 {
  @apply font-heading;
}
`
    expect(run(source, 'main.css').code).toBe(source)
  })

  it('finds the end of `@layer theme` past braces in strings and comments', () => {
    const { reports } = run(`.x\\" {}
@layer theme {
  .icon { content: "}"; }
  /* } */
  :root { --ui-radius: 1rem; }
}
@layer theme { .a { content: "{"; } }
:root { --ui-radius: 1rem; }
`, 'main.css')
    expect(reports.filter(report => report.message.includes('@layer base')).map(report => report.line)).toEqual([2])
    expect(run('@layer theme { .x\\"\\} {} :root { --ui-radius: 1rem; } }\n', 'main.css').reports.some(report => report.message.includes('@layer base'))).toBe(true)
    expect(run('.x\\" {} @layer theme { :root { --ui-radius: 1rem; } }\n', 'main.css').reports.some(report => report.message.includes('@layer base'))).toBe(true)
  })

  it('leaves v5 names and module paths alone', () => {
    const source = `<script setup lang="ts">
import theme from '#build/ui/bg-muted'
</script>

<template>
  <div class="text-strong bg-soft bg-tint border-default ring-neutral text-muted bg-muted-foo" />
</template>
`
    expect(run(source).code).toBe(source)
  })
})
