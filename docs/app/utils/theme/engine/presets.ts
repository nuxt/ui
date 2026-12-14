import type { ThemeDoc, StyleOptions, ShadeStop } from './types'

export interface ThemePreset {
  id: string
  name: string
  description: string
  doc: ThemeDoc
}

/**
 * The three tokens the library pins to white, routed through the neutral ramp
 * the way picking a neutral in the studio does (selectPalette's remaps), so a
 * tinted ramp reaches the page and the export reproduces the preview. The
 * fills and borders are translucent, so they follow the page to 50 on their
 * own. The studio writes its remaps from this table too.
 */
export const tintedNeutralBase = {
  '--ui-bg-default': { light: 50 },
  '--ui-text-contrast': { light: 50 },
  '--ui-text-strong': { dark: 50 }
} satisfies StyleOptions['tokenShades']

/**
 * A fresh copy per preset. `deriveStyle` puts these objects straight into
 * reactive studio state, so a spread would hand every preset the same
 * per-token object and one in-place write would corrupt all of them.
 */
const tintedNeutral = () => structuredClone(tintedNeutralBase)

/**
 * The 950 of a tinted ramp loses most of its tint, so the presets built on one
 * keep the dark page at 900, with the dark opacities the fills and borders
 * take on that page. `light` holds a preset's own light values.
 */
const tintedDarkPage = (light: ShadeStop = 50) => ({ '--ui-bg-default': { light, dark: 900 } }) satisfies StyleOptions['tokenShades']
const tintedDarkOpacities = (light: Record<string, number> = {}): StyleOptions['tokenOpacities'] => Object.fromEntries(
  Object.entries({ '--ui-bg-soft': 12, '--ui-bg-strong': 18, '--ui-border-default': 12, '--ui-border-strong': 30 })
    .map(([token, dark]) => [token, { ...(light[token] !== undefined ? { light: light[token] } : {}), dark }])
)

/**
 * Presets are plain ThemeDocs: applying one replaces the current document.
 */
