/**
 * Extra theme pack row slot store: a mirror of the theme service snapshot's
 * preference half, shared by every family row. The plugin's apply-world
 * change listener is the only writer; the row components read via
 * props.useStore.
 */
import { defineStore, type EngineStoreHandle } from '@deepseek-ai/dsh-client-runtime/client'

/** Store state mirrored from the theme snapshot. */
export interface ExtraRowState {
  /** Persisted preference (selection state reads this, never the resolved active theme). */
  preference: string
  /** Service revision; -1 until first sync so revision 0 lands as a change. */
  revision: number
}

/** Declared action shape giving the exported factory a stable return type. */
type ExtraRowActions = {
  sync: (draft: ExtraRowState, preference: string, revision: number) => void
}

/**
 * Declares the extra-pack row state and write surface.
 * @returns the store handle.
 */
export function createExtraRowStore(): EngineStoreHandle<ExtraRowState, ExtraRowActions> {
  return defineStore({
    init: (): ExtraRowState => ({ preference: 'system', revision: -1 }),
    actions: {
      sync: (d, preference: string, revision: number) => {
        if (revision <= d.revision) return
        d.preference = preference
        d.revision = revision
      },
    },
  })
}
