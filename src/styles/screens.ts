/**
 * Crisp's CSS for the parts `@strutvane/ui` 0.5 added: add-on admin screens (RFC-0016: the
 * `table-timeline` and `widget-grid` screen types, their values and charts) and a record's
 * many-to-many links (RFC-0011: the linked list and the "add a link" picker).
 *
 * Same language as the rest of Crisp: quiet bordered panels on `--sv-surface`, muted small meta
 * text, tabular numbers, the accent only for the current tab. Nothing here may widen the page, so
 * every column has `min-width: 0` and no width goes above a 375 px phone outside `min()`.
 *
 * Narrow screens: a widget's span arrives as an inline `grid-column: span N` (the contract's
 * geometry). Below 48rem the grid becomes one flex column, where that inline value has no effect,
 * so no `!important` is needed to stack the widgets.
 *
 * @module
 */
import { R } from './base.ts'

/** Styling for admin screens, widgets, charts and many-to-many links. */
export const SCREENS_CSS: string = `
${R} [data-sv-part="screen"],${R} [data-sv-part="screen-body"]{display:grid;gap:12px;min-width:0}
${R} [data-sv-part="screen-description"],${R} [data-sv-part="screen-refresh"],${R} [data-sv-part="screen-status"],${R} [data-sv-part="screen-period"],${R} [data-sv-part="screen-capped"]{font-size:var(--sv-font-size-sm);color:var(--sv-fg-muted)}
${R} [data-sv-part="screen-status"]:empty{display:none}
${R} [data-sv-part="screen-tabs"] ul{display:flex;flex-wrap:wrap;gap:4px;margin:0;padding:0;list-style:none;border-bottom:1px solid var(--sv-border)}
${R} [data-sv-part="screen-tab"]{display:inline-flex;align-items:center;min-height:32px;margin-bottom:-1px;padding:0 10px;border-bottom:2px solid transparent;color:var(--sv-fg-muted);font-size:var(--sv-font-size-sm);font-weight:500;text-decoration:none}
${R} [data-sv-part="screen-tab"]:hover{color:var(--sv-fg)}
${R} [data-sv-part="screen-tab"][aria-current="page"]{color:var(--sv-fg);border-bottom-color:var(--sv-accent)}
${R} [data-sv-part="screen-filters"]{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px 12px;padding:8px;border:1px dashed var(--sv-border);border-radius:var(--sv-radius-lg)}
${R} [data-sv-part="screen-filters"]>*{min-width:0}
${R} [data-sv-part="screen-filters"] .svc-control{width:auto;max-width:14rem}
${R} [data-sv-part="screen-layout"]{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start;min-width:0}
${R} [data-sv-part="screen-layout"]:has([data-sv-part="screen-detail"]){grid-template-columns:minmax(0,3fr) minmax(0,2fr)}
${R} [data-sv-part="screen-detail"]{display:grid;gap:12px;min-width:0;padding:16px;background:var(--sv-surface);border:1px solid var(--sv-border);border-radius:var(--sv-radius-lg);overflow-wrap:anywhere}
${R} [data-sv-part="screen-fields"]{display:grid;gap:8px;margin:0}
${R} [data-sv-part="screen-field"]{display:grid;gap:2px;min-width:0}
${R} [data-sv-part="screen-fields"] dt{font-size:var(--sv-font-size-sm);color:var(--sv-fg-muted)}
${R} [data-sv-part="screen-fields"] dd{margin:0;overflow-wrap:anywhere}
${R} [data-sv-part="screen-links"] ul{display:flex;flex-wrap:wrap;gap:8px 12px;margin:0;padding:0;list-style:none}
${R} [data-sv-part="screen-link"]{font-size:var(--sv-font-size-sm)}
${R} [data-sv-part="screen-mono"],${R} [data-sv-part="screen-time"]{font-family:var(--sv-font-mono);font-size:var(--sv-font-size-sm);font-variant-numeric:tabular-nums;letter-spacing:-0.01em}
${R} [data-sv-part="screen-value-empty"]{color:var(--sv-fg-muted)}
${R} [data-sv-part="screen-code"]{display:grid;gap:4px;justify-items:start;min-width:0}
${R} [data-sv-part="screen-code"] pre{width:100%;margin:0;padding:8px 12px;font-family:var(--sv-font-mono);font-size:var(--sv-font-size-sm);white-space:pre-wrap;overflow-wrap:anywhere;background:var(--sv-surface-subtle);border:1px solid var(--sv-border);border-radius:var(--sv-radius-md)}
${R} [data-sv-part="screen-json"] summary{cursor:pointer}
${R} [data-sv-part="screen-json-list"]{margin:0;padding:0 0 0 12px;list-style:none;font-family:var(--sv-font-mono);font-size:var(--sv-font-size-sm);border-left:1px solid var(--sv-border)}
${R} [data-sv-part="screen-json-key"]{color:var(--sv-fg-muted)}
${R} [data-sv-part="screen-more"]{justify-self:center}
${R} [data-sv-part="widget-grid"]{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px}
${R} [data-sv-part="widget"]{min-width:0}
${R} [data-sv-part="widget-description"],${R} [data-sv-part="widget-period"],${R} [data-sv-part="widget-change"],${R} [data-sv-part="widget-empty"],${R} [data-sv-part="widget-more"]{font-size:var(--sv-font-size-sm);color:var(--sv-fg-muted)}
${R} [data-sv-part="widget-stat"]{display:grid;gap:2px}
${R} [data-sv-part="widget-value"]{font-size:1.5rem;line-height:1.25;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-0.02em}
${R} [data-sv-part="chart"]{margin:0;min-width:0}
${R} [data-sv-part="chart-svg"]{display:block;width:100%;height:8rem}
${R} [data-sv-part="links"]{display:grid;gap:8px;margin-top:12px;min-width:0}
${R} [data-sv-part="links-note"],${R} [data-sv-part="links-count"],${R} [data-sv-part="links-empty"]{font-size:var(--sv-font-size-sm);color:var(--sv-fg-muted)}
${R} [data-sv-part="links-list"]{display:grid;margin:0;padding:0;list-style:none;background:var(--sv-surface);border:1px solid var(--sv-border);border-radius:var(--sv-radius-lg)}
${R} [data-sv-part="link"]{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;min-height:var(--sv-row-height);padding:4px 12px;border-bottom:1px solid var(--sv-border);overflow-wrap:anywhere}
${R} [data-sv-part="link"]:last-child{border-bottom:0}
${R} [data-sv-part="link-hidden"]{color:var(--sv-fg-muted);font-style:italic}
${R} [data-sv-part="link-picker"]{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
${R} [data-sv-part="link-picker"]>*{min-width:0}
${R} [data-sv-part="link-picker"] .svc-control{width:auto;flex:1 1 12rem;max-width:20rem}
@media (max-width:48rem){
${R} [data-sv-part="screen-layout"]:has([data-sv-part="screen-detail"]){grid-template-columns:minmax(0,1fr)}
${R} [data-sv-part="widget-grid"]{display:flex;flex-direction:column}
}
`
