import type { CodemodPlugin, ManualMigrationPlugin } from 'vue-metamorph'

/**
 * One section under "Changes from v4" in the migration guide.
 *
 * The guide is the source of truth: a migration only applies what its section
 * shows in a `diff`, and reports what the section says a find and replace
 * can't apply.
 */
export interface Migration {
  /** The heading anchor in `docs/content/docs/1.getting-started/3.migration.md`, such as `start-and-end-sides`. */
  section: string
  /** Rewrites the code the section's `diff` covers. */
  codemod?: CodemodPlugin
  /** Reports what the section's "Not a find and replace" note lists. */
  manual?: ManualMigrationPlugin
  /** Printed once at the end when the codemod changed something, for what no file can show. */
  note?: string
}

export interface MigrationOptions {
  /** The component prefix set in the module options. */
  prefix: string
}
