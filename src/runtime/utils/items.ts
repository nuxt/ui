const warned = new Set<string>()

/**
 * Warns once per component in dev when an object item has no `value`: UI SDK selects `null` for it.
 * @internal
 */
export function warnMissingValue(component: string, item: { value?: unknown }) {
  if (!import.meta.dev || item.value !== undefined || warned.has(component)) {
    return
  }
  warned.add(component)
  console.warn(`[@nuxt/ui] ${component}: an item has no \`value\`, so choosing it gives \`null\`. Give each item a \`value\`. To select the whole object, pass it as the \`value\`: \`{ label: user.name, value: user }\`.`)
}
