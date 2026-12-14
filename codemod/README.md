# @nuxt/ui-codemod

Migrates an app from Nuxt UI v4 to v5. It applies the [migration guide](https://ui.nuxt.com/docs/getting-started/migration) where a change is mechanical, and lists the places to check by hand.

```bash
npx @nuxt/ui-codemod@next
```

It runs on the current directory: `.vue`, script and CSS files, without `node_modules`, `dist`, `.nuxt` and `.output`. Commit first, then review the diff.

## Options

- `[...paths]`: files, folders or globs to migrate.
- `--dry`: list the files it would change without writing them.
- `--section <anchors>`: only run these sections of the guide, comma separated, such as `start-and-end-sides`.
- `--prefix <prefix>`: the component prefix set in the module options. Defaults to `U`.

## How it maps to the guide

Each migration is one section under "Changes from v4", named by its heading anchor. It rewrites what the section's `diff` shows, and reports what the section says a find and replace can't apply, with a link to the section.
