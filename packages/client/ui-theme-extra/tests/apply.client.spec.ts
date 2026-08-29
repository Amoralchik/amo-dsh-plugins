// @vitest-environment jsdom
/** ui-theme-extra apply wiring: theme registration, the durable selection
 * riding this package's own settings scope, family-row registration, disposal
 * keeping the user's selection intact, and HMR collapse recovery. */
import { Context } from '@deepseek-ai/cordis'
import { describe, expect, it, vi } from 'vitest'
import { SlotRegistry } from '@deepseek-ai/dsh-client-runtime/client'
import { LocaleRuntime } from '@deepseek-ai/dsh-client-locale/client'
import { stubSettingsScope } from '@deepseek-ai/dsh-client-test-runtime'
import type { ThemeDefinition } from '@deepseek-ai/dsh-client-ui-theme/client'
import { apply, inject, SETTINGS_NS } from '../src/client/index.ts'
import { FAMILIES } from '../src/client/tokens/index.ts'
import { DRACULA_THEME } from '../src/client/tokens/dracula.ts'
import {
  EXTRA_ACTIVE_FIELD, EXTRA_FALLBACK_FIELD,
  type ExtraSettings,
} from '../src/extra-settings.ts'
import type { createExtraRowStore } from '../src/client/settings-store.ts'

const SLOT = 'settings.general.item'

/**
 * Minimal ThemeRuntime double: registry semantics my plugin relies on
 * (register/duplicate throw/disposal reset) with synchronous change events.
 */
class FakeTheme {
  preference = 'system'
  revision = 0
  /** The real registry always carries the built-in pair. */
  private readonly themes = new Set<string>(['light', 'dark'])

  constructor(private readonly ctx: Context) {}

  getTheme(): { preference: string; revision: number } {
    return { preference: this.preference, revision: this.revision }
  }

  register(definition: ThemeDefinition): () => void {
    if (this.themes.has(definition.id)) throw new Error(`theme "${definition.id}" is already registered`)
    this.themes.add(definition.id)
    return () => {
      if (!this.themes.delete(definition.id)) return
      if (this.preference === definition.id) {
        this.preference = 'system'
        this.publish()
      }
    }
  }

  setTheme(id: string): void {
    if (id !== 'system' && !this.themes.has(id)) throw new Error(`theme "${id}" is not registered`)
    if (this.preference === id) return
    this.preference = id
    this.publish()
  }

  private publish(): void {
    this.revision += 1
    // The real service publishes through the cordis event, and so must the
    // double: the plugin listens on ctx.on('theme/change'), not on the class.
    this.ctx.emit('theme/change', { ...this.getTheme() } as never)
  }
}

async function bench() {
  const ctx = new Context()
  await ctx.plugin(SlotRegistry).await()
  const locale = new LocaleRuntime(ctx)
  locale.setLocale('zh')
  ctx.provide('locale', locale)
  const theme = new FakeTheme(ctx)
  ctx.provide('theme', theme as never)
  const stub = stubSettingsScope<ExtraSettings>()
  // The real scope folds an accepted write back into its snapshot; emulate
  // that here so de-selection compares against the folded value.
  stub.set.mockImplementation((field: string, value: unknown) => {
    const current = stub.scope.getSnapshot().value
    // The real write settles asynchronously; nothing here awaits it.
    stub.publish({
      status: 'ready',
      writable: true,
      value: {
        ...(current ?? { active: '', fallback: 'system' }),
        [field]: value,
      },
    })
    return undefined
  })
  ctx.provide('settingsScope', { bind: () => stub.scope } as never)
  // The forwarded-event port the settings scope rides; never fires here.
  ctx.provide('remote', { $on: () => () => {} } as never)
  ctx.provide('connection', {} as never)
  return { ctx, theme, stub, slots: ctx.get('slots') as SlotRegistry, locale }
}

/** Stand in for the settings shell: declare the General item slot from root. */
function declareItems(slots: SlotRegistry): () => void {
  return slots.register(
    { name: 'root', children: { [SLOT]: { kind: 'list', scope: 'root' } } } as never,
    () => null,
  )
}

