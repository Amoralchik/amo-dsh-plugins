// @vitest-environment jsdom
/** Integration with the REAL ThemeRuntime: every pack definition registers,
 * activates, projects into the snapshot tokens, and disposal resets the
 * preference — the exact registry contract this plugin builds on. */
import { Context } from '@deepseek-ai/cordis'
import { describe, expect, it } from 'vitest'
import { stubSettingsScope } from '@deepseek-ai/dsh-client-test-runtime'
import type { ThemeSettings } from '@deepseek-ai/dsh-client-ui-theme/client'
import { ThemeRuntime } from '@deepseek-ai/dsh-client-ui-theme/client'
import { EXTRA_THEMES, EXTRA_THEME_IDS } from '../src/client/tokens/index.ts'

function runtime(): ThemeRuntime {
  return new ThemeRuntime(new Context(), stubSettingsScope<ThemeSettings>().scope)
}

describe('extra theme pack over the real ThemeRuntime', () => {
  it('registers every variant as a selectable theme and resolves through setTheme', () => {
    const theme = runtime()
    for (const definition of EXTRA_THEMES) theme.register(definition)
    expect(theme.getTheme().themes.map(t => t.id)).toEqual(['light', 'dark', ...EXTRA_THEME_IDS])

    theme.setTheme('tokyo-night')
    let snapshot = theme.getTheme()
    expect(snapshot.preference).toBe('tokyo-night')
    expect(snapshot.active.id).toBe('tokyo-night')
    expect(snapshot.active.colorScheme).toBe('dark')
    // The presenter consumes active.tokens: the palette must ride them.
    expect(snapshot.active.tokens['--dsw-alias-bg-base']).toBe('#1a1b26')
    expect(snapshot.active.tokens['--dsw-alias-label-primary']).toBe('#c0caf5')

    theme.setTheme('catppuccin-latte')
    snapshot = theme.getTheme()
    expect(snapshot.active.colorScheme).toBe('light')
    expect(snapshot.active.tokens['--dsw-alias-bg-base']).toBe('#eff1f5')
  })

  it('keeps the built-in preference durable while a pack theme is an in-process selection', () => {
    const theme = runtime()
    const disposers = EXTRA_THEMES.map(definition => theme.register(definition))
    theme.setTheme('dark')
    theme.setTheme('dracula')
    // Disposal resets the live preference without overwriting any built-in
    // durable value (the plugin's own namespace carries the custom selection).
    for (const dispose of disposers) dispose()
    expect(theme.getTheme().preference).toBe('system')
    expect(theme.getTheme().themes.map(t => t.id)).toEqual(['light', 'dark'])
  })
})
