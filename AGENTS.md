# AGENTS.md

This file provides guidance for AI coding agents working on the Nuxt UI repository.

## Project Overview

Nuxt UI is a component library built on [UI SDK](https://ui-sdk.dev) and [Tailwind CSS](https://tailwindcss.com/), with its own variants engine in `src/runtime/utils/tv.ts`. It provides accessible, themeable components for both Nuxt and Vue applications.

## v5 Branch

This is the `v5` branch, where breaking changes land. Non-breaking work targets `v4`, and `v5` is rebased on top of `v4` regularly. The rebase rewrites the history of `v5`, so a branch opened against it has to be rebased after each sync. Releases from this branch are alphas, then betas once the API is frozen, published under the `next` npm tag.

Every breaking change must keep four places in sync in the same PR:

- **Migration guide**: add a section under "Changes from v4" in [docs/content/docs/1.getting-started/3.migration.md](docs/content/docs/1.getting-started/3.migration.md) with a `diff` showing the before and after. If part of the change can't be applied by a find-and-replace (call-site dependent, a semantics flip, user CSS selectors, non-literal `:ui` objects), say so in the section: the codemod and the `migrate-nuxt-ui-v4-to-v5` skill are both derived from this file.
- **Codemod**: when part of the section is mechanical, add a migration in `src/codemod/migrations/<section-anchor>.ts` (run by `npx @nuxt/ui migrate`) with tests in `test/codemod/`. It rewrites what the `diff` shows and reports what the section says a find-and-replace can't apply.
- **Tracking issue**: link the PR in the checklist of [nuxt/ui#6918](https://github.com/nuxt/ui/issues/6918).
- **Roadmap**: tick the matching item in the [v5 roadmap discussion](https://github.com/nuxt/ui/discussions/6610), or add it if it was not planned.

The docs of this branch go live with the first alpha, so the `Soon` badge convention below does not apply here. Don't add one to a docs heading, and drop it when a `v4` docs change that carries one lands on `v5`.

## Project Structure

```
src/
├── runtime/
│   ├── components/     # Vue components (PascalCase.vue)
│   ├── composables/    # Composables (use*.ts)
│   ├── parts/          # Styled UI SDK parts (kebab-case.ts)
│   ├── theme/          # Variants themes (kebab-case.ts)
│   ├── types/          # TypeScript types
│   └── utils/          # Utility functions
├── codemod/            # `npx @nuxt/ui migrate`, one migration per migration guide section
├── cli.ts              # The `nuxt-ui` bin
└── module.ts
test/
├── bundle/             # Bundle size fixtures (`pnpm run size`)
├── components/         # Component tests (*.spec.ts)
│   └── __snapshots__/  # Auto-generated snapshots
└── component-render.ts
docs/
└── content/docs/2.components/  # Documentation (*.md)
playgrounds/
└── nuxt/app/pages/components/  # Playground pages
```

## Commands

```bash
pnpm run dev:prepare  # Generate type stubs (run after install)
pnpm run dev          # Nuxt playground
pnpm run dev:vue      # Vue playground
pnpm run repl         # REPL playground
pnpm run docs         # Documentation site
pnpm run lint         # Check linting
pnpm run lint:fix     # Fix linting
pnpm run typecheck    # Type checking
pnpm run test         # Run tests
pnpm run size         # Build test/bundle apps and print their JS/CSS sizes
```

## Key Conventions

- **Conventional commits**: All commit messages must follow [conventional commits](https://conventionalcommits.org) (e.g. `fix(Button): resolve hover state`, `feat(Dialog): add fullscreen prop`).
- **Semantic colors**: Use `text-default`, `bg-soft`, etc. — never raw Tailwind palette colors like `text-gray-500`.
- **`Soon` badge on docs headings**: PRs that introduce a new feature or fix often add `:badge{label="Soon" class="align-text-top"}` to the relevant docs heading. This is intentional: the docs site redeploys on merge, but the feature only ships on the next npm release — the badge bridges that gap. Do NOT flag this as inconsistent in reviews. See [documentation.md](.github/contributing/documentation.md) for details.
- **Two build adapters**: Build-side changes (templates, auto-imports, icons, component detection, build plugins) must be checked against both adapters: `src/module.ts` for Nuxt, `src/unplugin.ts` and `src/plugins/*` for Vue. Shared logic belongs in `src/utils/`. In code that runs from the published build, only the two entry files may resolve paths from `import.meta.url`, since bundled files can land in any output chunk. Everything else anchors on `runtimeDir`.

## Library Source (`src/` and `test/`)

The following conventions and references apply **only** when working on files in `src/` or `test/`. They do not apply to `docs/`, `playgrounds/`, or other directories.

### References

Load these based on your task. **Do not load all files at once** — only load what's relevant.

| File | Topics |
|------|--------|
| **[.github/contributing/component-structure.md](.github/contributing/component-structure.md)** | Vue component file patterns, props/slots/emits interfaces, script setup |
| **[.github/contributing/theme-structure.md](.github/contributing/theme-structure.md)** | Theme files, slots, variants, compoundVariants |
| **[.github/contributing/testing.md](.github/contributing/testing.md)** | Vitest patterns, snapshot testing, accessibility testing |
| **[.github/contributing/documentation.md](.github/contributing/documentation.md)** | Component docs structure, MDC syntax, examples |

### Code Conventions

| Convention | Description |
|------------|-------------|
| Type imports | Always separate: `import type { X }` on its own line |
| Props defaults | Use `withDefaults()` for runtime, JSDoc `@defaultValue` for docs |
| Template slots | Every element styled by a slot carries `data-slot="<component>-<slot>"`, and the outermost one the component name alone (`data-slot="card"`, `data-slot="card-header"`). The `nuxt-ui/data-slot-namespace` lint rule writes them from the `ui.<slot>()` on each tag, so `pnpm run lint:fix` keeps them right. Prose components emit none. |
| `data-slot` on root | A caller-supplied `data-slot` must win on the component's **root** (component's own value as fallback); inner elements keep theirs. Single-root components with default `inheritAttrs` get this free via Vue fallthrough. For `inheritAttrs: false`, place the default before the root's `v-bind` (`data-slot="card" v-bind="$attrs"`), or read `($attrs['data-slot'] as string \| undefined) ?? 'card'` on the root when `$attrs` is forwarded to an inner element. See [component-structure.md](.github/contributing/component-structure.md#data-slot-on-the-root). |
| Computed ui | Always use `computed(() => tv(theme, overrides.value)(...))` for reactive theming, with `const overrides = useComponentOverrides((ui: X['AppConfig']['ui']) => ui.<name>)`: it reads the entry from `app.config.ui` and from each `<UTheme>` around the component, which the engine stacks nearest last, and carries `<UTheme unstyled>`, the app's merge config and prefix to the engine and types the variant values the app adds. Read the rest of the `ui` config (icons) through `const appConfig = useThemeConfig() as X['AppConfig']`, never `useAppConfig()` |
| Theme defaults | Wrap raw props with `useComponentProps(name, _props, theme)` to resolve the priority chain (explicit prop > `<UTheme :props>` > `<UTheme :props>` `'*'` > `app.config.ui.<name>.defaultVariants` > `app.config.ui.defaultVariants` > `withDefaults`). `props.ui` holds the component's own `ui` only, a `<UTheme :ui>` reaches the engine as a level of overrides — read `props.ui?.<slot>` in templates. The theme's `defaultVariants` still only feed `tv()` class resolution; the proxy reads them to apply `'*'` only where the default is `primary` / `md`. Pass the **raw** `_props` (not the proxy) to `useFormField` / `useButtonGroup` / `useAvatarGroup` so their injection precedence (closer context wins) stays correct. |
| Form/group fallback | When consuming `size` / `color` / `highlight` from `useFormField`, `useButtonGroup`, or `useAvatarGroup`, always fall back to the proxy in `tv()` calls: `size: size.value ?? props.size`, `color: color.value ?? props.color`, `highlight: highlight.value ?? props.highlight`. This gives the full precedence `explicit > group/formField > <UTheme :props> > <UTheme :props> '*' > app.config.ui.<name>.defaultVariants > app.config.ui.defaultVariants > withDefaults`. Without the `?? props.X` fallback, `<UTheme :props>` is silently dropped when the closer context (Field/ButtonGroup/AvatarGroup) is absent. The group itself provides what was set for it, read from `useComponentProps(name, _props)` without `theme`, so the `'*'` defaults aren't passed down as its own value and a child's own `<UTheme :props>` key still wins. |
| Semantic colors | Use `text-default`, `bg-soft`, etc. - never Tailwind palette |
| Logical properties (RTL) | Use logical utilities (`ms/me`, `ps/pe`, `start/end`, `text-start/end`, `border-s/e`, `rounded-s/e`) not physical (`ml/mr`, `left/right`, `text-left/right`) so components work in RTL by default. `transform`/`cursor`/gradients/transitions need explicit `rtl:` counterparts. See [theme-structure.md](.github/contributing/theme-structure.md#logical-properties-rtl). |
| UI SDK props | Use `useForwardProps(props, keys, emits?)` from `composables/useForwardProps` to forward props to a UI SDK part, so `<UTheme :props>` defaults reach it. Apps never import `@ui-sdk/vue`: re-export the types and controllers they need. |
| UI SDK parts | A component with parts has a module in `src/runtime/parts/` that styles them with `styledParts`, exported as `@nuxt/ui/<name>`. The component calls its `use<Name>Parts(ui, () => props.ui)`, and UI SDK's parts take the classes and the `data-slot` from there. |
| `controller` | Read it through a computed, `computed(() => props.controller ?? ownController)`, so one passed later or swapped takes over, and expose it. |
| Form components | Use `useFormField` and `useButtonGroup` composables |

## Component Creation Workflow

Copy this checklist and track progress when creating a new component:

```
Component: [name]
Progress:
- [ ] 1. Implement component in src/runtime/components/
- [ ] 2. Create theme in src/runtime/theme/ and export it from its index.ts
- [ ] 3. Export types from src/runtime/types/index.ts
- [ ] 4. Register in ThemeDefaults interface (src/runtime/types/theme.ts)
- [ ] 5. Write tests in test/components/
- [ ] 6. Create docs in docs/content/docs/2.components/
- [ ] 7. Add playground page
- [ ] 8. Run pnpm run lint
- [ ] 9. Run pnpm run typecheck
- [ ] 10. Run pnpm run test
```

### PR Review Checklist

When reviewing PRs that touch `src/` or `test/`, verify:

```
PR Review:
- [ ] Component follows existing patterns (see .github/contributing/)
- [ ] Theme uses semantic colors, not Tailwind palette
- [ ] Tests cover props, slots, and accessibility
- [ ] Documentation includes Usage, Examples, and API sections
- [ ] Conventional commit message format
- [ ] All checks pass (lint, typecheck, test)
```

**Do NOT flag as issues:**
- `:badge{label="Soon"}` on docs headings in PRs adding new features/fixes (intentional — bridges the gap between docs deploy on merge and feature shipping on next npm release).

## Before Submitting

- [ ] `pnpm run lint` passes
- [ ] `pnpm run typecheck` passes
- [ ] `pnpm run test` passes
- [ ] Documentation is updated if applicable
- [ ] Commit message follows conventional commits
- [ ] PR description follows [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md) (linked issue, type of change, description, checklist)

Multiple commits are fine — PRs are squash merged, so no need to rebase or force push.

## Resources

- [Contribution Guide](https://ui.nuxt.com/getting-started/contribution)
- [Nuxt UI GitHub](https://github.com/nuxt/ui)