export const presets: ThemePreset[] = [{
  id: 'default',
  name: 'Default',
  description: 'The stock theme, everything inherited.',
  doc: {
    version: 1
  }
}, {
  id: 'mono',
  name: 'Mono',
  description: 'Black on white: a pure gray neutral, hairline borders, soft corners, Geist type.',
  doc: {
    version: 1,
    // The gray ramp serves as primary too: black actions in light, pinned to
    // its 200 in dark, with the default values for everything else.
    colors: {
      primary: 'neutral',
      neutral: 'neutral'
    },
    radius: 0.625,
    font: { sans: 'Geist', mono: 'Geist Mono' },
    style: {
      tokenShades: {
        '--ui-primary': { light: 'black', dark: 200 },
        '--ui-text-default': { light: 'black', dark: 50 },
        '--ui-text-strong': { light: 'black', dark: 50 },
        '--ui-text-contrast': { light: 50 }
      },
      tokenOpacities: {
        // Field outlines match the border in light, the library takes them a
        // step further. Dark borders are hairlines, about white at 10% and 15%
        '--ui-border-default': { dark: 16 },
        '--ui-border-strong': { light: 25, dark: 24 }
      }
    }
  }
}, {
  id: 'cobalt',
  name: 'Cobalt',
  description: 'Utility blue on cool grays, tight corners, flat bordered surfaces.',
  doc: {
    version: 1,
    // Prefixed names: a palette named plainly 'blue'/'gray' would override
    // the same-named tailwind ramp app-wide while active.
    palettes: {
      'cobalt': {
        shades: {
          50: 'oklch(95.3% 0.022 260.723)',
          100: 'oklch(90.8% 0.045 258.763)',
          200: 'oklch(81.6% 0.091 257.776)',
          300: 'oklch(72.9% 0.14 258.068)',
          400: 'oklch(64.7% 0.186 258.256)',
          500: 'oklch(57.8% 0.228 260.025)',
          600: 'oklch(49.2% 0.19 259.799)',
          700: 'oklch(40.2% 0.152 259.656)',
          800: 'oklch(30.7% 0.109 258.934)',
          900: 'oklch(20.4% 0.063 257.52)',
          950: 'oklch(14.7% 0.037 249.929)'
        }
      },
      // A flat cool gray, its mid stops lighter than tailwind's so borders
      // and muted text stay soft against the tinted page.
      'cobalt-gray': {
        shades: {
          50: 'oklch(99.1% 0 0)',
          100: 'oklch(98.2% 0.002 247.839)',
          200: 'oklch(94.2% 0.005 247.879)',
          300: 'oklch(91.1% 0.007 247.901)',
          400: 'oklch(86.7% 0.011 247.949)',
          500: 'oklch(76.9% 0.015 248.017)',
          600: 'oklch(55.8% 0.016 244.893)',
          700: 'oklch(42.8% 0.015 248.172)',
          800: 'oklch(34.5% 0.013 248.212)',
          900: 'oklch(26.2% 0.009 248.19)',
          950: 'oklch(20.7% 0.008 248.192)'
        }
      }
    },
    // The gray ramp serves as secondary too: a muted second button colour.
    colors: {
      primary: 'cobalt',
      secondary: 'cobalt-gray',
      info: 'cyan',
      neutral: 'cobalt-gray'
    },
    radius: 0.125,
    font: { sans: 'Roboto' },
    icons: 'bootstrap',
    style: {
      tokenShades: {
        // Dark keeps the same brand colours rather than lifting to the 400s.
        '--ui-primary': { dark: 500 },
        '--ui-secondary': { light: 600, dark: 500 },
        '--ui-success': { dark: 500 },
        '--ui-info': { dark: 500 },
        '--ui-warning': { dark: 500 },
        '--ui-error': { dark: 500 },
        // Light rides the gray ramp one step deeper than stock, the text two
        // for faint and muted: the ramp's mid stops are too light to read.
        // Dark text steps the other way, those stops would put muted next to
        // the default text.
        '--ui-bg-default': { light: 100 },
        '--ui-text-faint': { light: 600, dark: 600 },
        '--ui-text-muted': { light: 700, dark: 500 },
        '--ui-text-default': { light: 800, dark: 300 }
      },
      // The ramp's light end is flat, so the fills take more of the 400 and
      // the borders all of it. Field outlines match the border.
      tokenOpacities: {
        '--ui-bg-soft': { light: 35 },
        '--ui-bg-strong': { light: 62 },
        '--ui-border-default': { light: 100 },
        '--ui-border-strong': { light: 100 }
      }
    }
  }
}, {
  id: 'signal',
  name: 'Signal',
  description: 'Signal green on an ink neutral, pill buttons, near-black in dark mode.',
  doc: {
    version: 1,
    palettes: {
      signal: {
        shades: {
          50: 'oklch(97.3% 0.023 157.606)',
          100: 'oklch(93.7% 0.051 157.559)',
          200: 'oklch(88% 0.096 156.74)',
          300: 'oklch(81.5% 0.14 155.469)',
          400: 'oklch(75% 0.172 152.412)',
          500: 'oklch(68.9% 0.187 148.921)',
          600: 'oklch(60.7% 0.165 149.023)',
          700: 'oklch(52.9% 0.141 149.561)',
          800: 'oklch(44.9% 0.115 150.596)',
          900: 'oklch(38.7% 0.095 151.748)',
          950: 'oklch(25.6% 0.058 153.065)'
        }
      },
      // A pure gray whose dark end stops short of black, so the page keeps
      // some depth under the near-black surfaces.
      ink: {
        shades: {
          50: 'oklch(97.9% 0 0)',
          100: 'oklch(95.2% 0 0)',
          200: 'oklch(90.1% 0 0)',
          300: 'oklch(76.7% 0 0)',
          400: 'oklch(65% 0 0)',
          500: 'oklch(53.8% 0 0)',
          600: 'oklch(44.2% 0 0)',
          700: 'oklch(37.1% 0 0)',
          800: 'oklch(28.5% 0 0)',
          900: 'oklch(20.9% 0 0)',
          950: 'oklch(18.2% 0 0)'
        }
      }
    },
    colors: {
      primary: 'signal',
      neutral: 'ink'
    },
    radius: 0.5,
    font: { sans: 'Figtree' },
    icons: 'material',
    style: {
      tokenOpacities: {
        // field outlines match the border in light, ink's mid stops are a big step darker
        '--ui-border-strong': { light: 25 }
      }
    },
    // the radius ladder stops at 0.75rem, the pill has to come from the slot
    components: {
      button: { slots: { root: 'rounded-full' } }
    }
  }
}, {
  id: 'mint',
  name: 'Mint',
  description: 'Teal on an olive neutral, pill buttons and fields, chunky rounded type.',
  doc: {
    version: 1,
    colors: {
      primary: 'teal',
      neutral: 'olive'
    },
    radius: 0.75,
    // a step heavier, Nunito reads thin at stock weights
    font: { sans: 'Nunito', weights: { body: 500, heading: 800 } },
    icons: 'iconoir',
    style: {
      defaults: { variants: { inputs: 'soft' } },
      tokenShades: { ...tintedNeutral(), ...tintedDarkPage() },
      tokenOpacities: tintedDarkOpacities()
    },
    // the radius ladder stops at 0.75rem, the pill has to come from the slots
    components: {
      button: { slots: { root: 'rounded-full' } },
      input: { slots: { group: 'rounded-full' } },
      select: { slots: { root: 'rounded-full' } },
      combobox: { slots: { root: 'rounded-full' } },
      autocomplete: { slots: { root: 'rounded-full' } }
    }
  }
}, {
  id: 'iris',
  name: 'Iris',
  description: 'Violet outlines on a mauve neutral, fuchsia secondary, tinted fields.',
  doc: {
    version: 1,
    colors: {
      primary: 'violet',
      secondary: 'fuchsia',
      neutral: 'mauve'
    },
    radius: 0.5,
    font: { sans: 'Manrope', letterSpacing: -0.01 },
    icons: 'remix',
    style: {
      // the violet stays a line: outlined actions over tinted fields
      defaults: { variants: { buttons: 'outline', inputs: 'subtle' } },
      tokenShades: { ...tintedNeutral(), ...tintedDarkPage() },
      tokenOpacities: tintedDarkOpacities()
    }
  }
}, {
  id: 'crimson',
  name: 'Crimson',
  description: 'Cinema red on pure gray, square corners, filled fields, near-black in dark mode.',
  doc: {
    version: 1,
    colors: {
      primary: 'red',
      neutral: 'neutral'
    },
    radius: 0,
    font: { sans: 'Inter', weights: { heading: 700 } },
    icons: 'material',
    style: {
      defaults: { variants: { inputs: 'soft' } },
      tokenShades: {
        ...tintedNeutral(),
        // 600 is the deep cinema red, 500 leans orange; dark holds it rather
        // than lifting to the salmon 400
        '--ui-primary': { light: 600, dark: 500 }
      }
    }
  }
}, {
  id: 'coral',
  name: 'Coral',
  description: 'Rose on warm stone, cards floating on shadows, teal for success, neutral focus rings.',
  doc: {
    version: 1,
    colors: {
      primary: 'rose',
      success: 'teal',
      neutral: 'stone'
    },
    radius: 0.5,
    font: { sans: 'Plus Jakarta Sans' },
    icons: 'phosphor',
    style: {
      // fields ring in neutral, the rose stays on actions
      defaults: { colors: { inputs: 'neutral' } },
      tokenShades: { ...tintedNeutral(), ...tintedDarkPage() },
      tokenOpacities: tintedDarkOpacities()
    },
    components: {
      // Cards float on a shadow instead of sitting in a ring. Dark keeps the
      // ring, a shadow has nothing to fall on there. A variant entry rather
      // than the slot: the variant's own `ring` lands after the slot string
      // and would win the merge.
      card: { variants: { variant: { outline: { root: 'ring-0 dark:ring shadow-xl shadow-black/5' } } } }
    }
  }
}, {
  id: 'sunset',
  name: 'Sunset',
  description: 'Orange on a warm taupe neutral, glowing actions, yellow secondary, subtle panels.',
  doc: {
    version: 1,
    colors: {
      primary: 'orange',
      secondary: 'yellow',
      neutral: 'taupe'
    },
    radius: 0.625,
    font: { sans: 'Bricolage Grotesque' },
    icons: 'tabler',
    style: {
      defaults: { variants: { panels: 'subtle' } },
      tokenShades: {
        ...tintedNeutral(),
        ...tintedDarkPage(),
        // orange-500 is too light to carry white text, 600 is the burnt stop
        '--ui-primary': { light: 600 }
      },
      tokenOpacities: tintedDarkOpacities()
    },
    components: {
      // solid actions cast a glow of their own color
      button: { variants: { variant: { solid: { root: 'shadow-md shadow-accent/30' } } } }
    }
  }
}, {
  id: 'carbon',
  name: 'Carbon',
  description: 'Amber on a warm carbon neutral, with strong borders throughout.',
  doc: {
    version: 1,
    // Sculpted warm neutral: lilac-tinted paper into pure carbon.
    palettes: {
      carbon: {
        shades: {
          50: 'oklch(98.5% 0.017 87.457)',
          100: 'oklch(95.9% 0.036 78.639)',
          200: 'oklch(92.6% 0.054 68.8)',
          300: 'oklch(87% 0.053 57.734)',
          400: 'oklch(70.5% 0.032 45.184)',
          500: 'oklch(55.3% 0.014 30.836)',
          600: 'oklch(44.7% 0.001 14.343)',
          700: 'oklch(35.9% 0 0)',
          800: 'oklch(28% 0 0)',
          900: 'oklch(20.8% 0 0)',
          950: 'oklch(14.1% 0.005 285.805)'
        }
      }
    },
    colors: {
      primary: 'amber',
      secondary: 'yellow',
      warning: 'orange',
      neutral: 'carbon'
    },
    radius: 0.5,
    font: { sans: 'Outfit' },
    icons: 'tabler',
    style: {
      defaults: { variants: { panels: 'subtle', inputs: 'subtle' } },
      tokenShades: {
        '--ui-bg-default': { light: 50, dark: 800 },
        '--ui-text-contrast': { light: 50 },
        '--ui-text-faint': { light: 400, dark: 500 },
        '--ui-text-muted': { light: 600, dark: 400 },
        '--ui-text-default': { light: 800 },
        '--ui-text-strong': { light: 950, dark: 50 }
      },
      // The fills a step or two deeper than stock, the 200 and 300 of light
      // and the 700 and 600 of dark over their pages. Light borders are the
      // 400 at full strength; dark has to run the other way, a border below
      // the surface's own lightness just reads as a seam.
      tokenOpacities: {
        '--ui-bg-soft': { light: 27, dark: 17 },
        '--ui-bg-strong': { light: 43, dark: 36 },
        '--ui-border-default': { light: 100, dark: 36 },
        '--ui-border-strong': { light: 100, dark: 62 }
      }
    }
  }
}, {
  id: 'bubblegum',
  name: 'Bubblegum',
  description: 'Pink on a pink-mauve neutral, pastel softness throughout.',
  doc: {
    version: 1,
    // Sculpted pink-mauve neutral, chroma peaks mid-ramp.
    palettes: {
      'saturated-mauve': {
        shades: {
          50: 'oklch(96.1% 0.021 325.68)',
          100: 'oklch(92.4% 0.039 325.829)',
          200: 'oklch(88% 0.057 325.83)',
          300: 'oklch(81.2% 0.073 325.398)',
          400: 'oklch(66.1% 0.084 323.292)',
          500: 'oklch(52.4% 0.079 322.443)',
          600: 'oklch(42.7% 0.064 322.128)',
          700: 'oklch(34.6% 0.048 322.004)',
          800: 'oklch(27.4% 0.034 321.983)',
          900: 'oklch(20.7% 0.02 322.028)',
          950: 'oklch(14.5% 0.008 322.12)'
        }
      }
    },
    colors: {
      primary: 'pink',
      neutral: 'saturated-mauve'
    },
    radius: 0.375,
    font: { sans: 'Poppins' },
    icons: 'phosphor',
    style: {
      tokenShades: { ...tintedNeutral(), ...tintedDarkPage() },
      tokenOpacities: tintedDarkOpacities()
    }
  }
}, {
  id: 'parchment',
  name: 'Parchment',
  description: 'Book-cloth clay on a warm parchment neutral, serif headings, flat surfaces in dark mode.',
  doc: {
    version: 1,
    palettes: {
      // Book-cloth clay: the 500 anchors the ramp, the rest is fitted around it.
      clay: {
        shades: {
          50: 'oklch(97.4% 0.009 48.308)',
          100: 'oklch(94.2% 0.019 52.207)',
          200: 'oklch(88.5% 0.036 51.142)',
          300: 'oklch(82.1% 0.058 50.392)',
          400: 'oklch(74.1% 0.094 47.255)',
          500: 'oklch(67.2% 0.131 38.798)',
          600: 'oklch(58.9% 0.138 37.63)',
          700: 'oklch(51.4% 0.123 37.45)',
          800: 'oklch(44.4% 0.103 36.916)',
          900: 'oklch(38.8% 0.086 36.46)',
          950: 'oklch(25.9% 0.054 38.197)'
        }
      },
      // Warm paper grays, the light end is cream rather than white: the page
      // sits at 100, its surfaces a step below.
      parchment: {
        shades: {
          50: 'oklch(98% 0.006 100)',
          100: 'oklch(96.5% 0.011 99)',
          200: 'oklch(93.6% 0.014 97.348)',
          300: 'oklch(85.8% 0.018 100)',
          400: 'oklch(72.1% 0.015 102.54)',
          500: 'oklch(57.8% 0.008 88.877)',
          600: 'oklch(43.2% 0.006 91.526)',
          700: 'oklch(38.2% 0.003 84.572)',
          800: 'oklch(29.3% 0.003 106.588)',
          900: 'oklch(21.7% 0.002 106.561)',
          950: 'oklch(14.6% 0 0)'
        }
      }
    },
    colors: {
      primary: 'clay',
      neutral: 'parchment'
    },
    radius: 0.375,
    font: { sans: 'DM Sans', heading: 'Source Serif 4' },
    icons: 'heroicons',
    // The strong fill and the borders take more of the 400 to hold on the
    // tinted cream page, the 300 and 400 over it. Dark holds the clay at 500.
    style: {
      tokenShades: {
        '--ui-primary': { dark: 500 },
        ...tintedDarkPage(100)
      },
      tokenOpacities: tintedDarkOpacities({ '--ui-bg-strong': 46, '--ui-border-default': 46, '--ui-border-strong': 100 })
    }
  }
}]
