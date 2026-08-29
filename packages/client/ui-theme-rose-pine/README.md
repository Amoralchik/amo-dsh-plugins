# @deepseek-ai/dsh-client-ui-theme-rose-pine

English | [中文](README.zh.md)

Rosé Pine theme plugin: a browser plugin that registers the [Rosé Pine Moon](https://rosepinetheme.com/) palette into `ctx.theme` as one override-layer theme (`id: 'rose-pine'`, `colorScheme: 'dark'`) and owns its selection surface. The theme is a pure alias-token map — every value is one of the palette's fifteen steps or a translucent tint of one — projected onto `--dsw-*` variables by ui-layout's presenter while the theme backs the active preference; tokens the map omits keep their legible dark defaults from ui-theme's sheets. The package adds no theme semantics of its own: registration, resolution, snapshots, and the `theme/change` event all belong to [ui-theme](../ui-theme/README.md).

Selection is durable through this package's own Host settings namespace, `ui-theme-rose-pine` (`active: boolean`, registered by the node half when a settings provider is composed). The browser half mirrors the theme preference into that flag on every change — selecting Rosé Pine writes `active: true`, switching back to any built-in preference writes `false` together with a `fallback` field recording the chosen built-in — and re-applies the theme at activation (or when a later Host-side push arrives, so a second browser window converges through the shared document) while the flag stands; a window that receives someone else's clearing concedes to that recorded fallback. ui-theme's adoption counterpart never lets the durable built-in document override this live third-party selection, which is what keeps the palette stable across the mirror waves every settings write triggers. Disposal order matters: registry disposal resets the live preference to the default, and this plugin flags its teardown BEFORE disposing its registration so that reset can never persist an `active: false` over the user's choice; HMR collapse therefore keeps the selection and the next activation restores it. Like every third-party theme, Rosé Pine is an in-process registry entry: it never crosses ui-theme's built-in settings schema, and the pre-plugin loading page keeps ui-theme's light/dark/system bootstrap, applying the palette only once the browser plugin tree activates.

The General-settings row (slot `settings.general.item`, id `appearance-rose-pine`, order 11 — directly under ui-theme's Appearance row) renders one selector cube with three overlapping swatch dots. The dots ride the state-error/warn/success aliases rather than literal colors, so the swatch previews Rosé Pine accents exactly while the theme is active and stays on the current palette otherwise.

## Model Experience

None, as the plugin manages a browser color preference; nothing here reaches a model request.

#### KV Cache effect

None; this package neither assembles nor sends a provider request.

## Known Limitations and Deferred Work

- **Loading-page flash** — the pre-plugin bootstrap embeds only the built-in light/dark/system semantics, so with Rosé Pine durable the first frames after a reload render the fallback palette until the plugin tree activates.
- **One palette variant** — the map encodes Moon only; the upstream base (darker) and dawn (light) variants would each need their own theme id, and a light variant cannot reuse this dark-only definition.
