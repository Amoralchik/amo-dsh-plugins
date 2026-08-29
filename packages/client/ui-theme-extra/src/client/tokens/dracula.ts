/**
 * Dracula (https://draculatheme.com/): the single official dark palette.
 * Dracula ships no gray ramp, so the highlight steps between Selection
 * (#44475a) and Comment (#6272a4) interpolate between those two anchors.
 */
import { defineTheme, type Palette } from './palette.ts'

/*
 * Dracula palette:
 * background #282a36, current line #44475a, selection #44475a,
 * foreground #f8f8f2, comment #6272a4, cyan #8be9fd, green #50fa7b,
 * orange #ffb86c, pink #ff79c6, purple #bd93f9, red #ff5555, yellow #f1fa8c.
 * Surface #21222c is the standard darker sidebar/panel tone used across
 * Dracula ports; #343746 and #565f89 interpolate the Selection→Comment ramp.
 */
export const DRACULA_PALETTE: Palette = {
  colorScheme: 'dark',
  base: '#282a36',
  surface: '#21222c',
  overlay: '#44475a', // selection
  hlLow: '#343746',
  hlMed: '#44475a',
  hlHigh: '#565f89',
  text: '#f8f8f2',
  subtle: '#bfc4d9',
  muted: '#6272a4', // comment
  accent: '#bd93f9', // purple
  ink: '#282a36',
  bluish: '#8be9fd', // cyan
  info: '#8be9fd', // cyan
  infoHover: '#8be9fd',
  error: '#ff5555', // red
  errorSoft: '#ff79c6', // pink
  warn: '#ffb86c', // orange
  success: '#50fa7b', // green
  business: '#bd93f9', // purple
}

/** Registry id of the Dracula theme. */
export const DRACULA_THEME_ID = 'dracula'

export const DRACULA_THEME = defineTheme(DRACULA_THEME_ID, DRACULA_PALETTE)
