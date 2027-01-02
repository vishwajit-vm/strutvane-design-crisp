/**
 * Crisp's CSS for the two account popups `@strutvane/ui` 0.6.1 added to the top bar: the
 * workspace switcher (`workspace-switcher`: a search box, a listbox of workspaces and a count) and
 * the user menu (`user-menu`: an identity block above a menu of items). Both open in Crisp's
 * `Popover` skin, so `.svc-popover` frames them.
 *
 * Why Crisp needs rules of its own here: ui sizes and lays out these parts with zero-specificity
 * `:where()` defaults, and Crisp's class-level rules beat every one of them (the same fault as
 * design-strata#31).
 *
 * - **Layout.** `.svc-popover>div` (a flex row meant for the column picker's checkbox rows) also
 *   hit the containers ui puts straight under the popover (`workspace-list`,
 *   `user-menu-identity`, `user-menu-items`): 50 workspaces in one row, the identity beside the
 *   items. surfaces.ts now skips part-named children, and the containers get their own layout
 *   here, so no generic popover rule can turn them into a row again.
 * - **Width.** `.svc-popover`'s `max-width:calc(100vw - 32px)` replaced ui's
 *   `max-inline-size:min(24rem,…)`, so wide content grew the panel to the whole screen. Both
 *   popups size to their content between 16 rem and 24 rem, and never wider than the screen less
 *   its margins. ui keeps placing them (under the button, end edges aligned): no inset here.
 * - **Items** are quiet rows with the hover of Crisp's other popover rows. A menu link is a row,
 *   not an underlined accent link (`${R} a` would otherwise win). ui's own 44 px row height and
 *   its outline on the keyboard's active workspace stay, the outline also under forced colours.
 *
 * @module
 */
import { R } from './base.ts'

/** The popups' two panels: a content-sized width between 16 rem and 24 rem, inside the screen. */
const PANELS = `${R} [data-sv-part="user-menu"] .svc-popover,${R} [data-sv-part="workspace-switcher"] .svc-popover`

/** The workspace switcher and user menu (ui 0.6.1+). */
export const ACCOUNT_MENUS_CSS: string = `
${PANELS}{min-width:min(16rem,calc(100vw - 32px));max-width:min(24rem,calc(100vw - 32px));margin-top:4px}
${R} [data-sv-part="workspace-switcher"] .svc-popover{display:flex;flex-direction:column;gap:4px}
${R} [data-sv-part="workspace-search"]{flex:none}
${R} [data-sv-part="workspace-list"]{display:flex;flex-direction:column;gap:2px;min-height:0;max-height:min(60vh,24rem);overflow-y:auto;overscroll-behavior:contain}
${R} [data-sv-part="workspace-option"]{display:block;flex:none;padding:8px;border-radius:var(--sv-radius-md);overflow-wrap:anywhere;cursor:pointer}
${R} [data-sv-part="workspace-option"]:hover,${R} [data-sv-part="workspace-option"][data-sv-active="true"]{background:var(--sv-surface-subtle)}
${R} [data-sv-part="workspace-option"][aria-selected="true"]{font-weight:600}
${R} [data-sv-part="workspace-count"]{flex:none;margin:0;padding:0 8px;font-size:var(--sv-font-size-sm);color:var(--sv-fg-muted)}
${R} [data-sv-part="user-menu-identity"]{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 8px;align-items:start;margin-bottom:4px;padding:8px;border-bottom:1px solid var(--sv-border)}
${R} [data-sv-part="user-menu-identity"]>p{grid-column:2;min-width:0;margin:0;overflow-wrap:anywhere}
${R} [data-sv-part="user-menu-email"],${R} [data-sv-part="user-menu-roles"],${R} [data-sv-part="user-menu-workspace"],${R} [data-sv-part="user-menu-impersonation"]{font-size:var(--sv-font-size-sm);color:var(--sv-fg-muted)}
${R} [data-sv-part="user-menu-items"],${R} [data-sv-part="user-menu-group"],${R} [data-sv-part="user-menu-theme"]{display:flex;flex-direction:column;gap:2px}
${R} [data-sv-part="user-menu-group-label"]{padding:4px 8px;font-size:var(--sv-font-size-sm);color:var(--sv-fg-muted)}
${R} [data-sv-part="user-menu-item"]{display:flex;align-items:center;width:100%;padding:0 8px;border:0;border-radius:var(--sv-radius-md);background:none;color:inherit;font:inherit;text-align:start;text-decoration:none;overflow-wrap:anywhere;cursor:pointer}
${R} [data-sv-part="user-menu-item"]:hover,${R} [data-sv-part="user-menu-item"]:focus-visible{background:var(--sv-surface-subtle)}
`
