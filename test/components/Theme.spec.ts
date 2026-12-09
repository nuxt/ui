import { describe, expect, test } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import type { ThemeProps, ThemeSlots } from '../../src/runtime/components/Theme.vue'
import Theme from '../../src/runtime/components/Theme.vue'
import { renderEach, componentRender } from '../component-render'
import { h, ref, nextTick, defineComponent } from 'vue'
import { TooltipProvider } from 'reka-ui'
import Button from '../../src/runtime/components/Button.vue'
import Badge from '../../src/runtime/components/Badge.vue'
import Alert from '../../src/runtime/components/Alert.vue'
import Input from '../../src/runtime/components/Input.vue'
import Checkbox from '../../src/runtime/components/Checkbox.vue'
import CheckboxGroup from '../../src/runtime/components/CheckboxGroup.vue'
import Progress from '../../src/runtime/components/Progress.vue'
import FileInput from '../../src/runtime/components/FileInput.vue'
import Tooltip from '../../src/runtime/components/Tooltip.vue'
import Form from '../../src/runtime/components/Form.vue'
import Field from '../../src/runtime/components/Field.vue'
import FieldGroup from '../../src/runtime/components/FieldGroup.vue'
import Avatar from '../../src/runtime/components/Avatar.vue'
import AvatarGroup from '../../src/runtime/components/AvatarGroup.vue'
import type { ButtonProps } from '../../src/runtime/types'
import type { ThemeIcons, ThemeVariants } from '../../src/runtime/types/theme'
import { useThemeConfig } from '../../src/runtime/composables/useComponentProps'

type CaseOptions = { props?: ThemeProps, slots?: ThemeSlots }

