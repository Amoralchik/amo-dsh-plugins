// @vitest-environment jsdom
/** Rosé Pine row behavior: swatch cube, selection follows the persisted
 * preference, clicks drive selectRosePine. */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import {
  createSnapshotStore,
  type SessionListState, type WorkspaceListState,
} from '@deepseek-ai/dsh-client-runtime/client'
import { bindSnapshotSelector } from '@deepseek-ai/dsh-client-test-runtime'
import { RosePineRow } from '../src/client/RosePineRow.tsx'
import type { RosePineRowComponentProps } from '../src/client/RosePineRow.tsx'
import { createRosePineRowStore } from '../src/client/settings-store.ts'

afterEach(cleanup)

const COPY: Record<string, string> = {
  'rosePine.title': 'Rosé Pine theme',
  'rosePine.cube': 'Rosé Pine',
}

/** Empty global standard-kit hooks (the row reads neither). */
function emptySessions() {
  const store = createSnapshotStore<SessionListState>(
    { ids: [], byId: {}, current: undefined, phase: 'ready', subagentsByParent: {}, jobsBySession: {}, currentAddress: undefined })
  return bindSnapshotSelector(store)
}
function emptyWorkspaces() {
  const store = createSnapshotStore<WorkspaceListState>({
    items: [], archivedSessionIds: [], state: 'idle', phase: 'ready', error: null,
    baselinesReady: true, recentWorkspaceId: undefined,
  })
  return bindSnapshotSelector(store)
}

function mount(preference: string = 'system') {
  // Real store instance — the sanctioned zero-machinery path for tests.
  const store = createRosePineRowStore().create()
  store.actions.sync(preference, 0)
  const selectRosePine = vi.fn()
  const props: RosePineRowComponentProps = {
    useSessions: emptySessions(),
    useWorkspaces: emptyWorkspaces(),
    useStore: bindSnapshotSelector(store),
    actions: store.actions,
    t: (key: string) => COPY[key] ?? key,
    selectRosePine,
  }
  render(<RosePineRow {...props} />)
  return { store, selectRosePine }
}

describe('RosePineRow', () => {
  it('renders the title and one cube with a palette swatch', () => {
    mount()
    expect(screen.getByText('Rosé Pine theme')).toBeDefined()
    const cube = screen.getByRole('button', { name: 'Rosé Pine' })
    expect(cube.getAttribute('aria-pressed')).toBe('false')
    // The swatch is decoration: hidden from the accessibility tree.
    expect(cube.querySelector('span[aria-hidden="true"]')).not.toBeNull()
  })

  it('marks the cube pressed while rose-pine backs the preference', () => {
    mount('rose-pine')
    expect(screen.getByRole('button', { name: 'Rosé Pine' }).getAttribute('aria-pressed')).toBe('true')
  })

  it('routes clicks through the injected face', () => {
    const { selectRosePine } = mount()
    fireEvent.click(screen.getByRole('button', { name: 'Rosé Pine' }))
    expect(selectRosePine).toHaveBeenCalledTimes(1)
  })

  it('follows later preference revisions through the shared store', () => {
    const { store } = mount('dark')
    expect(screen.getByRole('button', { name: 'Rosé Pine' }).getAttribute('aria-pressed')).toBe('false')
    act(() => { store.actions.sync('rose-pine', 1) })
    expect(screen.getByRole('button', { name: 'Rosé Pine' }).getAttribute('aria-pressed')).toBe('true')
    // Stale revisions never move the mirror backwards.
    act(() => { store.actions.sync('system', 1) })
    expect(screen.getByRole('button', { name: 'Rosé Pine' }).getAttribute('aria-pressed')).toBe('true')
  })
})
