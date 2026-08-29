/**
 * Ayu (https://github.com/ayu-theme): all three official variants — Dark,
 * Mirage, and Light. Each variant owns its accent set; Mirage and Light share
 * Ayu's signature warm-yellow/orange brand role.
 */
import { defineTheme, type Palette } from './palette.ts'

/*
 * Ayu Dark palette:
 * bg #0b0e14, panel #0f1319, line #131721, selection #273747,
 * fg #bfbdb6, comment #626a73, yellow #e6b450, orange #ff8f40,
 * red #d95757 / #f26d78, green #aad94c, blue #39bae6, light blue #59c2ff.
 */
export const AYU_DARK_PALETTE: Palette = {
  colorScheme: 'dark',
  base: '#0b0e14',
  surface: '#0f1319',
  overlay: '#1c212b',
  hlLow: '#131721',
  hlMed: '#1c212b',
  hlHigh: '#273747',
  text: '#bfbdb6',
  subtle: '#8b9199',
  muted: '#626a73',
  accent: '#e6b450', // yellow
  ink: '#0b0e14',
  bluish: '#39bae6',
  info: '#39bae6',
  infoHover: '#59c2ff',
  error: '#d95757',
  errorSoft: '#f26d78',
  warn: '#ff8f40', // orange
  success: '#aad94c',
  business: '#39bae6',
}

/*
 * Ayu Mirage palette:
 * bg #1f2430, panel #232834, selection #343f4c, fg #cbccc6,
 * comment #707a8c, yellow #ffcc66 / #ffd173, orange #f29e74,
 * red #f28779, green #d5ff80, blue #73d0ff, teal #5ccfe6.
 */
export const AYU_MIRAGE_PALETTE: Palette = {
  colorScheme: 'dark',
  base: '#1f2430',
  surface: '#232834',
  overlay: '#343f4c',
  hlLow: '#272c3a',
  hlMed: '#343f4c',
  hlHigh: '#3f4759',
  text: '#cbccc6',
  subtle: '#a7adb8',
  muted: '#707a8c',
  accent: '#ffcc66', // yellow
  ink: '#1f2430',
  bluish: '#73d0ff',
  info: '#73d0ff',
  infoHover: '#5ccfe6',
  error: '#f28779',
  errorSoft: '#ffad99',
  warn: '#f29e74', // orange
  success: '#d5ff80',
  business: '#73d0ff',
}

/*
 * Ayu Light palette:
 * bg #fafafa, fg #575f66, comment #8a9199, orange #ff9940,
 * func yellow #f2ae49, keyword #fa6e32, red #e65050, green #86b300,
 * blue #399ee6, teal #55b4d4. Surface steps follow Ayu Light's flat grays.
 */
export const AYU_LIGHT_PALETTE: Palette = {
  colorScheme: 'light',
  base: '#fafafa',
  surface: '#ffffff',
  overlay: '#f0f0f0',
  hlLow: '#f3f3f3',
  hlMed: '#e0e0e0',
  hlHigh: '#d1d1d1',
  text: '#575f66',
  subtle: '#6d7680',
  muted: '#8a9199',
  accent: '#ff9940', // orange
  ink: '#fafafa',
  bluish: '#399ee6',
  info: '#399ee6',
  infoHover: '#55b4d4',
  error: '#e65050',
  errorSoft: '#f07171',
  warn: '#f2ae49', // yellow
  success: '#86b300',
  business: '#399ee6',
}

/** Registry id of the Ayu Dark variant. */
export const AYU_DARK_THEME_ID = 'ayu-dark'
/** Registry id of the Ayu Mirage variant. */
export const AYU_MIRAGE_THEME_ID = 'ayu-mirage'
/** Registry id of the Ayu Light variant. */
export const AYU_LIGHT_THEME_ID = 'ayu-light'

export const AYU_DARK_THEME = defineTheme(AYU_DARK_THEME_ID, AYU_DARK_PALETTE)
export const AYU_MIRAGE_THEME = defineTheme(AYU_MIRAGE_THEME_ID, AYU_MIRAGE_PALETTE)
export const AYU_LIGHT_THEME = defineTheme(AYU_LIGHT_THEME_ID, AYU_LIGHT_PALETTE)