/** Mirror the framework's inject choreography for the Dracula family row. */
function faceOf(slots: SlotRegistry) {
  const entry = slots.entries(SLOT).find(e => e.options.id === 'appearance-dracula')!
  const handle = entry.store as ReturnType<typeof createExtraRowStore>
  const instance = handle.create()
  const face = (entry.inject as unknown as (a: typeof instance.actions) => { selectTheme: (id: string) => void })(instance.actions)
  return { entry, instance, face }
}

describe('ui-theme-extra apply', () => {
  it('declares the theme and settings edges', () => {
    expect(inject).toEqual(['theme', 'slots', 'locale', 'connection', 'remote', 'settingsScope'])
  })

  it('registers every theme, localized copy, and one General row per family', async () => {
    const b = await bench()
    declareItems(b.slots)
    await b.ctx.plugin({ inject: [...inject], apply }).await()
    expect(b.theme.getTheme().preference).toBe('system')
    expect(b.locale.bind(SETTINGS_NS)('tokyoNight.title')).toBe('Tokyo Night 主题')
    b.locale.setLocale('en')
    expect(b.locale.bind(SETTINGS_NS)('tokyoNight.title')).toBe('Tokyo Night')
    const entries = b.slots.entries(SLOT)
    expect(entries.map(e => e.options.id)).toEqual(FAMILIES.map(family => `appearance-${family.key}`))
    expect(entries.map(e => e.options.order)).toEqual([12, 13, 14, 15, 16])
    for (const entry of entries) expect(entry.locale).toBe(SETTINGS_NS)
  })

  it('persists the selection on selection and de-selection through the injected face', async () => {
    const b = await bench()
    declareItems(b.slots)
    await b.ctx.plugin({ inject: [...inject], apply }).await()
    // The scope still loads: a preference flip before the first Host answer persists nothing.
    b.theme.setTheme('dark')
    expect(b.stub.set).not.toHaveBeenCalled()

    b.stub.publish({ status: 'ready', value: { active: '', fallback: 'system' }, writable: true })
    await Promise.resolve()
    const { face } = faceOf(b.slots)
    face.selectTheme('dracula')
    expect(b.theme.getTheme().preference).toBe('dracula')
    await vi.waitFor(() => { expect(b.stub.set).toHaveBeenCalledWith(EXTRA_ACTIVE_FIELD, 'dracula') })

    // Moving BETWEEN pack themes persists the new id, not a clearing.
    b.theme.setTheme('ayu-mirage')
    await vi.waitFor(() => { expect(b.stub.set).toHaveBeenCalledWith(EXTRA_ACTIVE_FIELD, 'ayu-mirage') })

    // De-selection clears the selection AND records the built-in the user
    // chose, so other windows concede to the same target.
    b.theme.setTheme('dark')
    await vi.waitFor(() => {
      expect(b.stub.set).toHaveBeenCalledWith(EXTRA_ACTIVE_FIELD, '')
      expect(b.stub.set).toHaveBeenCalledWith(EXTRA_FALLBACK_FIELD, 'dark')
    })
    expect(b.stub.set).toHaveBeenCalledTimes(4)
  })

  it('adopts the durable selection at boot and follows later Host pushes', async () => {
    const b = await bench()
    declareItems(b.slots)
    b.stub.publish({ status: 'ready', value: { active: 'tokyo-night-storm', fallback: 'system' }, writable: true })
    await b.ctx.plugin({ inject: [...inject], apply }).await()
    expect(b.theme.getTheme().preference).toBe('tokyo-night-storm')
    // Already active: converge is a no-op, not a write loop.
    b.stub.publish({ value: { active: 'tokyo-night-storm', fallback: 'system' } })
    expect(b.theme.getTheme().preference).toBe('tokyo-night-storm')
    expect(b.stub.set).not.toHaveBeenCalled()

    // A second browser's selection arrives through the shared document.
    const other = await bench()
    declareItems(other.slots)
    await other.ctx.plugin({ inject: [...inject], apply }).await()
    other.stub.publish({ status: 'ready', value: { active: 'catppuccin-mocha', fallback: 'system' }, writable: true })
    await vi.waitFor(() => { expect(other.theme.getTheme().preference).toBe('catppuccin-mocha') })
  })

  it('keeps the durable selection when the fiber disposes (registry reset must not persist a clearing)', async () => {
    const b = await bench()
    declareItems(b.slots)
    b.stub.publish({ status: 'ready', value: { active: 'rose-pine-dawn', fallback: 'system' }, writable: true })
    const fiber = b.ctx.plugin({ inject: [...inject], apply })
    await fiber.await()
    expect(b.theme.getTheme().preference).toBe('rose-pine-dawn')
    await fiber.dispose()
    // The registry disposers reset the live preference...
    expect(b.theme.getTheme().preference).toBe('system')
    // ...but no clearing crossed the wire.
    expect(b.stub.set).not.toHaveBeenCalled()

    // Re-activation restores the user's choice from the durable selection.
    const again = await bench()
    declareItems(again.slots)
    again.stub.publish({ status: 'ready', value: { active: 'rose-pine-dawn', fallback: 'system' }, writable: true })
    await again.ctx.plugin({ inject: [...inject], apply }).await()
    expect(again.theme.getTheme().preference).toBe('rose-pine-dawn')
  })

  it('recovers after an HMR collapse of the declaring entry', async () => {
    const b = await bench()
    const host = declareItems(b.slots)
    await b.ctx.plugin({ inject: [...inject], apply }).await()
    expect(b.slots.entries(SLOT)).toHaveLength(FAMILIES.length)

    host()
    expect(b.slots.entries(SLOT)).toHaveLength(0)

    declareItems(b.slots)
    await Promise.resolve()
    expect(b.slots.entries(SLOT)).toHaveLength(FAMILIES.length)
  })

  it('teardown removes the rows and the dictionaries', async () => {
    const b = await bench()
    declareItems(b.slots)
    const fiber = b.ctx.plugin({ inject: [...inject], apply })
    await fiber.await()
    await fiber.dispose()
    expect(b.slots.entries(SLOT)).toHaveLength(0)
    expect(b.locale.bind(SETTINGS_NS)('tokyoNight.title')).toBe('tokyoNight.title')
  })

  it('rejects a duplicate registration of the same theme id', async () => {
    const b = await bench()
    await b.ctx.plugin({ inject: [...inject], apply }).await()
    expect(() => b.theme.register(DRACULA_THEME)).toThrow('already registered')
  })

  it('never concedes on the baseline arrival of a stale empty selection (click while loading survives)', async () => {
    const b = await bench()
    declareItems(b.slots)
    // The scope loads LATE: the user's click already applied the theme.
    await b.ctx.plugin({ inject: [...inject], apply }).await()
    const { face } = faceOf(b.slots)
    face.selectTheme('dracula')
    expect(b.theme.getTheme().preference).toBe('dracula')
    // First document says '' — a stale pre-click snapshot, not a concession.
    b.stub.publish({ status: 'ready', value: { active: '', fallback: 'dark' }, writable: true })
    await Promise.resolve()
    expect(b.theme.getTheme().preference).toBe('dracula')
  })

  it('concedes to the recorded fallback when ANOTHER window clears the selection', async () => {
    const b = await bench()
    declareItems(b.slots)
    b.stub.publish({ status: 'ready', value: { active: 'dracula', fallback: 'system' }, revision: 1, writable: true })
    await b.ctx.plugin({ inject: [...inject], apply }).await()
    expect(b.theme.getTheme().preference).toBe('dracula')
    expect(b.stub.set).not.toHaveBeenCalled()

    // Window A switched to dark: the document moved under this fiber.
    b.stub.publish({ value: { active: '', fallback: 'dark' }, revision: 2 })
    expect(b.theme.getTheme().preference).toBe('dark')
    // The concession writes nothing back.
    expect(b.stub.set).not.toHaveBeenCalled()
  })

  it('ignores preferences owned by other theme packages when mirroring', async () => {
    const b = await bench()
    declareItems(b.slots)
    b.stub.publish({ status: 'ready', value: { active: '', fallback: 'system' }, writable: true })
    await b.ctx.plugin({ inject: [...inject], apply }).await()
    // The ui-theme-rose-pine Moon id is NOT one of this pack's ids: selecting
    // it from a standing empty selection writes nothing here.
    b.theme.register({ id: 'rose-pine', colorScheme: 'dark', tokens: {} })
    b.theme.setTheme('rose-pine')
    expect(b.stub.set).not.toHaveBeenCalled()
    // Moving from another package's theme to ours still persists normally.
    b.theme.setTheme('dracula')
    await vi.waitFor(() => { expect(b.stub.set).toHaveBeenCalledWith(EXTRA_ACTIVE_FIELD, 'dracula') })
  })
})
