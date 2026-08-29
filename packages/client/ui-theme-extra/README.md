# @deepseek-ai/dsh-client-ui-theme-extra

English | [中文](README.zh.md)

Extra theme pack: a browser plugin that registers eleven additional palettes into `ctx.theme` as override-layer themes — [Rosé Pine](https://rosepinetheme.com/) Main (`rose-pine-main`) and Dawn (`rose-pine-dawn`, `colorScheme: 'light'`; Moon ships separately in [ui-theme-rose-pine](../ui-theme-rose-pine/README.md) as `rose-pine`), [Tokyo Night](https://github.com/tokyo-night/tokyo-night-vscode-theme) (`tokyo-night`) and Storm (`tokyo-night-storm`), [Dracula](https://draculatheme.com/) (`dracula`), [Ayu](https://github.com/ayu-theme) Dark/Mirage/Light (`ayu-dark`, `ayu-mirage`, `ayu-light`), and all four [Catppuccin](https://catppuccin.com/) flavors (`catppuccin-latte`, `catppuccin-frappe`, `catppuccin-macchiato`, `catppuccin-mocha`). Each theme is a pure alias-token map — every value is one of the palette's hex steps or a translucent tint of one — projected onto `--dsw-*` variables through the shared `defineTheme` helper (`src/client/tokens/palette.ts`), which maps any semantic palette onto the exact token surface ui-theme-rose-pine established. The package adds no theme semantics of its own: registration, resolution, snapshots, and the `theme/change` event all belong to [ui-theme](../ui-theme/README.md).

Selection is durable through this package's own Host settings namespace, `ui-theme-extra` (`active: string` carrying the selected theme id — `''` when none — registered by the node half when a settings provider is composed). The browser half mirrors the theme preference into that field on every change — selecting any pack theme writes its id, switching back to any built-in preference writes `''` together with a `fallback` field recording the chosen built-in — and re-applies the recorded theme at activation (or when a later Host-side push arrives, so a second browser window converges through the shared document) while the selection stands; a window that receives someone else's clearing concedes to that recorded fallback. ui-theme's adoption counterpart never lets the durable built-in document override this live third-party selection, which is what keeps the palette stable across the mirror waves every settings write triggers. Disposal order matters: registry disposal resets the live preference to the default, and this plugin flags its teardown BEFORE disposing its registrations so that reset can never persist an empty selection over the user's choice; HMR collapse therefore keeps the selection and the next activation restores it. Like every third-party theme, the pack's entries are in-process registry members: they never cross ui-theme's built-in settings schema, and the pre-plugin loading page keeps ui-theme's light/dark/system bootstrap, applying the palette only once the browser plugin tree activates.

The selection surface is one General-settings row per family (slot `settings.general.item`, ids `appearance-rose-pine`, `appearance-tokyo-night`, `appearance-dracula`, `appearance-ayu`, `appearance-catppuccin`, orders 12–16 — directly under ui-theme-rose-pine's Moon row at order 11), each rendering one selector cube per variant. Every cube's three-dot swatch carries the variant's own literal error/warn/success steps, so each cube previews its own palette even while another theme is active.

## Model Experience

None, as the plugin manages a browser color preference; nothing here reaches a model request.

#### KV Cache effect

None; this package neither assembles nor sends a provider request.

## Known Limitations and Deferred Work

- **Loading-page flash** — the pre-plugin bootstrap embeds only the built-in light/dark/system semantics, so with a pack theme durable the first frames after a reload render the fallback palette until the plugin tree activates.
- **Tokyo Night Day missing** — only Night and Storm are registered; the upstream Day (light) variant would slot into the same family row with its own palette and theme id.
