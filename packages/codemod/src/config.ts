import type { Node } from './utils'
import { isObject, keyName } from './utils'

/**
 * The `ui` objects of a script, keyed by component: `defineAppConfig({ ui })`,
 * `app.use(ui, { ui })` and, from v4 Vue apps, the Vite plugin's `ui({ ui })`.
 *
 * Any `ui: { ... }` property is taken. Its keys are then matched against the
 * components a migration knows, so an unrelated `ui` object passes through.
 */
export function configObjects(ast: Node, traverse: (node: Node, visitor: Record<string, (path: Node) => unknown>) => void): Node[] {
  const objects: Node[] = []
  const visit = function (this: { traverse: (path: Node) => void }, path: Node) {
    if (keyName(path.node) === 'ui' && isObject(path.node.value)) {
      objects.push(path.node.value)
    }
    this.traverse(path)
  }
  traverse(ast, { visitObjectProperty: visit, visitProperty: visit })
  return objects
}
