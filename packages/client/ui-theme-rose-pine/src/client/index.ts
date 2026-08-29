/**
 * Browser Rosé Pine theme plugin: registers the Rosé Pine Moon palette into
 * `ctx.theme` as an alias-layer override theme (`colorScheme: 'dark'`) and
 * owns its General-settings selection row. The registry's own contract stays
 * authoritative — this package adds no theme semantics, it only supplies the
 * token values and a durable selection: the row writes through
 * `theme.setTheme('rose-pine')`, the change listener mirrors the preference
 * into this package's own Host settings namespace (`ui-theme-rose-pine`), and
 * activation (or a later Host-side push, e.g. from a second browser window)
 * re-applies the theme while that flag stands. The pre-plugin loading page is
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
import { RosePineRow, type RosePineRowInjected } from './RosePineRow.tsx'
import { createRosePineRowStore } from './settings-store.ts'
import { en, zh, type RosePineLocaleKey } from './locales.ts'
import { ROSE_PINE_THEME, ROSE_PINE_THEME_ID } from './tokens.ts'
import {
  ROSE_PINE_ACTIVE_FIELD, ROSE_PINE_FALLBACKS, ROSE_PINE_FALLBACK_FIELD,
  ROSE_PINE_SETTINGS_NAMESPACE,
  type RosePineFallback, type RosePineSettings,
} from '../rose-pine-settings.ts'

export type { RosePineRowComponentProps, RosePineRowInjected } from './RosePineRow.tsx'
export type { RosePineRowState } from './settings-store.ts'

/** Namespace owning this feature's settings-row copy. */
export const SETTINGS_NS = 'settings.theme-rose-pine'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** The Rosé Pine settings row's copy. */
    'settings.theme-rose-pine': RosePineLocaleKey
  }
}

/**
 * Required services: the theme registry, plus slots/locale for the selection
 * row and the settings transport for the durable flag. `remote` carries the
 * forwarded settings invalidation that `ctx.settingsScope.bind(spec)`
 * subscribes to on this context.
 */
export const inject = ['theme', 'slots', 'locale', 'connection', 'remote', 'settingsScope']

/**
 * Client plugin body: register the theme, bind the durable selection scope,
 * mirror preference changes into it, and contribute the General-settings row.
 * @param ctx - client cordis context.
 */
export function apply(ctx: ClientContext): void {
  const theme = ctx.theme
  // Registry disposal resets the active preference back to the default. Flag
  // BEFORE disposing so the resulting theme/change event cannot persist
  // active=false over the user's choice — teardown (including HMR collapse)
  // must keep the durable selection intact for the next activation.
  let disposing = false
  ctx.effect(() => {
    const disposeTheme = theme.register(ROSE_PINE_THEME)
    return () => {
      disposing = true
      disposeTheme()
    }
  }, 'ui-theme-rose-pine: theme registration')

  const host = ctx.settingsScope.bind<RosePineSettings>({ namespace: ROSE_PINE_SETTINGS_NAMESPACE })

  // The document revision this fiber last observed. A concession (another
  // window clearing the flag) is recognized only across a CHANGED revision,
  // so the baseline arrival of a stale `active: false` can never undo a
  // click made while the first document was still loading.
  let lastSeenRevision: number | undefined

  /**
   * React to durable-document movements in both directions. A standing flag
   * applies (or re-applies) this theme — at boot, and when a later Host-side
   * push selects it from another window. A flag cleared by a revision this
   * fiber observed changing concedes to the fallback the switching window
   * recorded; without that arm a second browser would keep the palette while
   * the document says otherwise, because ui-theme's adoption deliberately
   * never overrides a live third-party preference.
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
    if (section.active) {
      if ((theme.getTheme().preference as string) !== ROSE_PINE_THEME_ID) theme.setTheme(ROSE_PINE_THEME_ID)
      return
    }
    if (revisionChanged && !disposing
      && (theme.getTheme().preference as string) === ROSE_PINE_THEME_ID) {
      theme.setTheme(section.fallback)
    }
  }

  const store = createRosePineRowStore()
  let bound: BoundActions<typeof store> | undefined
  // The previously seen runtime preference. De-selection persists only as a
  // TRANSITION away from this theme while the plugin is mounted: at boot the
  // registry still holds its default while the durable flag already stands,
  // and writing that state-based mismatch down would erase the user's
  // selection before onScope() restores it.
  let lastSeenPreference: string | undefined
  const sync = (snapshot: ThemeSnapshot): void => {
    bound?.sync(snapshot.preference, snapshot.revision)
    const preference = snapshot.preference as string
    const previous = lastSeenPreference
    lastSeenPreference = preference
    if (disposing) return
    const desired = preference === ROSE_PINE_THEME_ID
    if (!desired && previous !== ROSE_PINE_THEME_ID) return
    const section = host.getSnapshot().value
    if (section === undefined) return
    if (desired) {
      if (!section.active) void host.set(ROSE_PINE_ACTIVE_FIELD, true)
      return
    }
    // Transition away while mounted: clear the flag and record the built-in
    // the user chose, so other windows concede to the same target.
    if (section.active) void host.set(ROSE_PINE_ACTIVE_FIELD, false)
    if (section.fallback !== preference && isFallback(preference)) {
      void host.set(ROSE_PINE_FALLBACK_FIELD, preference)
    }
  }

  /** Whether one runtime preference is a writable concession target. */
  function isFallback(value: string): value is RosePineFallback {
    return (ROSE_PINE_FALLBACKS as readonly string[]).includes(value)
  }

  ctx.on('theme/change', sync)
  // Re-sync from the getter so no event is lost between registration and the
  // subscription above.
  sync(theme.getTheme())
  ctx.effect(
    () => host.subscribe(() => { onScope() }),
    'ui-theme-rose-pine: settings scope adoption',
  )
  onScope()

  ctx.effect(() => ctx.locale.register(SETTINGS_NS, { zh, en }), 'ui-theme-rose-pine: settings row dictionaries')

  const injected = (actions: BoundActions<typeof store>): RosePineRowInjected => {
    bound = actions
    // Seal the init window exactly like the Appearance row does.
    sync(theme.getTheme())
    return {
      selectRosePine: () => { theme.setTheme(ROSE_PINE_THEME_ID) },
    }
  }
  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'appearance-rose-pine',
    order: 11,
    store,
    locale: SETTINGS_NS,
    inject: injected,
  }, RosePineRow))
}
