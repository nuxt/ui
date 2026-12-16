---
description: Display content in a card with a header, body and footer.
category: element
keywords:
  - panel
  - box
  - container
links:
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Card.vue
---

## Usage

Use the `header`, `default` and `footer` slots to add content to the Card.

::component-code
---
prettier: true
hide:
  - class
props:
  class: 'w-full'
slots:
  header: |

    <Placeholder class="h-8" />

  default: |

    <Placeholder class="h-32" />

  footer: |

    <Placeholder class="h-8" />
---

#header
:placeholder{class="h-8"}

#default
:placeholder{class="h-32"}

#footer
:placeholder{class="h-8"}
::

### Title :badge{label="4.7+" class="align-text-top"}

Use the `title` prop to set the title of the Card's header.

::component-code
---
prettier: true
ignore:
  - class
props:
  title: 'Card with title'
  class: 'w-full'
slots:
  default: |

    <Placeholder class="h-32" />
---

#default
:placeholder{class="h-32"}
::

::tip
The title is rendered as a `div` by default. Use the `as` prop with an object to render it as a heading, for example `:as="{ title: 'h3' }"`{lang="ts-type"}. You can also set the root element this way: `:as="{ root: 'section', title: 'h3' }"`{lang="ts-type"}.
::

### Description :badge{label="4.7+" class="align-text-top"}

Use the `description` prop to set the description of the Card's header.

::component-code
---
prettier: true
ignore:
  - title
  - class
props:
  title: 'Card with description'
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  class: 'w-full'
slots:
  default: |

    <Placeholder class="h-32" />
---

#default
:placeholder{class="h-32"}
::

### Variant

Use the `variant` prop to change the variant of the Card.

::component-code
---
prettier: true
hide:
  - class
props:
  variant: subtle
  class: 'w-full'
slots:
  header: |

    <Placeholder class="h-8" />

  default: |

    <Placeholder class="h-32" />

  footer: |

    <Placeholder class="h-8" />
---

#header
:placeholder{class="h-8"}

#default
:placeholder{class="h-32"}

#footer
:placeholder{class="h-8"}
::

## Parts

The Card renders its header, body and footer from its props and slots. To arrange the DOM yourself, import its parts from `@nuxt/ui/card`. Each one comes with the classes of the Card theme.

::component-example
---
collapse: true
name: 'card-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Card`{lang="ts-type"} | A `div`. Takes `variant`, `ui`, `class` and `as`. |
| `CardHeader`{lang="ts-type"} | A `div`. |
| `CardTitle`{lang="ts-type"} | A `div`. Takes `as`. |
| `CardDescription`{lang="ts-type"} | A `div`. |
| `CardBody`{lang="ts-type"} | A `div`. |
| `CardFooter`{lang="ts-type"} | A `div`. |

## API

### Props

:component-props

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
