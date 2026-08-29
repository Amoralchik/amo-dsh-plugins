/** Rosé Pine token map sanity: registry-safe shape, full alias coverage, and
 * palette-only values (hex from the palette or translucent tints of one). */
import { describe, expect, it } from 'vitest'
import { ROSE_PINE_THEME, ROSE_PINE_THEME_ID } from '../src/client/tokens.ts'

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

describe('ROSE_PINE_THEME', () => {
  it('registers under the rose-pine id on the dark base palette', () => {
    expect(ROSE_PINE_THEME.id).toBe(ROSE_PINE_THEME_ID)
    expect(ROSE_PINE_THEME_ID).toBe('rose-pine')
    expect(ROSE_PINE_THEME.colorScheme).toBe('dark')
    expect(Object.isFrozen(ROSE_PINE_THEME.tokens)).toBe(true)
  })

  it('covers every documented alias token', () => {
    for (const name of REQUIRED_ALIASES) {
      expect(ROSE_PINE_THEME.tokens[name], `${name} missing`).toEqual(expect.any(String))
    }
  })

  it('draws only from the Moon palette or its translucent tints', () => {
    // The fifteen palette steps verbatim...
    const palette = new Set([
      '#232136', '#2a273f', '#393552', '#6e6a86', '#908caa', '#e0def4',
      '#eb6f92', '#f6c177', '#ea9a97', '#3e8fb0', '#9ccfd8', '#c4a7e7',
      '#2a283e', '#44415a', '#56526e',
    ])
    for (const [name, value] of Object.entries(ROSE_PINE_THEME.tokens)) {
      const tint = /^rgba\((\d+), (\d+), (\d+), (?:0?\.\d+)\)$/u.exec(value ?? '')
      if (tint !== null) {
        // ...or an rgba tint whose channels are exactly one palette color.
        expect(
          hasPaletteRgb([Number(tint[1]), Number(tint[2]), Number(tint[3])]),
          `${name} tint is not over a palette color`,
        ).toBe(true)
        continue
      }
      expect(palette.has(value), `${name} carries off-palette value ${value}`).toBe(true)
    }
  })
})

/** Whether one rgb triple equals a palette color's channels. */
function hasPaletteRgb([r, g, b]: readonly number[]): boolean {
  const palette: readonly [number, number, number][] = [
    [0x23, 0x21, 0x36], [0x2a, 0x27, 0x3f], [0x39, 0x35, 0x52], [0x6e, 0x6a, 0x86],
    [0x90, 0x8c, 0xaa], [0xe0, 0xde, 0xf4], [0xeb, 0x6f, 0x92], [0xf6, 0xc1, 0x77],
    [0xea, 0x9a, 0x97], [0x3e, 0x8f, 0xb0], [0x9c, 0xcf, 0xd8], [0xc4, 0xa7, 0xe7],
    [0x2a, 0x28, 0x3e], [0x44, 0x41, 0x5a], [0x56, 0x52, 0x6e],
  ]
  return palette.some(([pr, pg, pb]) => pr === r && pg === g && pb === b)
}
