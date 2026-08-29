/** Extra-pack token map sanity: registry-safe shape, full alias coverage, and
 * palette-only values (hex from the declared palette or translucent tints of
 * one) for every one of the eleven registered themes. */
import { describe, expect, it } from 'vitest'
import { paletteColors, type Palette } from '../src/client/tokens/palette.ts'
import { EXTRA_THEMES, EXTRA_THEME_IDS } from '../src/client/tokens/index.ts'
import { ROSE_PINE_DAWN_PALETTE, ROSE_PINE_MAIN_PALETTE } from '../src/client/tokens/rose-pine.ts'
import { TOKYO_NIGHT_PALETTE, TOKYO_NIGHT_STORM_PALETTE } from '../src/client/tokens/tokyo-night.ts'
import { DRACULA_PALETTE } from '../src/client/tokens/dracula.ts'
import { AYU_DARK_PALETTE, AYU_LIGHT_PALETTE, AYU_MIRAGE_PALETTE } from '../src/client/tokens/ayu.ts'
import {
  CATPPUCCIN_FRAPPE_PALETTE, CATPPUCCIN_LATTE_PALETTE,
  CATPPUCCIN_MACCHIATO_PALETTE, CATPPUCCIN_MOCHA_PALETTE,
} from '../src/client/tokens/catppuccin.ts'

/** Theme id → the palette its definition must draw from. */
const PALETTES: Readonly<Record<string, Palette>> = {
  'rose-pine-main': ROSE_PINE_MAIN_PALETTE,
  'rose-pine-dawn': ROSE_PINE_DAWN_PALETTE,
  'tokyo-night': TOKYO_NIGHT_PALETTE,
  'tokyo-night-storm': TOKYO_NIGHT_STORM_PALETTE,
  'dracula': DRACULA_PALETTE,
  'ayu-dark': AYU_DARK_PALETTE,
  'ayu-mirage': AYU_MIRAGE_PALETTE,
  'ayu-light': AYU_LIGHT_PALETTE,
  'catppuccin-latte': CATPPUCCIN_LATTE_PALETTE,
  'catppuccin-frappe': CATPPUCCIN_FRAPPE_PALETTE,
  'catppuccin-macchiato': CATPPUCCIN_MACCHIATO_PALETTE,
  'catppuccin-mocha': CATPPUCCIN_MOCHA_PALETTE,
}

/** Every alias override ui-theme documents for third-party themes. */
const REQUIRED_ALIASES = [
  '--dsw-alias-bg-base',
  '--dsw-alias-bg-layer-1',
  '--dsw-alias-bg-layer-2',
  '--dsw-alias-bg-overlay',
  '--dsw-alias-border-l1',
  '--dsw-alias-border-l2',
  '--dsw-alias-brand-primary',
  '--dsw-alias-label-primary',
  '--dsw-alias-label-secondary',
  '--dsw-alias-state-error-primary',
  '--dsw-alias-state-success-primary',
  '--dsw-alias-state-warn-primary',
  '--dsw-specific-sidebar-fill',
] as const

/** The palette one theme id must draw from (throws on an unmapped id). */
function paletteOf(id: string): Palette {
  const palette = PALETTES[id]
  if (palette === undefined) throw new Error(`no palette declared for ${id}`)
  return palette
}

describe('EXTRA_THEMES', () => {
  it('registers twelve unique ids with declared color schemes', () => {
    expect(EXTRA_THEMES).toHaveLength(12)
    expect(new Set(EXTRA_THEME_IDS).size).toBe(12)
    for (const theme of EXTRA_THEMES) {
      expect(['light', 'dark']).toContain(theme.colorScheme)
      expect(Object.isFrozen(theme.tokens)).toBe(true)
    }
  })

  it('marks exactly the light variants as light', () => {
    const light = EXTRA_THEMES.filter(theme => theme.colorScheme === 'light').map(theme => theme.id)
    expect(light).toEqual(['rose-pine-dawn', 'ayu-light', 'catppuccin-latte'])
  })

  describe.each(EXTRA_THEMES.map(theme => [theme.id, theme] as const))('%s', (id, theme) => {
    it('covers every documented alias token', () => {
      for (const name of REQUIRED_ALIASES) {
        expect(theme.tokens[name], `${name} missing`).toEqual(expect.any(String))
      }
    })

    it('draws only from its declared palette or its translucent tints', () => {
      const palette = paletteOf(id)
      const hexes = new Set(paletteColors(palette).map(value => value.toLowerCase()))
      for (const [name, value] of Object.entries(theme.tokens)) {
        const tint = /^rgba\((\d+), (\d+), (\d+), (?:0?\.\d+)\)$/u.exec(value ?? '')
        if (tint !== null) {
          expect(
            hasPaletteRgb(palette, [Number(tint[1]), Number(tint[2]), Number(tint[3])]),
            `${name} tint is not over a palette color`,
          ).toBe(true)
          continue
        }
        expect(hexes.has(value.toLowerCase()), `${name} carries off-palette value ${value}`).toBe(true)
      }
    })
  })
})

/** Whether one rgb triple equals one of the palette's hex colors. */
function hasPaletteRgb(palette: Palette, [r, g, b]: readonly number[]): boolean {
  return paletteColors(palette).some((hex) => {
    const channels = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/iu.exec(hex)
    if (channels === null) return false
    const [pr, pg, pb] = channels.slice(1).map(part => parseInt(part, 16))
    return pr === r && pg === g && pb === b
  })
}
