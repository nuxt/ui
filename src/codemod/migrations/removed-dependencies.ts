import type { Context } from '../ast'
import type { Migration } from '..'

const SECTION = 'removed-dependencies'

const PACKAGES = /\bfrom\s*['"](?:reka-ui|@internationalized\/date|@vueuse\/integrations|colortranslator|fuse\.js|vaul-vue|embla-carousel[\w-]*)(?:\/[^'"]*)?['"]|\bimport\s*\(\s*['"](?:reka-ui|@internationalized\/date|@vueuse\/integrations|colortranslator|fuse\.js|vaul-vue|embla-carousel[\w-]*)(?:\/[^'"]*)?['"]/

/** An app that imports a package Nuxt UI no longer brings gets the install note. */
function run(ctx: Context) {
  if (PACKAGES.test(ctx.code)) ctx.notes.add(SECTION)
}

export default {
  section: SECTION,
  run,
  note: 'Nuxt UI no longer depends on `reka-ui`, `@internationalized/date`, `@vueuse/integrations`, `colortranslator`, `fuse.js`, `vaul-vue` or `embla-carousel*`: add the ones you import to your dependencies.'
} satisfies Migration
