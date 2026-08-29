/**
 * Browser extra theme pack plugin: registers the Rosé Pine Main/Dawn, Tokyo
 * Night, Dracula, Ayu, and Catppuccin palettes into `ctx.theme` as
 * alias-layer override themes and owns their General-settings selection rows.
 * The registry's own contract stays authoritative — this package adds no
 * theme semantics, it only supplies the token values and a durable selection:
 * a family-row cube writes through `theme.setTheme(id)`, the change listener
 * mirrors the preference into this package's own Host settings namespace
 * (`ui-theme-extra`, `active` carrying the selected id), and activation (or a
 * later Host-side push, e.g. from a second browser window) re-applies the
 * recorded theme while the selection stands. The pre-plugin loading page is
 * ui-theme's built-in concern and keeps its light/dark/system bootstrap; a
 * custom theme applies once the browser plugin tree activates.
 */
import type { BoundActions } from '@deepseek-ai/dsh-client-ui-slots'
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: the ctx.settingsScope Context merge. Cross-plugin collaboration
// goes through the service, never a value import (client bundle purity gate).
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
// Type-only: pulls the theme plugin's Context merge (ctx.theme).
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import type { ThemeSnapshot } from '@deepseek-ai/dsh-client-ui-theme/client'
import { createFamilyRow, type FamilyRowInjected } from './FamilyRow.tsx'
import { createExtraRowStore } from './settings-store.ts'
import { en, zh, type ExtraLocaleKey } from './locales.ts'
import { EXTRA_THEMES, EXTRA_THEME_IDS, FAMILIES } from './tokens/index.ts'
import {
  EXTRA_ACTIVE_FIELD, EXTRA_FALLBACK_FIELD, EXTRA_FALLBACKS, EXTRA_SETTINGS_NAMESPACE,
  type ExtraFallback, type ExtraSettings,
} from '../extra-settings.ts'

export type { FamilyRowComponent, FamilyRowComponentProps, FamilyRowInjected } from './FamilyRow.tsx'
export type { ExtraRowState } from './settings-store.ts'

/** Namespace owning this feature's settings-row copy. */
export const SETTINGS_NS = 'settings.theme-extra'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** The extra theme pack rows' copy. */
    'settings.theme-extra': ExtraLocaleKey
  }
}

/** Whether one runtime preference names a theme this pack registered. */
function isExtraTheme(value: string): boolean {
  return EXTRA_THEME_IDS.includes(value)
}

/**
 * Required services: the theme registry, plus slots/locale for the selection
 * rows and the settings transport for the durable selection. `remote` carries
 * the forwarded settings invalidation that `ctx.settingsScope.bind(spec)`
 * subscribes to on this context.
 */
export const inject = ['theme', 'slots', 'locale', 'connection', 'remote', 'settingsScope']

/**
 * Client plugin body: register every pack theme, bind the durable selection
 * scope, mirror preference changes into it, and contribute one
 * General-settings row per family.
 * @param ctx - client cordis context.
 */
export function apply(ctx: ClientContext): void {
  const theme = ctx.theme
  // Registry disposal resets the active preference back to the default. Flag
  // BEFORE disposing so the resulting theme/change event cannot persist an
  // empty selection over the user's choice — teardown (including HMR
  // collapse) must keep the durable selection intact for the next activation.
  let disposing = false
  ctx.effect(() => {
    const disposers = EXTRA_THEMES.map(definition => theme.register(definition))
    return () => {
      disposing = true
      for (const dispose of disposers) dispose()
    }
  }, 'ui-theme-extra: theme registration')

  const host = ctx.settingsScope.bind<ExtraSettings>({ namespace: EXTRA_SETTINGS_NAMESPACE })

  // The document revision this fiber last observed. A concession (another
  // window clearing the selection) is recognized only across a CHANGED
  // revision, so the baseline arrival of a stale `active: ''` can never undo
  // a click made while the first document was still loading.
  let lastSeenRevision: number | undefined

  /**
   * React to durable-document movements in both directions. A standing
   * selection applies (or re-applies) its theme — at boot, and when a later
   * Host-side push selects one from another window. A selection cleared by a
   * revision this fiber observed changing concedes to the fallback the
   * switching window recorded; without that arm a second browser would keep
   * the palette while the document says otherwise, because ui-theme's
   * adoption deliberately never overrides a live third-party preference.
   */
  const onScope = (): void => {
    const snapshot = host.getSnapshot()
    const section = snapshot.value
    const revisionChanged = snapshot.revision !== undefined && snapshot.revision !== lastSeenRevision
    if (snapshot.revision !== undefined) lastSeenRevision = snapshot.revision
    if (section === undefined) return
    // `preference` is typed as the built-in union but carries any registered
    // id at runtime (ui-theme's setTheme writes third-party ids through its
    // own internal cast), so comparisons read it back as a string.
    if (isExtraTheme(section.active)) {
      if ((theme.getTheme().preference as string) !== section.active) theme.setTheme(section.active)
      return
    }
    if (section.active === '' && revisionChanged && !disposing
      && isExtraTheme(theme.getTheme().preference)) {
      theme.setTheme(section.fallback)
    }
  }

  const store = createExtraRowStore()
  let bound: BoundActions<typeof store> | undefined
  // The previously seen runtime preference. De-selection persists only as a
  // TRANSITION away from this pack while the plugin is mounted: at boot the
  // registry still holds its default while the durable selection already
  // stands, and writing that state-based mismatch down would erase the user's
  // selection before onScope() restores it.
  let lastSeenPreference: string | undefined
  const sync = (snapshot: ThemeSnapshot): void => {
    bound?.sync(snapshot.preference, snapshot.revision)
    const preference = snapshot.preference as string
    const previous = lastSeenPreference
    lastSeenPreference = preference
    if (disposing) return
    const desired = isExtraTheme(preference)
    if (!desired && (previous === undefined || !isExtraTheme(previous))) return
    const section = host.getSnapshot().value
    if (section === undefined) return
    if (desired) {
      if (section.active !== preference) void host.set(EXTRA_ACTIVE_FIELD, preference)
      return
    }
    // Transition away while mounted: clear the selection and record the
    // built-in the user chose, so other windows concede to the same target.
    if (section.active !== '') void host.set(EXTRA_ACTIVE_FIELD, '')
    if (section.fallback !== preference && isFallback(preference)) {
      void host.set(EXTRA_FALLBACK_FIELD, preference)
    }
  }

  /** Whether one runtime preference is a writable concession target. */
  function isFallback(value: string): value is ExtraFallback {
    return (EXTRA_FALLBACKS as readonly string[]).includes(value)
  }

  ctx.on('theme/change', sync)
  // Re-sync from the getter so no event is lost between registration and the
  // subscription above.
  sync(theme.getTheme())
  ctx.effect(
    () => host.subscribe(() => { onScope() }),
    'ui-theme-extra: settings scope adoption',
  )
  onScope()

  ctx.effect(() => ctx.locale.register(SETTINGS_NS, { zh, en }), 'ui-theme-extra: settings row dictionaries')

  const injected = (actions: BoundActions<typeof store>): FamilyRowInjected => {
    bound = actions
    // Seal the init window exactly like the Appearance row does.
    sync(theme.getTheme())
    return {
      selectTheme: (id: string) => { theme.setTheme(id) },
    }
  }
  FAMILIES.forEach((family, index) => {
    ctx.slots.inject('settings.general.item', () => ctx.slots.register({
      name: 'settings.general.item',
      id: `appearance-${family.key}`,
      order: 12 + index,
      store,
      locale: SETTINGS_NS,
      inject: injected,
    }, createFamilyRow(family)))
  })
}
