/**
 * Rosé Pine selection row registered into the General section item slot:
 * title + one palette-swatch cube (the same selector-cube geometry as the
 * Appearance row). Selection follows the persisted preference, never the
 * resolved active theme.
 */
import clsx from 'clsx'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import { ROSE_PINE_THEME_ID } from './tokens.ts'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type { createRosePineRowStore } from './settings-store.ts'
import css from './RosePineRow.module.css'

/** Injected business face: the theme activation write. */
export interface RosePineRowInjected {
  /** Activate the Rosé Pine theme. */
  selectRosePine: () => void
}

/** Full component props: runtime share + store share + locale seat + injected face. */
export type RosePineRowComponentProps =
  PropsRuntime<'settings.general.item'> & PropsStore<ReturnType<typeof createRosePineRowStore>>
  & PropsLocale<'settings.theme-rose-pine'> & RosePineRowInjected

/**
 * Render the Rosé Pine row.
 * @param props - composed slot props.
 * @returns the row element tree.
 */
export function RosePineRow({ t, selectRosePine, useStore }: RosePineRowComponentProps) {
  const selected = useStore(s => s.preference === ROSE_PINE_THEME_ID)
  return (
    <div className={css.group}>
      <div className={css.title}>{t('rosePine.title')}</div>
      <div className={css.cubeRow}>
        <button
          type="button"
          className={clsx(css.themeCube, selected && css.selected)}
          aria-pressed={selected}
          onClick={() => { selectRosePine() }}
        >
          <span className={css.swatch} aria-hidden="true">
            <span className={`${css.dot} ${css.dotLove}`} />
            <span className={`${css.dot} ${css.dotGold}`} />
            <span className={`${css.dot} ${css.dotFoam}`} />
          </span>
          {t('rosePine.cube')}
        </button>
      </div>
    </div>
  )
}
