/**
 * Shared palette → alias-token projection for the extra theme pack. Every
 * family declares one {@link Palette} per variant (the upstream palette's own
 * hex steps); {@link defineTheme} projects it onto the same `--dsw-*`
 * alias-token map shape ui-theme-rose-pine established, so every variant
 * covers the identical token surface. Values are palette hexes verbatim or
 * rgba tints of one palette color — nothing off-palette.
 */
import type { ThemeDefinition } from '@deepseek-ai/dsh-client-ui-theme/client'

/**
 * One theme variant's semantic palette. Field names describe the ROLE the
 * color plays in the projection, not the upstream name (the declaring file
 * documents which upstream step fills each role).
 */
export interface Palette {
  /** Base color scheme the theme builds on; omitted tokens keep that base's legible defaults. */
  readonly colorScheme: 'light' | 'dark'
  /** Application base background. */
  readonly base: string
  /** Primary raised surface background. */
  readonly surface: string
  /** Overlay/popover background; also the strongest nested surface. */
  readonly overlay: string
  /** Highlight step between base and surface (platform tones, subtle borders). */
  readonly hlLow: string
  /** Middle highlight step (stronger borders, hover fills). */
  readonly hlMed: string
  /** Strongest highlight step (outermost borders, scrollbar hover). */
  readonly hlHigh: string
  /** Primary text. */
  readonly text: string
  /** Secondary text. */
  readonly subtle: string
  /** Tertiary/caption/dimmed text. */
  readonly muted: string
  /** Brand accent (primary fills, brand primary). */
  readonly accent: string
  /** Ink drawn on accent/inverted fills (usually the base color). */
  readonly ink: string
  /** Bluish label accent (info-adjacent text tint). */
  readonly bluish: string
  /** Info/business fill accent. */
  readonly info: string
  /** Hover step over the info fill. */
  readonly infoHover: string
  /** Primary error state. */
  readonly error: string
  /** Softer error step. */
  readonly errorSoft: string
  /** Warning state. */
  readonly warn: string
  /** Success state. */
  readonly success: string
  /** Business-primary accent (info-role blue). */
  readonly business: string
}

/** Every hex a palette declares (palette-purity tests enumerate this). */
export function paletteColors(palette: Palette): readonly string[] {
  return Object.values(palette).filter((value): value is string => typeof value === 'string')
}

/** Render a translucent tint of one palette color: `rgba(r, g, b, a)`. */
export function alpha(hex: string, a: number): string {
  const channels = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/iu.exec(hex)
  if (channels === null) throw new Error(`alpha: ${hex} is not a #rrggbb palette color`)
  const [r, g, b] = channels.slice(1).map(part => parseInt(part, 16))
  return `rgba(${r}, ${g}, ${b}, ${a})`
}

/**
 * Project one palette onto the full alias-token override map.
 * @param id - registry theme id (the setTheme argument).
 * @param palette - the variant's semantic palette.
 * @returns the frozen theme definition.
 */
