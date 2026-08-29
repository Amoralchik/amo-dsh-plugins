/**
 * Rosé Pine row slot store: a mirror of the theme service snapshot's
 * preference half. The plugin's apply-world change listener is the only
 * writer; the row component reads via props.useStore.
 */
import { defineStore, type EngineStoreHandle } from '@deepseek-ai/dsh-client-runtime/client'

/** Store state mirrored from the theme snapshot. */
export interface RosePineRowState {
  /** Persisted preference (selection state reads this, never the resolved active theme). */
  preference: string
  /** Service revision; -1 until first sync so revision 0 lands as a change. */
  revision: number
}

/** Declared action shape giving the exported factory a stable return type. */
type RosePineRowActions = {
  sync: (draft: RosePineRowState, preference: string, revision: number) => void
}

/**
 * Declares the Rosé Pine row state and write surface.
 * @returns the store handle.
 */
export function createRosePineRowStore(): EngineStoreHandle<RosePineRowState, RosePineRowActions> {
  return defineStore({
    init: (): RosePineRowState => ({ preference: 'system', revision: -1 }),
    actions: {
      sync: (d, preference: string, revision: number) => {
        if (revision <= d.revision) return
        d.preference = preference
        d.revision = revision
      },
    },
  })
}
