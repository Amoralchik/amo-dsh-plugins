/** `settings.theme-extra` namespace dictionaries (the family rows' copy). */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'rosePine.title': 'Rosé Pine 主题',
  'rosePine.main': 'Main',
  'rosePine.dawn': 'Dawn',
  'tokyoNight.title': 'Tokyo Night 主题',
  'tokyoNight.night': 'Night',
  'tokyoNight.storm': 'Storm',
  'dracula.title': 'Dracula 主题',
  'dracula.cube': 'Dracula',
  'ayu.title': 'Ayu 主题',
  'ayu.dark': 'Dark',
  'ayu.mirage': 'Mirage',
  'ayu.light': 'Light',
  'catppuccin.title': 'Catppuccin 主题',
  'catppuccin.latte': 'Latte',
  'catppuccin.frappe': 'Frappé',
  'catppuccin.macchiato': 'Macchiato',
  'catppuccin.mocha': 'Mocha',
} satisfies Record<string, string>

/** The settings.theme-extra namespace key union. */
export type ExtraLocaleKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'rosePine.title': 'Rosé Pine variants',
  'rosePine.main': 'Main',
  'rosePine.dawn': 'Dawn',
  'tokyoNight.title': 'Tokyo Night',
  'tokyoNight.night': 'Night',
  'tokyoNight.storm': 'Storm',
  'dracula.title': 'Dracula',
  'dracula.cube': 'Dracula',
  'ayu.title': 'Ayu',
  'ayu.dark': 'Dark',
  'ayu.mirage': 'Mirage',
  'ayu.light': 'Light',
  'catppuccin.title': 'Catppuccin',
  'catppuccin.latte': 'Latte',
  'catppuccin.frappe': 'Frappé',
  'catppuccin.macchiato': 'Macchiato',
  'catppuccin.mocha': 'Mocha',
} satisfies Record<ExtraLocaleKey, string>
