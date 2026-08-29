/**
 * The Rosé Pine Moon palette projected onto `--dsw-*` alias-token overrides.
 * Every value is one of the palette colors or a translucent tint of one; the
 * theme builds on the dark base palette (`colorScheme: 'dark'`), so tokens
 * this map omits keep their legible dark defaults.
 */
import type { ThemeDefinition } from '@deepseek-ai/dsh-client-ui-theme/client'

/** Registry id of the Rosé Pine theme (the setTheme argument). */
export const ROSE_PINE_THEME_ID = 'rose-pine'

/*
 * Rosé Pine Moon palette (https://rosepinetheme.com/ — Moon variant):
 * base #232136, surface #2a273f, overlay #393552, muted #6e6a86,
 * subtle #908caa, text #e0def4, love #eb6f92, gold #f6c177, rose #ea9a97,
 * pine #3e8fb0, foam #9ccfd8, iris #c4a7e7, highlight-low #2a283e,
 * highlight-med #44415a, highlight-high #56526e.
 */

/** Rosé Pine theme definition: the alias-layer override set ctx.theme applies while active. */
export const ROSE_PINE_THEME: ThemeDefinition = Object.freeze({
  id: ROSE_PINE_THEME_ID,
  colorScheme: 'dark' as const,
  tokens: Object.freeze({
    // Surfaces: base → surface → overlay, with the highlight steps as the
    // raised platform tones between them.
    '--dsw-alias-bg-base': '#232136',
    '--dsw-alias-bg-layer-1': '#2a273f',
    '--dsw-alias-bg-layer-2': '#2a273f',
    '--dsw-alias-bg-layer-3': '#393552',
    '--dsw-alias-bg-overlay': '#393552',
    '--dsw-alias-bg-module-platform': '#2a283e',
    '--dsw-alias-bg-multi-select': '#2a283e',
    // Borders climb the three highlight steps.
    '--dsw-alias-border-l1': '#2a283e',
    '--dsw-alias-border-l2-darkmode-thin': '#2a283e',
    '--dsw-alias-border-l2': '#44415a',
    '--dsw-alias-border-l3': '#44415a',
    '--dsw-alias-border-l4': '#56526e',
    // Text ladder: text → subtle → muted.
    '--dsw-alias-label-primary': '#e0def4',
    '--dsw-alias-label-secondary': '#908caa',
    '--dsw-alias-label-tertiary': '#6e6a86',
    '--dsw-alias-label-caption': '#6e6a86',
    '--dsw-alias-label-dimmed': '#6e6a86',
    '--dsw-alias-label-primary-dimmed': '#908caa',
    '--dsw-alias-label-primary-bluish': '#9ccfd8',
    // Ink on brand/inverted fills: the base color doubles as the dark ink.
    '--dsw-alias-label-primary-inverted': '#232136',
    '--dsw-alias-label-primary-foreground': '#232136',
    // Brand accent: iris; pine carries the business/info blue role.
    '--dsw-alias-brand-primary': '#c4a7e7',
    '--dsw-alias-brand-primary-new-colorprimary-new-color': '#c4a7e7',
    '--dsw-alias-brand-text': '#e0def4',
    '--dsw-alias-brand-primary-invert': '#232136',
    '--dsw-alias-button-primary-fill': '#c4a7e7',
    '--dsw-alias-button-primary-hover': 'rgba(196, 167, 231, 0.82)',
    '--dsw-alias-button-info-fill': '#3e8fb0',
    '--dsw-alias-button-info-hover': '#9ccfd8',
    // State colors: love/gold/foam, with rose as the softer error step.
    '--dsw-alias-state-error-primary': '#eb6f92',
    '--dsw-alias-state-error-secondary': '#ea9a97',
    '--dsw-alias-state-warn-primary': '#f6c177',
    '--dsw-alias-state-warn-secondary': '#f6c177',
    '--dsw-alias-state-warn-label': '#f6c177',
    '--dsw-alias-state-success-primary': '#9ccfd8',
    '--dsw-alias-state-success-secondary': '#9ccfd8',
    '--dsw-alias-state-business-primary': '#3e8fb0',
    '--dsw-alias-state-business-tertiary': '#393552',
    '--dsw-alias-state-success-tertiary': '#393552',
    '--dsw-alias-state-warn-tertiary': '#393552',
    // Interactive tints: translucent text/highlight washes over the surfaces.
    '--dsw-alias-interactive-bg-hover': 'rgba(224, 222, 244, 0.08)',
    '--dsw-alias-interactive-bg-active': 'rgba(224, 222, 244, 0.14)',
    '--dsw-alias-interactive-bg-hover-accent': 'rgba(224, 222, 244, 0.24)',
    '--dsw-alias-interactive-bg-hover-danger': 'rgba(235, 111, 146, 0.16)',
    '--dsw-alias-interactive-bg-hover-solid': '#393552',
    '--dsw-alias-button-ghost-active-border': '#56526e',
    '--dsw-alias-button-ghost-active-fill': '#44415a',
    '--dsw-alias-button-ghost-active-hover': '#56526e',
    // Markdown surfaces and chips.
    '--dsw-alias-markdown-code-block-banner': '#393552',
    '--dsw-alias-markdown-code-block': '#2a273f',
    '--dsw-alias-markdown-code-segment-selected': '#393552',
    '--dsw-alias-markdown-code-segment-unselected': '#2a273f',
    '--dsw-alias-markdown-inline-code': '#393552',
    '--dsw-alias-markdown-placeholder': '#393552',
    '--dsw-alias-markdown-tag': '#393552',
    '--dsw-alias-markdown-citation': '#2a283e',
    // Chrome: sidebar column, inputs, bubbles, menus, toasts, scrollbars.
    '--dsw-specific-sidebar-fill': '#2a273f',
    '--dsw-specific-sidebar-nav-item-active-accent': '#44415a',
    '--dsw-specific-sidebar-nav-item-active': '#393552',
    '--dsw-specific-sidebar-nav-item-hover': '#2a283e',
    '--dsw-specific-input-major': '#2a273f',
    '--dsw-specific-bubble': '#2a273f',
    '--dsw-specific-bubble-highlight': '#44415a',
    '--dsw-specific-selector': '#393552',
    '--dsw-specific-tip': '#393552',
    '--dsw-alias-toast-bg': '#393552',
    '--dsw-alias-tooltip-bg': '#393552',
    '--dsw-alias-scrollbar-bg-l1': '#44415a',
    '--dsw-alias-scrollbar-bg-l2': '#56526e',
    '--dsw-alias-scrollbar-hover-l1': '#56526e',
    '--dsw-alias-scrollbar-hover-l2': '#56526e',
  }),
})
