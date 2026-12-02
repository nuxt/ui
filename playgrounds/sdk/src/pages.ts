// One page per component ported to UI SDK. A file in `./pages` is a route and a nav link:
// to add a component, add `pages/<name>.vue`.
const files = import.meta.glob('./pages/*.vue')

export const pages = Object.entries(files).map(([path, component]) => {
  const name = path.match(/\.\/pages\/(.*)\.vue$/)![1]!

  return {
    label: name.replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase()),
    to: `/${name}`,
    component
  }
})

// Ports in progress on another branch, listed in the nav until their page lands.
export const soon: string[] = []
