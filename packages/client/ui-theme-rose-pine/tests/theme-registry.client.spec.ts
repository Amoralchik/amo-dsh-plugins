// @vitest-environment jsdom
/** Integration with the REAL ThemeRuntime: the Rosé Pine definition registers,
 * activates, projects into the snapshot tokens, and its disposal resets the
 * preference — the exact registry contract this plugin builds on. */
import { Context } from '@deepseek-ai/cordis'
import { describe, expect, it } from 'vitest'
import { stubSettingsScope } from '@deepseek-ai/dsh-client-test-runtime'
import type { ThemeSettings } from '@deepseek-ai/dsh-client-ui-theme/client'
import { ThemeRuntime } from '@deepseek-ai/dsh-client-ui-theme/client'
import { ROSE_PINE_THEME, ROSE_PINE_THEME_ID } from '../src/client/tokens.ts'

function runtime(): ThemeRuntime {
  return new ThemeRuntime(new Context(), stubSettingsScope<ThemeSettings>().scope)
}

describe('Rosé Pine over the real ThemeRuntime', () => {
  it('registers as a selectable theme and resolves through setTheme', () => {
    const theme = runtime()
    theme.register(ROSE_PINE_THEME)
    expect(theme.getTheme().themes.map(t => t.id)).toEqual(['light', 'dark', 'rose-pine'])
    theme.setTheme(ROSE_PINE_THEME_ID)
    const snapshot = theme.getTheme()
    expect(snapshot.preference).toBe('rose-pine')
    expect(snapshot.active.id).toBe('rose-pine')
    expect(snapshot.active.colorScheme).toBe('dark')
    // The presenter consumes active.tokens: the palette must ride them.
    expect(snapshot.active.tokens['--dsw-alias-bg-base']).toBe('#232136')
    expect(snapshot.active.tokens['--dsw-alias-label-primary']).toBe('#e0def4')
  })

  it('keeps the built-in preference durable while rose-pine is an in-process selection', () => {
    const theme = runtime()
    const disposeTheme = theme.register(ROSE_PINE_THEME)
    theme.setTheme('dark')
    theme.setTheme(ROSE_PINE_THEME_ID)
    // Disposal resets the live preference without overwriting any built-in
    // durable value (the plugin's own namespace carries the custom flag).
    disposeTheme()
    expect(theme.getTheme().preference).toBe('system')
    expect(theme.getTheme().themes.map(t => t.id)).toEqual(['light', 'dark'])
  })
})