describe('Theme', () => {
  renderEach(
    Theme,
    [
    // Props
      [
        'with empty ui',
      {
        props: { ui: {} },
        slots: { default: () => [h(Button, { label: 'Button' })] }
      } satisfies CaseOptions,
      []
      ],
      [
        'with theme applied to button base slot',
      {
        props: { ui: { button: { label: 'text-[#ff0]', root: 'px-[1.234rem]' } } },
        slots: { default: () => [h(Button, { label: 'Button' })] }
      } satisfies CaseOptions,
      ['px-[1.234rem]', 'text-[#ff0]']
      ],
      [
        'with ui prop taking priority over theme',
      {
        props: { ui: { button: { label: 'text-[#ff0]', root: 'px-[1.234rem]' } } },
        slots: { default: () => [h(Button, { label: 'Button', ui: { root: 'px-[2.234rem]' } })] }
      } satisfies CaseOptions,
      ['px-[2.234rem]']
      ],
      [
        'with nested theme overriding outer theme',
      {
        props: { ui: { button: { label: 'text-[#ff0]', root: 'px-[1.234rem]' } } },
        slots: { default: () => [h(Theme, { ui: { button: { label: 'text-[#000]', root: 'px-[2.234rem]' } } }, () => [h(Button, { label: 'Button' })])] }
      } satisfies CaseOptions,
      ['px-[2.234rem]', 'text-[#000]']
      ],
      [
        'with theme applied to badge',
      {
        props: { ui: { badge: { base: 'rounded-[1.234rem]' } } },
        slots: { default: () => [h(Badge, { label: 'Badge' })] }
      } satisfies CaseOptions,
      ['rounded-[1.234rem]']
      ],
      [
        'with theme applied to alert',
      {
        props: { ui: { alert: { root: 'border-[3px]' } } },
        slots: { default: () => [h(Alert, { title: 'Alert' })] }
      } satisfies CaseOptions,
      ['border-[3px]']
      ],
      [
        'with theme applied to multiple component types',
      {
        props: { ui: { button: { root: 'px-[1.234rem]' }, badge: { base: 'rounded-[1.234rem]' } } },
        slots: {
          default: () => [
            h(Button, { label: 'Button' }),
            h(Badge, { label: 'Badge' })
          ]
        }
      } satisfies CaseOptions,
      ['px-[1.234rem]', 'rounded-[1.234rem]']
      ],
      [
        'with theme not affecting unrelated component',
      {
        props: { ui: { badge: { base: 'rounded-[1.234rem]' } } },
        slots: { default: () => [h(Button, { label: 'Button' })] }
      } satisfies CaseOptions,
      []
      ]
    ],
    async (nameOrHtml, options, contains) => {
      const html = await componentRender(nameOrHtml, options, Theme)
      expect(html).toMatchSnapshot()
      contains.forEach((c) => {
        expect(html).toContain(c)
      })
    }
  )

  test('applies theme classes to child component', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :ui="{ button: { root: 'test-theme-class' } }">
          <Button label="Themed" />
        </Theme>
      `
    })

    expect(wrapper.find('button').classes()).toContain('test-theme-class')
  })

  test('child ui prop merges over the theme and wins', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :ui="{ button: { root: 'rounded-full shadow-lg' } }">
          <Button label="Themed" :ui="{ root: 'rounded-none' }" />
        </Theme>
      `
    })

    const classes = wrapper.find('button').classes()
    expect(classes).toContain('rounded-none')
    expect(classes).toContain('shadow-lg')
    expect(classes).not.toContain('rounded-full')
  })

  test('nested theme merges over the outer theme and wins', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :ui="{ button: { root: 'rounded-full shadow-lg' } }">
          <Theme :ui="{ button: { root: 'rounded-xl' } }">
            <Button label="Themed" />
          </Theme>
        </Theme>
      `
    })

    const classes = wrapper.find('button').classes()
    expect(classes).toContain('rounded-xl')
    expect(classes).toContain('shadow-lg')
    expect(classes).not.toContain('rounded-full')
  })

  test('deeply nested themes (3 levels)', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :ui="{ button: { root: 'rounded-full shadow-lg' } }">
          <Theme :ui="{ button: { root: 'rounded-xl ring-2' } }">
            <Theme :ui="{ button: { root: 'rounded-none' } }">
              <Button label="Themed" />
            </Theme>
          </Theme>
        </Theme>
      `
    })

    const classes = wrapper.find('button').classes()
    expect(classes).toContain('rounded-none')
    expect(classes).toContain('shadow-lg')
    expect(classes).toContain('ring-2')
    expect(classes).not.toContain('rounded-xl')
    expect(classes).not.toContain('rounded-full')
  })

  test(':ui wins over the equal padding of an icon-only button', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :ui="{ button: { root: 'p-3' } }">
          <Button icon="i-lucide-plus" square />
        </Theme>
      `
    })

    const classes = wrapper.find('button').classes()
    expect(classes).toContain('p-3')
    expect(classes).not.toContain('px-(--ui-control-py)')
  })

  test('a nested :variants wins over an outer :ui', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :ui="{ button: { root: 'rounded-full' } }">
          <Theme :variants="{ button: { variant: { soft: { root: 'rounded-xl' } } } }">
            <Button label="Soft" variant="soft" />
          </Theme>
        </Theme>
      `
    })

    const classes = wrapper.find('button').classes()
    expect(classes).toContain('rounded-xl')
    expect(classes).not.toContain('rounded-full')
  })

  test('the ui in :props works like :ui', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :props="{ button: { ui: { root: 'rounded-full shadow-lg' } } }">
          <Button label="Themed" :ui="{ root: 'rounded-none' }" />
        </Theme>
      `
    })

    const classes = wrapper.find('button').classes()
    expect(classes).toContain('rounded-none')
    expect(classes).toContain('shadow-lg')
  })

  test('applies theme to multiple children of same type', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :ui="{ button: { root: 'shared-theme-class' } }">
          <Button label="First" />
          <Button label="Second" />
        </Theme>
      `
    })

    const buttons = wrapper.findAll('button')
    expect(buttons).toHaveLength(2)
    buttons.forEach((button) => {
      expect(button.classes()).toContain('shared-theme-class')
    })
  })

  test('applies theme to different component types simultaneously', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button, Badge },
      template: `
        <Theme :ui="{ button: { root: 'button-theme-class' }, badge: { base: 'badge-theme-class' } }">
          <Button label="Themed Button" />
          <Badge label="Themed Badge" />
        </Theme>
      `
    })

    expect(wrapper.find('button').classes()).toContain('button-theme-class')
    expect(wrapper.find('span').classes()).toContain('badge-theme-class')
  })

  test('theme does not leak outside its scope', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <div>
          <Theme :ui="{ button: { root: 'inside-theme-class' } }">
            <Button label="Inside" class="inside-btn" />
          </Theme>
          <Button label="Outside" class="outside-btn" />
        </div>
      `
    })

    expect(wrapper.find('.inside-btn').classes()).toContain('inside-theme-class')
    expect(wrapper.find('.outside-btn').classes()).not.toContain('inside-theme-class')
  })

  test('reacts to theme prop changes', async () => {
    const ui = ref<any>({ button: { root: 'initial-class' } })

    const wrapper = await mountSuspended({
      components: { Theme, Button },
      setup: () => ({ ui }),
      template: `
        <Theme :ui="ui">
          <Button label="Themed" />
        </Theme>
      `
    })

    expect(wrapper.find('button').classes()).toContain('initial-class')

    ui.value = { button: { root: 'updated-class' } }
    await nextTick()

    expect(wrapper.find('button').classes()).toContain('updated-class')
    expect(wrapper.find('button').classes()).not.toContain('initial-class')
  })

  test('applies theme to input component', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Input },
      template: `
        <Theme :ui="{ input: { root: 'input-theme-class' } }">
          <Input placeholder="Themed input" />
        </Theme>
      `
    })

    expect(wrapper.find('[data-slot="input"]').classes()).toContain('input-theme-class')
  })

  test(':props applies prop defaults to child', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :props="{ button: { color: 'error', variant: 'soft' } }">
          <Button label="Themed" />
        </Theme>
      `
    })

    expect(wrapper.find('button').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-error)]', 'bg-accent-soft']))
    expect(wrapper.find('button').classes()).not.toContain('[--ui-accent:var(--ui-primary)]')
  })

  test('explicit prop wins over :props (other theme props still flow through)', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :props="{ button: { color: 'error', variant: 'soft' } }">
          <Button label="Override" color="primary" />
        </Theme>
      `
    })

    expect(wrapper.find('button').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-primary)]', 'bg-accent-soft']))
    expect(wrapper.find('button').classes()).not.toContain('[--ui-accent:var(--ui-error)]')
  })

  test(':props applies to multiple component types simultaneously', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button, Checkbox },
      template: `
        <Theme :props="{ button: { color: 'error', variant: 'soft' }, checkbox: { color: 'success' } }">
          <Button label="Themed Button" />
          <Checkbox model-value label="Themed Checkbox" />
        </Theme>
      `
    })

    expect(wrapper.find('button').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-error)]', 'bg-accent-soft']))
    expect(wrapper.html()).toContain('[--ui-accent:var(--ui-success)]')
  })

  test(':props does not leak outside scope', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <div>
          <Theme :props="{ button: { color: 'error', variant: 'soft' } }">
            <Button label="Inside" class="inside-btn" />
          </Theme>
          <Button label="Outside" class="outside-btn" />
        </div>
      `
    })

    expect(wrapper.find('.inside-btn').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-error)]', 'bg-accent-soft']))
    expect(wrapper.find('.outside-btn').classes()).not.toContain('[--ui-accent:var(--ui-error)]')
  })

  test('nested :props inherits non-overridden keys from outer', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :props="{ button: { color: 'error', variant: 'soft' } }">
          <Button label="Outer" class="outer-btn" />
          <Theme :props="{ button: { color: 'success' } }">
            <Button label="Inner" class="inner-btn" />
          </Theme>
        </Theme>
      `
    })

    expect(wrapper.find('.outer-btn').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-error)]', 'bg-accent-soft']))
    expect(wrapper.find('.inner-btn').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-success)]', 'bg-accent-soft']))
    expect(wrapper.find('.inner-btn').classes()).not.toContain('[--ui-accent:var(--ui-error)]')
  })

  // Real-world layout: an outer `<UTheme :props>` set near the root configures
  // a "global" component (e.g. tooltip), and an inner `<UTheme :props>` further
  // down the tree only overrides a different component (e.g. button). Both
  // should compose: tooltips below the inner theme still inherit the outer's
  // tooltip defaults, and the inner's button override applies only locally.
  test('nested :props inherits across different components', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, TooltipProvider, Tooltip, Button },
      template: `
        <Theme :props="{ tooltip: { arrow: true }, button: { color: 'error', variant: 'soft' } }">
          <TooltipProvider>
            <Theme :props="{ button: { color: 'success' } }">
              <Tooltip text="Inner tooltip" :open="true" :portal="false">
                <Button label="Inner" class="inner-btn" />
              </Tooltip>
            </Theme>
          </TooltipProvider>
        </Theme>
      `
    })

    // Inner button picks up the inner theme's color override, but inherits
    // `variant: 'soft'` from the outer theme (the success scope with the soft classes)
    expect(wrapper.find('.inner-btn').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-success)]', 'bg-accent-soft']))
    expect(wrapper.find('.inner-btn').classes()).not.toContain('[--ui-accent:var(--ui-error)]')

    // Tooltip below the inner theme inherits the outer theme's `arrow: true`
    // because the inner theme didn't touch the `tooltip` key.
    expect(wrapper.find('[data-slot="tooltip-arrow"]').exists()).toBe(true)
  })

  test('reacts to :props changes', async () => {
    const themeProps = ref<{ button: Partial<ButtonProps> }>({ button: { color: 'error', variant: 'soft' } })

    const wrapper = await mountSuspended({
      components: { Theme, Button },
      setup: () => ({ themeProps }),
      template: `
        <Theme :props="themeProps">
          <Button label="Themed" />
        </Theme>
      `
    })

    expect(wrapper.find('button').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-error)]', 'bg-accent-soft']))

    themeProps.value = { button: { color: 'success', variant: 'soft' } }
    await nextTick()

    expect(wrapper.find('button').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-success)]', 'bg-accent-soft']))
    expect(wrapper.find('button').classes()).not.toContain('[--ui-accent:var(--ui-error)]')
  })

  test(':props and :ui work together', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme
          :props="{ button: { color: 'error', variant: 'soft' } }"
          :ui="{ button: { root: 'rounded-full' } }"
        >
          <Button label="Both" />
        </Theme>
      `
    })

    expect(wrapper.find('button').classes()).toEqual(expect.arrayContaining(['[--ui-accent:var(--ui-error)]', 'bg-accent-soft']))
    expect(wrapper.find('button').classes()).toContain('rounded-full')
  })

  // A `class` inside `:props` is merged with the component's own `class` instead
  // of being replaced by it, otherwise any component setting a class would lose
  // the theme class entirely.
  test(':props class merges with an explicit class on the component', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :props="{ button: { class: 'rounded-full' } }">
          <Button label="Themed" class="hidden lg:inline-flex" />
        </Theme>
      `
    })

    const classes = wrapper.find('button').classes()
    expect(classes).toContain('rounded-full')
    expect(classes).toContain('hidden')
    expect(classes).toContain('lg:inline-flex')
  })

  test(':props class is overridden by a conflicting explicit class', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :props="{ button: { class: 'rounded-full' } }">
          <Button label="Themed" class="rounded-none" />
        </Theme>
      `
    })

    const classes = wrapper.find('button').classes()
    expect(classes).toContain('rounded-none')
    expect(classes).not.toContain('rounded-full')
  })

  // Boolean values supplied via `:props` must reach a Reka primitive root through
  // `useForwardProps`. This is the path where Vue's auto-casting of unset Boolean
  // props would otherwise turn the proxy result into `false` and silently swallow
  // the theme value — the test pins down that the proxy + forwarder cooperate.
  test(':props forwards a boolean to a reka primitive root (tooltip arrow)', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, TooltipProvider, Tooltip },
      template: `
        <Theme :props="{ tooltip: { arrow: true } }">
          <TooltipProvider>
            <Tooltip text="Themed" :open="true" :portal="false" />
          </TooltipProvider>
        </Theme>
      `
    })

    expect(wrapper.find('[data-slot="tooltip-arrow"]').exists()).toBe(true)
  })

  // Without a `<UTheme :props>` ancestor, an unset Boolean prop must stay unset
  // so the underlying Reka primitive's own default applies. The proxy gates the
  // `_props` fallback on `withDefaults` having a real default, otherwise Vue's
  // auto-cast `false` would leak through.
  test('bare component does not pass Vue auto-cast `false` to reka primitive', async () => {
    const wrapper = await mountSuspended({
      components: { TooltipProvider, Tooltip },
      template: `
        <TooltipProvider>
          <Tooltip text="Bare" :open="true" :portal="false" />
        </TooltipProvider>
      `
    })

    expect(wrapper.find('[data-slot="tooltip-arrow"]').exists()).toBe(false)
  })

  // `useFormField` must receive the raw `_props` rather than the
  // `useComponentProps` proxy, otherwise `<UTheme :props>` defaults would shadow
  // values injected by `<UField>` (size, name, disabled, error...). This test
  // locks down the precedence: explicit Field context > `<UTheme :props>`.
  test(':props on a child of <UField> still honors field injection', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Field, Checkbox },
      template: `
        <Theme :props="{ checkbox: { color: 'success', size: 'xs' } }">
          <Field label="Accept" size="xl">
            <Checkbox model-value />
          </Field>
        </Theme>
      `
    })

    // theme `color` flows through the proxy onto the checkbox
    expect(wrapper.html()).toContain('[--ui-accent:var(--ui-success)]')
    // Field label is wired up
    expect(wrapper.text()).toContain('Accept')
    // Field-injected `size` (xl) wins over `<UTheme :props>` size (xs).
    // `useFormField` reads `_props.size` (raw, undefined here) so it falls back
    // to the Field context — proving the proxy isn't shadowing field injection.
    expect([...wrapper.find('[data-slot="checkbox-container"]').element.parentElement!.classList]).toContain('[--ui-control-box:var(--ui-control-box-xl)]')
    expect([...wrapper.find('[data-slot="checkbox-container"]').element.parentElement!.classList]).not.toContain('[--ui-control-box:var(--ui-control-box-xs)]')
  })

  // Field validation errors must always win over `<UTheme :props>` color.
  // `useFormField` reads raw `_props` and short-circuits to `'error'` when a
  // validation message is present, so the proxy fallback in
  // `color: color.value ?? props.color` never runs.
  test('Field validation error overrides :props color', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Field, Checkbox },
      template: `
        <Theme :props="{ checkbox: { color: 'success' } }">
          <Field label="Required" error="This field is required">
            <Checkbox model-value />
          </Field>
        </Theme>
      `
    })

    expect(wrapper.html()).toContain('[--ui-accent:var(--ui-error)]')
    expect(wrapper.html()).not.toContain('[--ui-accent:var(--ui-success)]')
  })

  // `highlight` and `disabled` are Boolean props, which Vue auto-casts to
  // `false` when unset. `useFormField` normalizes them back to `undefined` so
  // the `highlight.value ?? props.highlight` fallback isn't short-circuited on
  // `false` — otherwise `<UTheme :props>` never reaches any form control.
  test(':props highlight reaches a form control', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Checkbox },
      template: `
        <Theme :props="{ checkbox: { highlight: true } }">
          <Checkbox label="Accept" />
        </Theme>
      `
    })

    expect([...wrapper.find('[data-slot="checkbox-container"]').element.parentElement!.classList]).toContain('[--ui-accent:var(--ui-primary)]')
    expect(wrapper.find('button[role="checkbox"]').classes()).toContain('ring-accent')
    expect(wrapper.find('button[role="checkbox"]').classes()).not.toContain('ring-strong')
  })

  // A theme-provided `disabled` must disable the control, not only paint it as
  // disabled. Regressed when only the `tv()` call read the resolved value while
  // the template kept binding the raw `useFormField` ref.
  test(':props disabled disables a control instead of only styling it', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, FileInput },
      template: `
        <Theme :props="{ fileInput: { disabled: true } }">
          <FileInput />
        </Theme>
      `
    })

    expect(wrapper.html()).toContain('cursor-not-allowed')
    expect(wrapper.find('input[type="file"]').attributes('disabled')).toBeDefined()
    expect(wrapper.find('[data-slot="file-input-trigger"]').attributes('disabled')).toBeDefined()
  })

  // `<UForm disabled>` is the closer context and must keep winning over an
  // explicit `:disabled="false"` resolved through the proxy.
  test('Form disabled wins over :props disabled', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Form, Checkbox },
      template: `
        <Theme :props="{ checkbox: { disabled: false } }">
          <Form :state="{}" disabled>
            <Checkbox label="Accept" />
          </Form>
        </Theme>
      `
    })

    expect(wrapper.find('button[role="checkbox"]').attributes('disabled')).toBeDefined()
  })

  // CheckboxGroup resolves `color`/`size`/`highlight` once and forwards them to
  // every child Checkbox, so a theme set on the group has to reach the items.
  test(':props color on a checkbox group reaches its items', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, CheckboxGroup },
      template: `
        <Theme :props="{ checkboxGroup: { color: 'success' } }">
          <CheckboxGroup :items="[{ label: 'A', value: 'a' }]" :model-value="['a']" />
        </Theme>
      `
    })

    expect(wrapper.html()).toContain('[--ui-accent:var(--ui-success)]')
    expect(wrapper.html()).not.toContain('[--ui-accent:var(--ui-primary)]')
  })

  // Progress styles an unknown color inline, so it has to know the ones a Theme adds
  test(':variants color on a progress is a known color', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Progress },
      template: `
        <Theme :variants="{ progress: { color: { teal: { indicator: 'bg-[#0f0]' } } } }">
          <Progress color="teal" :model-value="50" />
        </Theme>
      `
    })

    const indicator = wrapper.find('[data-slot="progress-indicator"]')
    expect(indicator.classes()).toContain('bg-[#0f0]')
    expect(indicator.attributes('style') ?? '').not.toContain('background-color')
  })

  // The group forwards the Checkbox slots of its `ui` to every item, the ones a
  // Theme sets included, which only the group's resolved classes carry
  test(':props ui on a checkbox group reaches its items', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, CheckboxGroup },
      template: `
        <Theme :props="{ checkboxGroup: { ui: { checkbox: 'rounded-full' } } }">
          <CheckboxGroup :items="[{ label: 'A', value: 'a' }]" :ui="{ checkbox: 'shadow-lg' }" />
        </Theme>
      `
    })

    const checkbox = wrapper.find('button[role="checkbox"]').classes()
    expect(checkbox).toContain('rounded-full')
    expect(checkbox).toContain('shadow-lg')
  })

  // The group resolves `color` once and hands it to every child, so a Field
  // validation error has to beat `<UTheme :props>` on the items too, not just on
  // the group root.
  test('Field error overrides :props color on a checkbox group', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Field, CheckboxGroup },
      template: `
        <Theme :props="{ checkboxGroup: { color: 'success' } }">
          <Field label="Pick one" error="This field is required">
            <CheckboxGroup :items="[{ label: 'A', value: 'a' }]" :model-value="['a']" />
          </Field>
        </Theme>
      `
    })

    expect(wrapper.html()).toContain('[--ui-accent:var(--ui-error)]')
    expect(wrapper.html()).not.toContain('[--ui-accent:var(--ui-success)]')
  })

  // `useFieldGroup` shares the same closer-context-wins fallback as
  // `useFormField` (`_props.size ?? fieldGroup.size`). A child Button inside
  // `<UFieldGroup>` must take its size from the wrapping group, not from
  // `<UTheme :props="{ button: { size } }">`. Regressed once when components
  // were passing the proxy `props` to `useFieldGroup` instead of `_props`.
  test('FieldGroup size wins over :props button size', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, FieldGroup, Button },
      template: `
        <Theme :props="{ button: { size: 'xs' } }">
          <FieldGroup size="xl">
            <Button label="Save" />
          </FieldGroup>
        </Theme>
      `
    })

    const btn = wrapper.find('button')
    expect(btn.classes()).toContain('text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)')
    expect(btn.classes()).not.toContain('text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)')
  })

  // `useAvatarGroup` follows the same pattern: `<UAvatarGroup size>` is the
  // closer context and must beat `<UTheme :props="{ avatar: { size } }">`.
  test('AvatarGroup size wins over :props avatar size', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, AvatarGroup, Avatar },
      template: `
        <Theme :props="{ avatar: { size: 'xs' } }">
          <AvatarGroup size="xl">
            <Avatar src="https://example.com/a.png" />
            <Avatar src="https://example.com/b.png" />
          </AvatarGroup>
        </Theme>
      `
    })

    const avatars = wrapper.findAll('span[data-slot="avatar-group-base"]')
    expect(avatars.length).toBeGreaterThan(0)
    avatars.forEach((avatar) => {
      expect(avatar.classes()).toContain('size-10')
      expect(avatar.classes()).not.toContain('size-6')
    })
  })

  test('reactivity: toggling a boolean in :props re-renders the reka primitive', async () => {
    const themeProps = ref<{ tooltip: { arrow?: boolean } }>({ tooltip: { arrow: false } })

    const wrapper = await mountSuspended({
      components: { Theme, TooltipProvider, Tooltip },
      setup: () => ({ themeProps }),
      template: `
        <Theme :props="themeProps">
          <TooltipProvider>
            <Tooltip text="Themed" :open="true" :portal="false" />
          </TooltipProvider>
        </Theme>
      `
    })

    expect(wrapper.find('[data-slot="tooltip-arrow"]').exists()).toBe(false)

    themeProps.value = { tooltip: { arrow: true } }
    await nextTick()

    expect(wrapper.find('[data-slot="tooltip-arrow"]').exists()).toBe(true)
  })

  test(':variants and :icons are typed after the themes and the icon keys', () => {
    const variants: ThemeVariants = {
      button: { variant: { soft: { root: 'rounded-full' } }, color: { tertiary: { root: '[--ui-accent:var(--ui-tertiary)]' } } }
    }
    const icons: ThemeIcons = { close: 'i-lucide-circle-x', custom: 'i-lucide-star' }

    // @ts-expect-error `notASlot` is not a Button slot
    const wrong: ThemeVariants = { button: { variant: { soft: { notASlot: 'rounded-full' } } } }

    expect([variants, icons, wrong]).toHaveLength(3)
  })

  test(':variants changes the classes of one variant value', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :variants="{ button: { variant: { soft: { root: 'rounded-full' } } } }">
          <Button label="Soft" variant="soft" />
          <Button label="Solid" />
        </Theme>
      `
    })

    const [soft, solid] = wrapper.findAll('button')
    expect(soft!.classes()).toContain('rounded-full')
    expect(solid!.classes()).not.toContain('rounded-full')
  })

  test(':variants adds a variant value', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :variants="{ button: { color: { tertiary: { root: '[--ui-accent:var(--ui-tertiary)]' } } } }">
          <Button label="Tertiary" color="tertiary" />
        </Theme>
      `
    })

    expect(wrapper.find('button').classes()).toContain('[--ui-accent:var(--ui-tertiary)]')
  })

  test('nested :variants override the outer value and keep the others', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :variants="{ button: { variant: { soft: { root: 'rounded-full' }, outline: { root: 'rounded-none' } } } }">
          <Theme :variants="{ button: { variant: { soft: { root: 'rounded-xl' } } } }">
            <Button label="Soft" variant="soft" />
            <Button label="Outline" variant="outline" />
          </Theme>
        </Theme>
      `
    })

    const [soft, outline] = wrapper.findAll('button')
    expect(soft!.classes()).toContain('rounded-xl')
    expect(soft!.classes()).not.toContain('rounded-full')
    expect(outline!.classes()).toContain('rounded-none')
  })

  test('nested :variants merge over an inherited array of classes and win', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <Theme :variants="{ button: { variant: { soft: { root: ['rounded-full', 'shadow-lg'] } } } }">
          <Theme :variants="{ button: { variant: { soft: { root: ['rounded-xl'] } } } }">
            <Button label="Soft" variant="soft" />
          </Theme>
        </Theme>
      `
    })

    const classes = wrapper.find('button').classes()
    expect(classes).toContain('rounded-xl')
    expect(classes).toContain('shadow-lg')
    expect(classes).not.toContain('rounded-full')
  })

  test(':variants does not leak outside scope', async () => {
    const wrapper = await mountSuspended({
      components: { Theme, Button },
      template: `
        <div>
          <Theme :variants="{ button: { variant: { soft: { root: 'rounded-full' } } } }">
            <Button label="Inside" variant="soft" />
          </Theme>
          <Button label="Outside" variant="soft" />
        </div>
      `
    })

    const [inside, outside] = wrapper.findAll('button')
    expect(inside!.classes()).toContain('rounded-full')
    expect(outside!.classes()).not.toContain('rounded-full')
  })

  test(':icons overrides icons for its subtree', async () => {
    const IconProbe = defineComponent({
      setup() {
        const appConfig = useThemeConfig()
        return () => h('span', { 'data-icon': appConfig.ui.icons.close }, appConfig.ui.icons.check)
      }
    })

    const wrapper = await mountSuspended({
      components: { Theme, IconProbe },
      template: `
        <div>
          <Theme :icons="{ close: 'i-lucide-circle-x' }">
            <IconProbe />
          </Theme>
          <IconProbe />
        </div>
      `
    })

    const [inside, outside] = wrapper.findAll('span')
    expect(inside!.attributes('data-icon')).toBe('i-lucide-circle-x')
    expect(inside!.text()).toBe(outside!.text())
    expect(outside!.attributes('data-icon')).toBe('i-lucide-x')
  })
})
