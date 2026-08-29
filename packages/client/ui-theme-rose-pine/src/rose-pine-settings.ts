/** Rosé Pine preference stored in the Host user-settings document. */

import z from '@deepseek-ai/schemastery'

/** Settings namespace owned by the Rose Pine theme plugin. */
export const ROSE_PINE_SETTINGS_NAMESPACE = 'ui-theme-rose-pine'

/** Field carrying whether the registered Rosé Pine theme backs the active preference. */
export const ROSE_PINE_ACTIVE_FIELD = 'active'

/**
 * Field recording the built-in preference to restore when the flag is cleared
 * by another window. The union is declared locally: the client bundle purity
 * gate forbids importing ui-theme for one const, and the durable document
 * stays self-describing regardless.
 */
export const ROSE_PINE_FALLBACK_FIELD = 'fallback'

/** Built-in preferences the concession target may name. */
export const ROSE_PINE_FALLBACKS = ['light', 'dark', 'system'] as const

/** The built-in preference a clearing window recorded. */
export type RosePineFallback = typeof ROSE_PINE_FALLBACKS[number]

/** Default concession target when the document predates the field. */
export const DEFAULT_ROSE_PINE_FALLBACK: RosePineFallback = 'system'

/** Durable Rosé Pine section shared by the Host schema and the browser scope. */
export interface RosePineSettings {
  /** Whether the plugin's theme backs the active theme preference. */
  active: boolean
  /** Built-in preference to restore when another window clears the flag. */
  fallback: RosePineFallback
}

/** Durable Rosé Pine schema; also the wire envelope the browser scope validates against. */
export const RosePineSettingsSchema: z<RosePineSettings> = z.object({
  [ROSE_PINE_ACTIVE_FIELD]: z.boolean().default(false),
  [ROSE_PINE_FALLBACK_FIELD]: z.union([...ROSE_PINE_FALLBACKS]).default(DEFAULT_ROSE_PINE_FALLBACK),
})