export function defineTheme(id: string, palette: Palette): ThemeDefinition {
  const p = palette
  return Object.freeze({
    id,
    colorScheme: p.colorScheme,
    tokens: Object.freeze({
      // Surfaces: base → surface → overlay, with the highlight steps as the
      // raised platform tones between them.
      '--dsw-alias-bg-base': p.base,
      '--dsw-alias-bg-layer-1': p.surface,
      '--dsw-alias-bg-layer-2': p.surface,
      '--dsw-alias-bg-layer-3': p.overlay,
      '--dsw-alias-bg-overlay': p.overlay,
      '--dsw-alias-bg-module-platform': p.hlLow,
      '--dsw-alias-bg-multi-select': p.hlLow,
      // Borders climb the three highlight steps.
      '--dsw-alias-border-l1': p.hlLow,
      '--dsw-alias-border-l2-darkmode-thin': p.hlLow,
      '--dsw-alias-border-l2': p.hlMed,
      '--dsw-alias-border-l3': p.hlMed,
      '--dsw-alias-border-l4': p.hlHigh,
      // Text ladder: text → subtle → muted.
      '--dsw-alias-label-primary': p.text,
      '--dsw-alias-label-secondary': p.subtle,
      '--dsw-alias-label-tertiary': p.muted,
      '--dsw-alias-label-caption': p.muted,
      '--dsw-alias-label-dimmed': p.muted,
      '--dsw-alias-label-primary-dimmed': p.subtle,
      '--dsw-alias-label-primary-bluish': p.bluish,
      // Ink on brand/inverted fills.
      '--dsw-alias-label-primary-inverted': p.ink,
      '--dsw-alias-label-primary-foreground': p.ink,
      // Brand accent, with the info accent carrying the info fill role.
      '--dsw-alias-brand-primary': p.accent,
      '--dsw-alias-brand-primary-new-colorprimary-new-color': p.accent,
      '--dsw-alias-brand-text': p.text,
      '--dsw-alias-brand-primary-invert': p.ink,
      '--dsw-alias-button-primary-fill': p.accent,
      '--dsw-alias-button-primary-hover': alpha(p.accent, 0.82),
      '--dsw-alias-button-info-fill': p.info,
      '--dsw-alias-button-info-hover': p.infoHover,
      // State colors with the softer error step.
      '--dsw-alias-state-error-primary': p.error,
      '--dsw-alias-state-error-secondary': p.errorSoft,
      '--dsw-alias-state-warn-primary': p.warn,
      '--dsw-alias-state-warn-secondary': p.warn,
      '--dsw-alias-state-warn-label': p.warn,
      '--dsw-alias-state-success-primary': p.success,
      '--dsw-alias-state-success-secondary': p.success,
      '--dsw-alias-state-business-primary': p.business,
      '--dsw-alias-state-business-tertiary': p.overlay,
      '--dsw-alias-state-success-tertiary': p.overlay,
      '--dsw-alias-state-warn-tertiary': p.overlay,
      // Interactive tints: translucent text/highlight washes over the surfaces.
      '--dsw-alias-interactive-bg-hover': alpha(p.text, 0.08),
      '--dsw-alias-interactive-bg-active': alpha(p.text, 0.14),
      '--dsw-alias-interactive-bg-hover-accent': alpha(p.text, 0.24),
      '--dsw-alias-interactive-bg-hover-danger': alpha(p.error, 0.16),
      '--dsw-alias-interactive-bg-hover-solid': p.overlay,
      '--dsw-alias-button-ghost-active-border': p.hlHigh,
      '--dsw-alias-button-ghost-active-fill': p.hlMed,
      '--dsw-alias-button-ghost-active-hover': p.hlHigh,
      // Markdown surfaces and chips.
      '--dsw-alias-markdown-code-block-banner': p.overlay,
      '--dsw-alias-markdown-code-block': p.surface,
      '--dsw-alias-markdown-code-segment-selected': p.overlay,
      '--dsw-alias-markdown-code-segment-unselected': p.surface,
      '--dsw-alias-markdown-inline-code': p.overlay,
      '--dsw-alias-markdown-placeholder': p.overlay,
      '--dsw-alias-markdown-tag': p.overlay,
      '--dsw-alias-markdown-citation': p.hlLow,
      // Chrome: sidebar column, inputs, bubbles, menus, toasts, scrollbars.
      '--dsw-specific-sidebar-fill': p.surface,
      '--dsw-specific-sidebar-nav-item-active-accent': p.hlMed,
      '--dsw-specific-sidebar-nav-item-active': p.overlay,
      '--dsw-specific-sidebar-nav-item-hover': p.hlLow,
      '--dsw-specific-input-major': p.surface,
      '--dsw-specific-bubble': p.surface,
      '--dsw-specific-bubble-highlight': p.hlMed,
      '--dsw-specific-selector': p.overlay,
      '--dsw-specific-tip': p.overlay,
      '--dsw-alias-toast-bg': p.overlay,
      '--dsw-alias-tooltip-bg': p.overlay,
      '--dsw-alias-scrollbar-bg-l1': p.hlMed,
      '--dsw-alias-scrollbar-bg-l2': p.hlHigh,
      '--dsw-alias-scrollbar-hover-l1': p.hlHigh,
      '--dsw-alias-scrollbar-hover-l2': p.hlHigh,
    }),
  })
}
