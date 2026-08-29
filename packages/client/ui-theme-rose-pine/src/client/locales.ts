/** `settings.theme-rose-pine` namespace dictionaries (the Rosé Pine row's copy). */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'rosePine.title': 'Rosé Pine 主题',
  'rosePine.cube': 'Rosé Pine',
} satisfies Record<string, string>

/** The settings.theme-rose-pine namespace key union. */
export type RosePineLocaleKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'rosePine.title': 'Rosé Pine theme',
  'rosePine.cube': 'Rosé Pine',
} satisfies Record<RosePineLocaleKey, string>
