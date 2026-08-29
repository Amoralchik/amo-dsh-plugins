/**
 * Tokyo Night variants (https://github.com/tokyo-night/tokyo-night-vscode-theme):
 * the flagship Night palette and its slightly lighter Storm sibling. Both are
 * dark; accents (blue/cyan/magenta/red/yellow/green) are shared between them.
 */
import { defineTheme, type Palette } from './palette.ts'

/*
 * Tokyo Night palette (Night):
 * bg #1a1b26, bg_dark #1f2335, bg_highlight #292e42, terminal_black #414868,
 * fg #c0caf5, fg_dark #a9b1d6, fg_gutter #3b4261, comment #565f89,
 * blue #7aa2f7, cyan #7dcfff, blue1 #2ac3de, magenta #bb9af7,
 * orange #ff9e64, yellow #e0af68, green #9ece6a, red #f7768e, red1 #db4b4b.
 * Storm moves bg to #24283b and keeps bg_dark/bg_highlight and every accent.
 */
const TOKYO_NIGHT_ACCENTS = {
  text: '#c0caf5',
  subtle: '#a9b1d6', // fg_dark
  muted: '#565f89', // comment
  accent: '#7aa2f7', // blue
  bluish: '#7dcfff', // cyan
  info: '#2ac3de', // blue1
  infoHover: '#7dcfff', // cyan
  error: '#f7768e', // red
  errorSoft: '#db4b4b', // red1
  warn: '#e0af68', // yellow
  success: '#9ece6a', // green
  business: '#7aa2f7', // blue
} as const

export const TOKYO_NIGHT_PALETTE: Palette = {
  colorScheme: 'dark',
  base: '#1a1b26', // bg
  surface: '#1f2335', // bg_dark
  overlay: '#292e42', // bg_highlight
  hlLow: '#1f2335',
  hlMed: '#3b4261', // fg_gutter
  hlHigh: '#414868', // terminal_black
  ink: '#1a1b26',
  ...TOKYO_NIGHT_ACCENTS,
}

export const TOKYO_NIGHT_STORM_PALETTE: Palette = {
  colorScheme: 'dark',
  base: '#24283b', // storm bg
  surface: '#1f2335', // bg_dark
  overlay: '#292e42', // bg_highlight
  hlLow: '#1f2335',
  hlMed: '#3b4261', // fg_gutter
  hlHigh: '#414868', // terminal_black
  ink: '#24283b',
  ...TOKYO_NIGHT_ACCENTS,
}

/** Registry id of the Tokyo Night (Night) variant. */
export const TOKYO_NIGHT_THEME_ID = 'tokyo-night'
/** Registry id of the Tokyo Night Storm variant. */
export const TOKYO_NIGHT_STORM_THEME_ID = 'tokyo-night-storm'

export const TOKYO_NIGHT_THEME = defineTheme(TOKYO_NIGHT_THEME_ID, TOKYO_NIGHT_PALETTE)
export const TOKYO_NIGHT_STORM_THEME = defineTheme(TOKYO_NIGHT_STORM_THEME_ID, TOKYO_NIGHT_STORM_PALETTE)
