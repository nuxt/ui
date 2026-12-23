import type { Context, ElementNode } from '../ast'
import type { Migration } from '..'
import type { ComponentRename } from '../renames'
import { renameComponents } from '../renames'
import { attributesOf } from '../components'

/** `<UInputMenu mode="autocomplete">`, which becomes an Autocomplete. */
export function isAutocomplete(element: ElementNode): boolean {
  return attributesOf(element).some(attribute => attribute.name === 'mode' && attribute.kind === 'static' && attribute.value?.value === 'autocomplete')
}

const SECTION = 'renamed-components'

/** `{ Props: 'DialogProps' }` for `Modal` gives `{ ModalProps: 'DialogProps' }`. */
function types(from: string, to: string, suffixes: string[], extra: Record<string, string> = {}): Record<string, string> {
  return { ...Object.fromEntries(suffixes.map(suffix => [`${from}${suffix}`, `${to}${suffix}`])), ...extra }
}

const PES = ['Props', 'Emits', 'Slots']

/** The v4 components renamed in v5, with the types that keep their shape under the new name. DateInput, TimeInput and OtpInput have no locale messages. */
export const RENAMED: Record<string, ComponentRename> = {
  CommandPalette: { to: 'Command', types: types('CommandPalette', 'Command', [...PES, 'Item', 'Group']) },
  // `ContentNavigationItem` is the data `mapContentNavigation` takes, it keeps its name
  ContentNavigation: { to: 'NavigationAccordion', types: types('ContentNavigation', 'NavigationAccordion', PES, { ContentNavigationItem: 'ContentNavigationItem' }) },
  ContentSurround: { to: 'PageSurround', types: types('ContentSurround', 'PageSurround', ['Props', 'Slots', 'Link']), slots: true },
  ContentToc: { to: 'PageToc', types: types('ContentToc', 'PageToc', [...PES, 'Link']) },
  FieldGroup: { to: 'ButtonGroup', types: types('FieldGroup', 'ButtonGroup', ['Props', 'Slots']) },
  FileUpload: { to: 'FileInput', types: types('FileUpload', 'FileInput', PES) },
  FormField: { to: 'Field', types: types('FormField', 'Field', ['Props', 'Slots']) },
  InputDate: { to: 'DateInput', types: types('InputDate', 'DateInput', PES), locale: false },
  InputMenu: { to: 'Combobox', types: types('InputMenu', 'Combobox', [...PES, 'Item']) },
  InputNumber: { to: 'NumberInput', types: types('InputNumber', 'NumberInput', PES) },
  InputRating: { to: 'Rating', types: types('InputRating', 'Rating', PES) },
  InputTime: { to: 'TimeInput', types: types('InputTime', 'TimeInput', PES), locale: false },
  Modal: { to: 'Dialog', types: types('Modal', 'Dialog', PES) },
  PinInput: { to: 'OtpInput', types: types('PinInput', 'OtpInput', PES), locale: false },
  ProgressGroup: { to: 'MeterGroup', types: types('ProgressGroup', 'MeterGroup', ['Props', 'Slots', 'Item']) },
  Splitter: { to: 'Resizable', types: types('Splitter', 'Resizable', [...PES, 'Item']) }
}

/** Renames the components, their `app.config.ts` keys, locale namespaces, imports and types. `InputMenu` with `mode="autocomplete"` is left to `merged-and-removed-components`. */
function run(ctx: Context) {
  renameComponents(ctx, SECTION, RENAMED, (element, component) => component === 'InputMenu' && isAutocomplete(element))
}

export default {
  section: SECTION,
  run
} satisfies Migration
