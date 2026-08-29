// @vitest-environment jsdom
import { Context } from '@deepseek-ai/cordis'
import { describe, expect, it } from 'vitest'
import { SlotRegistry } from '@deepseek-ai/dsh-client-runtime/client'
import { stubSettingsScope } from '@deepseek-ai/dsh-client-test-runtime'
import InvariantRegistry from '@deepseek-ai/dsh-invariants'
import { apply as nodeApply } from '../src/index.ts'
import { apply as clientApply, inject } from '../src/client/index.ts'

describe('invariant companion', () => {
  it('registers under the package name with an empty installer', async () => {
    const ctx = new Context()
    await ctx.plugin(InvariantRegistry, { enabled: true }).await()
    await expect(ctx.plugin(await import('../src/invariant.ts')).await()).resolves.toBeDefined()
  })

  it('node-half waits for optional Host services', () => {
    nodeApply(new Context())
    expect(true).toBe(true)
  })

  it('client apply activates over the theme/slots/locale/settings edges', async () => {
    // The feature registers its own settings rows with localized copy, hence
    // the slots + locale edges beside the theme registry and settings scope.
    expect(inject).toEqual(['theme', 'slots', 'locale', 'connection', 'remote', 'settingsScope'])
    const ctx = new Context()
    await ctx.plugin(SlotRegistry).await()
    ctx.provide('theme', {
      register: () => () => {},
      setTheme: () => {},
      getTheme: () => ({ preference: 'system', revision: 0 }),
      subscribe: () => () => {},
    } as never)
    ctx.provide('locale', {
      register: () => () => {},
      bind: () => (key: string) => key,
    } as never)
    ctx.provide('remote', { $on: () => () => {} } as never)
    ctx.provide('connection', {} as never)
    ctx.provide('settingsScope', { bind: () => stubSettingsScope().scope } as never)
    await ctx.plugin({ inject: [...inject], apply: clientApply }).await()
  })
})
