// Keep in sync with the actual named exports from each composable file.
// Used by both the Nuxt module (`addImports`) and Vite plugin (`unplugin-auto-import`).
export const publicComposables: Record<string, string[]> = {
  createAccordionController: ['createAccordionController'],
  createAutocompleteController: ['createAutocompleteController'],
  createComboboxController: ['createComboboxController'],
  createDialogController: ['createDialogController'],
  createListboxController: ['createListboxController'],
  createMenuController: ['createMenuController'],
  createPopoverController: ['createPopoverController'],
  createSelectController: ['createSelectController'],
  createTabsController: ['createTabsController'],
  createTooltipController: ['createTooltipController'],
  defineLocale: ['defineLocale', 'extendLocale'],
  defineShortcuts: ['defineShortcuts', 'extractShortcuts'],
  useComponentTheme: ['useComponentTheme'],
  useContentSearch: ['useContentSearch'],
  useFileUpload: ['useFileUpload'],
  useFormField: ['useFormField'],
  useKbd: ['useKbd'],
  useLocale: ['provideLocale'],
  useOverlay: ['useOverlay'],
  useResizable: ['useResizable'],
  useScrollShadow: ['useScrollShadow'],
  useScrollspy: ['useScrollspy'],
  useToast: ['useToast'],
  useTour: ['useTour']
}
