/**
 * Family selection row registered into the General section item slot: family
 * title plus one selector cube per variant (the same selector-cube geometry
 * as the Appearance row). Selection follows the persisted preference, never
 * the resolved active theme. Cube swatches carry the variant's own literal
 * error/warn/success steps, so each cube previews its own palette even while
 * another theme is active.
 */
import clsx from 'clsx'
import type { ReactElement } from 'react'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type { FamilySpec } from './tokens/index.ts'
import type { createExtraRowStore } from './settings-store.ts'
import css from './FamilyRow.module.css'

/** Injected business face: the theme activation write. */
export interface FamilyRowInjected {
  /** Activate one of the pack's themes by registry id. */
  selectTheme: (id: string) => void
}

/** Full component props: runtime share + store share + locale seat + injected face. */
export type FamilyRowComponentProps =
  PropsRuntime<'settings.general.item'> & PropsStore<ReturnType<typeof createExtraRowStore>>
  & PropsLocale<'settings.theme-extra'> & FamilyRowInjected

/** A component created by {@link createFamilyRow}. */
export type FamilyRowComponent = (props: FamilyRowComponentProps) => ReactElement

/**
 * Build the row component for one family.
 * @param family - the family's title locale key and variant cubes.
 * @returns the row component closing over the family spec.
 */
export function createFamilyRow(family: FamilySpec): FamilyRowComponent {
  function FamilyRow({ t, selectTheme, useStore }: FamilyRowComponentProps) {
    const preference = useStore(s => s.preference)
    return (
      <div className={css.group}>
        <div className={css.title}>{t(family.titleKey)}</div>
        <div className={css.cubeRow}>
          {family.variants.map((variant) => {
            const selected = preference === variant.id
            return (
              <button
                key={variant.id}
                type="button"
                className={clsx(css.themeCube, selected && css.selected)}
                aria-pressed={selected}
                onClick={() => { selectTheme(variant.id) }}
              >
                <span className={css.swatch} aria-hidden="true">
                  {variant.swatch.map(color => (
                    <span key={color} className={css.dot} style={{ background: color }} />
                  ))}
                </span>
                {t(variant.labelKey)}
              </button>
            )
          })}
        </div>
      </div>
    )
  }
  return FamilyRow
}
