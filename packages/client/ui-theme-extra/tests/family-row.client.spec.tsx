// @vitest-environment jsdom
/** Family row behavior: one cube per variant with its own palette swatch,
 * selection follows the persisted preference, clicks drive selectTheme. */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import {
  createSnapshotStore,
  type SessionListState, type WorkspaceListState,
} from '@deepseek-ai/dsh-client-runtime/client'
import { bindSnapshotSelector } from '@deepseek-ai/dsh-client-test-runtime'
import { createFamilyRow, type FamilyRowComponentProps } from '../src/client/FamilyRow.tsx'
import { FAMILIES } from '../src/client/tokens/index.ts'
import { createExtraRowStore } from '../src/client/settings-store.ts'
import { en } from '../src/client/locales.ts'

afterEach(cleanup)

const catppuccin = FAMILIES.find(family => family.key === 'catppuccin')!
const CatppuccinRow = createFamilyRow(catppuccin)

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
  const store = createExtraRowStore().create()
  store.actions.sync(preference, 0)
  const selectTheme = vi.fn()
  const props: FamilyRowComponentProps = {
    useSessions: emptySessions(),
    useWorkspaces: emptyWorkspaces(),
    useStore: bindSnapshotSelector(store),
    actions: store.actions,
    t: (key: string) => (en as Record<string, string>)[key] ?? key,
    selectTheme,
  }
  render(<CatppuccinRow {...props} />)
  return { store, selectTheme }
}

describe('FamilyRow (Catppuccin)', () => {
  it('renders the family title and one cube per flavor', () => {
    mount()
    expect(screen.getByText('Catppuccin')).toBeDefined()
    for (const flavor of ['Latte', 'Frappé', 'Macchiato', 'Mocha']) {
      const cube = screen.getByRole('button', { name: flavor })
      expect(cube.getAttribute('aria-pressed')).toBe('false')
      // The swatch is decoration: hidden from the accessibility tree.
      expect(cube.querySelector('span[aria-hidden="true"]')).not.toBeNull()
    }
  })

  it('marks exactly the backing flavor pressed', () => {
    mount('catppuccin-macchiato')
    expect(screen.getByRole('button', { name: 'Macchiato' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: 'Mocha' }).getAttribute('aria-pressed')).toBe('false')
  })

  it('routes clicks through the injected face with the variant id', () => {
    const { selectTheme } = mount()
    fireEvent.click(screen.getByRole('button', { name: 'Mocha' }))
    expect(selectTheme).toHaveBeenCalledWith('catppuccin-mocha')
  })

  it('follows later preference revisions through the shared store', () => {
    const { store } = mount('dark')
    expect(screen.getByRole('button', { name: 'Latte' }).getAttribute('aria-pressed')).toBe('false')
    act(() => { store.actions.sync('catppuccin-latte', 1) })
    expect(screen.getByRole('button', { name: 'Latte' }).getAttribute('aria-pressed')).toBe('true')
    // Stale revisions never move the mirror backwards.
    act(() => { store.actions.sync('system', 1) })
    expect(screen.getByRole('button', { name: 'Latte' }).getAttribute('aria-pressed')).toBe('true')
  })
})
