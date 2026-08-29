import { Context } from '@deepseek-ai/cordis'
import { describe, expect, it } from 'vitest'
import { SettingsProvider, settingsNamespace, type SettingsNamespace } from '@deepseek-ai/dsh-settings'
import { apply } from '../src/index.ts'
import { ROSE_PINE_SETTINGS_NAMESPACE, RosePineSettingsSchema } from '../src/rose-pine-settings.ts'

class MemorySettings extends SettingsProvider {
  readonly writable = true
  protected load(): Promise<Record<string, unknown>> { return Promise.resolve({}) }
  protected persist(_ns: SettingsNamespace, _section: Record<string, unknown>): Promise<void> {
    return Promise.resolve()
  }
}

describe('ui-theme-rose-pine host', () => {
  it('registers, validates, and disposes the durable namespace with its fiber', async () => {
    const ctx = new Context()
    await ctx.plugin(MemorySettings).await()
    const fiber = ctx.plugin({ apply })
    await fiber.await()
    const ns = settingsNamespace(ROSE_PINE_SETTINGS_NAMESPACE)
    expect(ctx.settings.get(ns)).toEqual({ active: false, fallback: 'system' })
    await ctx.settings.update(ns, { active: true, fallback: 'dark' })
    expect(ctx.settings.get(ns)).toEqual({ active: true, fallback: 'dark' })
    // The schema is the wire envelope the browser scope rehydrates against.
    expect(RosePineSettingsSchema.toJSON()).toBeDefined()
    await fiber.dispose()
    expect(ctx.settings.describe().map(row => row.ns)).not.toContain(ns)
  })

  it('stays quiet without a settings provider', async () => {
    const ctx = new Context()
    const fiber = ctx.plugin({ apply })
    await fiber.await()
    await fiber.dispose()
    expect(ctx.get('settings')).toBeUndefined()
  })
})
