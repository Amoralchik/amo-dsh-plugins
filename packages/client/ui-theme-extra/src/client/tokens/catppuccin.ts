/**
 * Catppuccin (https://catppuccin.com/): all four official flavors — Latte
 * (light), Frappé, Macchiato, and Mocha. The flavor ramps map surface0/1/2
 * onto the highlight steps, mauve carries the brand role, and each flavor
 * keeps its own text/subtext/overlay ladder.
 */
import { defineTheme, type Palette } from './palette.ts'

/*
 * Catppuccin Mocha:
 * base #1e1e2e, mantle #181825, crust #11111b, surface0 #313244,
 * surface1 #45475a, surface2 #585b70, overlay2 #9399b2, subtext0 #a6adc8,
 * subtext1 #bac2de, text #cdd6f4, mauve #cba6f7, red #f38ba8,
 * maroon #eba0ac, yellow #f9e2af, green #a6e3a1, sky #89dceb,
 * sapphire #74c7ec, blue #89b4fa.
 */
export const CATPPUCCIN_MOCHA_PALETTE: Palette = {
  colorScheme: 'dark',
  base: '#1e1e2e',
  surface: '#313244', // surface0
  overlay: '#45475a', // surface1
  hlLow: '#313244',
  hlMed: '#45475a',
  hlHigh: '#585b70', // surface2
  text: '#cdd6f4',
  subtle: '#bac2de', // subtext1
  muted: '#9399b2', // overlay2
  accent: '#cba6f7', // mauve
  ink: '#11111b', // crust
  bluish: '#89dceb', // sky
  info: '#89b4fa', // blue
  infoHover: '#74c7ec', // sapphire
  error: '#f38ba8', // red
  errorSoft: '#eba0ac', // maroon
  warn: '#f9e2af', // yellow
  success: '#a6e3a1', // green
  business: '#89b4fa', // blue
}

/*
 * Catppuccin Macchiato:
 * base #24273a, mantle #1e2030, crust #181926, surface0 #363a4f,
 * surface1 #494d64, surface2 #5b6078, overlay2 #939ab7, subtext1 #b8c0e0,
 * text #cad3f5, mauve #c6a0f6, red #ed8796, maroon #ee99a0,
 * yellow #eed49f, green #a6da95, sky #91d7e3, sapphire #7dc4e4, blue #8aadf4.
 */
export const CATPPUCCIN_MACCHIATO_PALETTE: Palette = {
  colorScheme: 'dark',
  base: '#24273a',
  surface: '#363a4f',
  overlay: '#494d64',
  hlLow: '#363a4f',
  hlMed: '#494d64',
  hlHigh: '#5b6078',
  text: '#cad3f5',
  subtle: '#b8c0e0',
  muted: '#939ab7',
  accent: '#c6a0f6',
  ink: '#181926',
  bluish: '#91d7e3',
  info: '#8aadf4',
  infoHover: '#7dc4e4',
  error: '#ed8796',
  errorSoft: '#ee99a0',
  warn: '#eed49f',
  success: '#a6da95',
  business: '#8aadf4',
}

/*
 * Catppuccin Frappé:
 * base #303446, mantle #292c3c, crust #232634, surface0 #414559,
 * surface1 #51576d, surface2 #626880, overlay2 #949cbb, subtext1 #b5bfe2,
 * text #c6d0f5, mauve #ca9ee6, red #e78284, maroon #ea999c,
 * yellow #e5c890, green #a6d189, sky #99d1db, sapphire #85c1dc, blue #8caaee.
 */
export const CATPPUCCIN_FRAPPE_PALETTE: Palette = {
  colorScheme: 'dark',
  base: '#303446',
  surface: '#414559',
  overlay: '#51576d',
  hlLow: '#414559',
  hlMed: '#51576d',
  hlHigh: '#626880',
  text: '#c6d0f5',
  subtle: '#b5bfe2',
  muted: '#949cbb',
  accent: '#ca9ee6',
  ink: '#232634',
  bluish: '#99d1db',
  info: '#8caaee',
  infoHover: '#85c1dc',
  error: '#e78284',
  errorSoft: '#ea999c',
  warn: '#e5c890',
  success: '#a6d189',
  business: '#8caaee',
}

/*
 * Catppuccin Latte (light):
 * base #eff1f5, mantle #e6e9ef, crust #dce0e8, surface0 #ccd0da,
 * surface1 #bcc0cc, overlay1 #8c8fa1, subtext1 #5c5f77, text #4c4f69,
 * mauve #8839ef, red #d20f39, maroon #dd7878, yellow #df8e1d,
 * green #40a02b, sky #04a5e5, sapphire #209fb5, blue #1e66f5.
 * Latte's raised cards read white against the base, so surface is #ffffff.
 */
export const CATPPUCCIN_LATTE_PALETTE: Palette = {
  colorScheme: 'light',
  base: '#eff1f5',
  surface: '#ffffff',
  overlay: '#e6e9ef', // mantle
  hlLow: '#dce0e8', // crust
  hlMed: '#ccd0da', // surface0
  hlHigh: '#bcc0cc', // surface1
  text: '#4c4f69',
  subtle: '#5c5f77', // subtext1
  muted: '#8c8fa1', // overlay1
  accent: '#8839ef', // mauve
  ink: '#eff1f5',
  bluish: '#04a5e5', // sky
  info: '#1e66f5', // blue
  infoHover: '#209fb5', // sapphire
  error: '#d20f39', // red
  errorSoft: '#dd7878', // maroon
  warn: '#df8e1d', // yellow
  success: '#40a02b', // green
  business: '#1e66f5', // blue
}

/** Registry id of the Catppuccin Latte flavor. */
export const CATPPUCCIN_LATTE_THEME_ID = 'catppuccin-latte'
/** Registry id of the Catppuccin Frappé flavor. */
export const CATPPUCCIN_FRAPPE_THEME_ID = 'catppuccin-frappe'
/** Registry id of the Catppuccin Macchiato flavor. */
export const CATPPUCCIN_MACCHIATO_THEME_ID = 'catppuccin-macchiato'
/** Registry id of the Catppuccin Mocha flavor. */
export const CATPPUCCIN_MOCHA_THEME_ID = 'catppuccin-mocha'

export const CATPPUCCIN_LATTE_THEME = defineTheme(CATPPUCCIN_LATTE_THEME_ID, CATPPUCCIN_LATTE_PALETTE)
export const CATPPUCCIN_FRAPPE_THEME = defineTheme(CATPPUCCIN_FRAPPE_THEME_ID, CATPPUCCIN_FRAPPE_PALETTE)
export const CATPPUCCIN_MACCHIATO_THEME = defineTheme(CATPPUCCIN_MACCHIATO_THEME_ID, CATPPUCCIN_MACCHIATO_PALETTE)
export const CATPPUCCIN_MOCHA_THEME = defineTheme(CATPPUCCIN_MOCHA_THEME_ID, CATPPUCCIN_MOCHA_PALETTE)
