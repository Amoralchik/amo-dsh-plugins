/**
 * Pack roster: every theme the extra pack registers, grouped by family for
 * the General-settings rows. A family's swatch triple is the palette's
 * error/warn/success steps — the same three-dot preview idiom the
 * ui-theme-rose-pine row uses, but literal per-variant so neighboring cubes
 * preview their own palettes.
 */
import type { ThemeDefinition } from '@deepseek-ai/dsh-client-ui-theme/client'
import type { ExtraLocaleKey } from '../locales.ts'
import {
  ROSE_PINE_DAWN_PALETTE, ROSE_PINE_DAWN_THEME, ROSE_PINE_MAIN_PALETTE, ROSE_PINE_MAIN_THEME,
} from './rose-pine.ts'
import {
  TOKYO_NIGHT_PALETTE, TOKYO_NIGHT_STORM_PALETTE, TOKYO_NIGHT_STORM_THEME, TOKYO_NIGHT_THEME,
} from './tokyo-night.ts'
import { DRACULA_PALETTE, DRACULA_THEME } from './dracula.ts'
import {
  AYU_DARK_PALETTE, AYU_DARK_THEME, AYU_LIGHT_PALETTE, AYU_LIGHT_THEME,
  AYU_MIRAGE_PALETTE, AYU_MIRAGE_THEME,
} from './ayu.ts'
import {
  CATPPUCCIN_FRAPPE_PALETTE, CATPPUCCIN_FRAPPE_THEME, CATPPUCCIN_LATTE_PALETTE, CATPPUCCIN_LATTE_THEME,
  CATPPUCCIN_MACCHIATO_PALETTE, CATPPUCCIN_MACCHIATO_THEME, CATPPUCCIN_MOCHA_PALETTE, CATPPUCCIN_MOCHA_THEME,
} from './catppuccin.ts'

/** One selectable variant inside a family row. */
export interface VariantSpec {
  /** Registry theme id. */
  readonly id: string
  /** Locale key for the cube label. */
  readonly labelKey: ExtraLocaleKey
  /** Preview swatch: error/warn/success steps of the variant's palette. */
  readonly swatch: readonly [string, string, string]
}

/** One settings row: family title plus one cube per variant. */
export interface FamilySpec {
  /** Stable family key (settings row id stem and locale prefix). */
  readonly key: string
  /** Locale key for the row title. */
  readonly titleKey: ExtraLocaleKey
  /** The family's variants, in cube order. */
  readonly variants: readonly VariantSpec[]
}

/** Family rows in settings order (orders 12–16, under ui-theme-rose-pine's 11). */
export const FAMILIES: readonly FamilySpec[] = [
  {
    key: 'rose-pine',
    titleKey: 'rosePine.title',
    variants: [
      { id: ROSE_PINE_MAIN_THEME.id, labelKey: 'rosePine.main', swatch: [ROSE_PINE_MAIN_PALETTE.error, ROSE_PINE_MAIN_PALETTE.warn, ROSE_PINE_MAIN_PALETTE.success] },
      { id: ROSE_PINE_DAWN_THEME.id, labelKey: 'rosePine.dawn', swatch: [ROSE_PINE_DAWN_PALETTE.error, ROSE_PINE_DAWN_PALETTE.warn, ROSE_PINE_DAWN_PALETTE.success] },
    ],
  },
  {
    key: 'tokyo-night',
    titleKey: 'tokyoNight.title',
    variants: [
      { id: TOKYO_NIGHT_THEME.id, labelKey: 'tokyoNight.night', swatch: [TOKYO_NIGHT_PALETTE.error, TOKYO_NIGHT_PALETTE.warn, TOKYO_NIGHT_PALETTE.success] },
      { id: TOKYO_NIGHT_STORM_THEME.id, labelKey: 'tokyoNight.storm', swatch: [TOKYO_NIGHT_STORM_PALETTE.error, TOKYO_NIGHT_STORM_PALETTE.warn, TOKYO_NIGHT_STORM_PALETTE.success] },
    ],
  },
  {
    key: 'dracula',
    titleKey: 'dracula.title',
    variants: [
      { id: DRACULA_THEME.id, labelKey: 'dracula.cube', swatch: [DRACULA_PALETTE.error, DRACULA_PALETTE.warn, DRACULA_PALETTE.success] },
    ],
  },
  {
    key: 'ayu',
    titleKey: 'ayu.title',
    variants: [
      { id: AYU_DARK_THEME.id, labelKey: 'ayu.dark', swatch: [AYU_DARK_PALETTE.error, AYU_DARK_PALETTE.warn, AYU_DARK_PALETTE.success] },
      { id: AYU_MIRAGE_THEME.id, labelKey: 'ayu.mirage', swatch: [AYU_MIRAGE_PALETTE.error, AYU_MIRAGE_PALETTE.warn, AYU_MIRAGE_PALETTE.success] },
      { id: AYU_LIGHT_THEME.id, labelKey: 'ayu.light', swatch: [AYU_LIGHT_PALETTE.error, AYU_LIGHT_PALETTE.warn, AYU_LIGHT_PALETTE.success] },
    ],
  },
  {
    key: 'catppuccin',
    titleKey: 'catppuccin.title',
    variants: [
      { id: CATPPUCCIN_LATTE_THEME.id, labelKey: 'catppuccin.latte', swatch: [CATPPUCCIN_LATTE_PALETTE.error, CATPPUCCIN_LATTE_PALETTE.warn, CATPPUCCIN_LATTE_PALETTE.success] },
      { id: CATPPUCCIN_FRAPPE_THEME.id, labelKey: 'catppuccin.frappe', swatch: [CATPPUCCIN_FRAPPE_PALETTE.error, CATPPUCCIN_FRAPPE_PALETTE.warn, CATPPUCCIN_FRAPPE_PALETTE.success] },
      { id: CATPPUCCIN_MACCHIATO_THEME.id, labelKey: 'catppuccin.macchiato', swatch: [CATPPUCCIN_MACCHIATO_PALETTE.error, CATPPUCCIN_MACCHIATO_PALETTE.warn, CATPPUCCIN_MACCHIATO_PALETTE.success] },
      { id: CATPPUCCIN_MOCHA_THEME.id, labelKey: 'catppuccin.mocha', swatch: [CATPPUCCIN_MOCHA_PALETTE.error, CATPPUCCIN_MOCHA_PALETTE.warn, CATPPUCCIN_MOCHA_PALETTE.success] },
    ],
  },
]

/** Every theme the pack registers, in family order. */
export const EXTRA_THEMES: readonly ThemeDefinition[] = [
  ROSE_PINE_MAIN_THEME,
  ROSE_PINE_DAWN_THEME,
  TOKYO_NIGHT_THEME,
  TOKYO_NIGHT_STORM_THEME,
  DRACULA_THEME,
  AYU_DARK_THEME,
  AYU_MIRAGE_THEME,
  AYU_LIGHT_THEME,
  CATPPUCCIN_LATTE_THEME,
  CATPPUCCIN_FRAPPE_THEME,
  CATPPUCCIN_MACCHIATO_THEME,
  CATPPUCCIN_MOCHA_THEME,
]

/** Registry ids the pack owns (durable-selection and mirror comparisons). */
export const EXTRA_THEME_IDS: readonly string[] = EXTRA_THEMES.map(theme => theme.id)
