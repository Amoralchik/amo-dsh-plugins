/**
 * Rosé Pine Main and Dawn variants (https://rosepinetheme.com/). Moon ships
 * separately in ui-theme-rose-pine under the `rose-pine` id; this pack adds
 * the upstream base (Main, darker) and the light Dawn variant, each under its
 * own theme id.
 */
import { defineTheme, type Palette } from './palette.ts'

/*
 * Rosé Pine Main palette:
 * base #191724, surface #1f1d2e, overlay #26233a, muted #6e6a86,
 * subtle #908caa, text #e0def4, love #eb6f92, gold #f6c177, rose #ebbcba,
 * pine #31748f, foam #9ccfd8, iris #c4a7e7, highlight-low #21202e,
 * highlight-med #403d52, highlight-high #524f67.
 */
export const ROSE_PINE_MAIN_PALETTE: Palette = {
  colorScheme: 'dark',
  base: '#191724',
  surface: '#1f1d2e',
  overlay: '#26233a',
  hlLow: '#21202e',
  hlMed: '#403d52',
  hlHigh: '#524f67',
  text: '#e0def4',
  subtle: '#908caa',
  muted: '#6e6a86',
  accent: '#c4a7e7', // iris
  ink: '#191724',
  bluish: '#9ccfd8', // foam
  info: '#31748f', // pine
  infoHover: '#9ccfd8', // foam
  error: '#eb6f92', // love
  errorSoft: '#ebbcba', // rose
  warn: '#f6c177', // gold
  success: '#9ccfd8', // foam
  business: '#31748f', // pine
}

/*
 * Rosé Pine Dawn palette (light):
 * base #faf4ed, surface #fffaf3, overlay #f2e9e1, muted #9893a5,
 * subtle #797593, text #575279, love #b4637a, gold #ea9d34, rose #d7827e,
 * pine #286983, foam #56949f, iris #907aa9, highlight-low #f4ede8,
 * highlight-med #dfdad9, highlight-high #cecacd.
 */
export const ROSE_PINE_DAWN_PALETTE: Palette = {
  colorScheme: 'light',
  base: '#faf4ed',
  surface: '#fffaf3',
  overlay: '#f2e9e1',
  hlLow: '#f4ede8',
  hlMed: '#dfdad9',
  hlHigh: '#cecacd',
  text: '#575279',
  subtle: '#797593',
  muted: '#9893a5',
  accent: '#907aa9', // iris
  ink: '#faf4ed',
  bluish: '#56949f', // foam
  info: '#286983', // pine
  infoHover: '#56949f', // foam
  error: '#b4637a', // love
  errorSoft: '#d7827e', // rose
  warn: '#ea9d34', // gold
  success: '#56949f', // foam
  business: '#286983', // pine
}

/** Registry id of the Rosé Pine Main variant. */
export const ROSE_PINE_MAIN_THEME_ID = 'rose-pine-main'
/** Registry id of the Rosé Pine Dawn variant. */
export const ROSE_PINE_DAWN_THEME_ID = 'rose-pine-dawn'

export const ROSE_PINE_MAIN_THEME = defineTheme(ROSE_PINE_MAIN_THEME_ID, ROSE_PINE_MAIN_PALETTE)
export const ROSE_PINE_DAWN_THEME = defineTheme(ROSE_PINE_DAWN_THEME_ID, ROSE_PINE_DAWN_PALETTE)
