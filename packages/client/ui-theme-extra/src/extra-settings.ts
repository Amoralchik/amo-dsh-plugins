/** Extra theme pack preference stored in the Host user-settings document. */

import z from '@deepseek-ai/schemastery'

/** Settings namespace owned by the extra theme pack plugin. */
export const EXTRA_SETTINGS_NAMESPACE = 'ui-theme-extra'

/**
 * Field carrying which of the pack's registered theme ids backs the active
 * preference. An empty string means no pack theme is selected.
 */
export const EXTRA_ACTIVE_FIELD = 'active'

/**
 * Field recording the built-in preference to restore when the selection is
 * cleared by another window. The union is declared locally: the client bundle
 * purity gate forbids importing ui-theme for one const, and the durable
 * document stays self-describing regardless.
 */
export const EXTRA_FALLBACK_FIELD = 'fallback'

/** Built-in preferences the concession target may name. */
export const EXTRA_FALLBACKS = ['light', 'dark', 'system'] as const

/** The built-in preference a clearing window recorded. */
export type ExtraFallback = typeof EXTRA_FALLBACKS[number]

/** Default concession target when the document predates the field. */
export const DEFAULT_EXTRA_FALLBACK: ExtraFallback = 'system'

/** Durable extra-pack section shared by the Host schema and the browser scope. */
export interface ExtraSettings {
  /** The pack theme id backing the active preference, or '' when none does. */
  active: string
  /** Built-in preference to restore when another window clears the selection. */
  fallback: ExtraFallback
}

/** Durable extra-pack schema; also the wire envelope the browser scope validates against. */
export const ExtraSettingsSchema: z<ExtraSettings> = z.object({
  [EXTRA_ACTIVE_FIELD]: z.string().default(''),
  [EXTRA_FALLBACK_FIELD]: z.union([...EXTRA_FALLBACKS]).default(DEFAULT_EXTRA_FALLBACK),
})
