# @strutvane/design-crisp

## 0.5.3

### Patch Changes

- 093a2fb: Accepts @strutvane/framework 0.8 and lays out the workspace switcher and user menu popups (ui 0.6.1+).
  
  - `strutvane.compat` becomes `^0.5.0 || ^0.6.0 || ^0.7.0 || ^0.8.0`, so the hub catalogue lists Crisp for framework 0.8, the installer can offer it to new 0.8 apps, and `node strut add` / `remove` on framework 0.8 load it instead of stopping with `incompatible_package`.
  - The popover's row rule (`.svc-popover>div`) now applies only to bare `<div>` rows such as the column picker's. It no longer turns the containers ui 0.6.1+ puts under a popover (`workspace-list`, `user-menu-identity`, `user-menu-items`) into one flex row, which laid every workspace side by side in a screen-wide popover and set the user menu's identity beside its items (the fault design-strata#31 fixed in Strata).
  - The workspace switcher and user menu get Crisp rules of their own: both panels size to their content between 16 rem and 24 rem (never wider than the screen less 32 px) instead of taking `.svc-popover`'s viewport width; the workspaces are a vertical list that scrolls under the search box; the user menu is the identity block above a column of items; menu links are quiet rows, not underlined accent links. ui's 44 px rows and keyboard outline stay.

## 0.5.2

### Patch Changes

- bcd2ff8: Accepts @strutvane/framework 0.7: `strutvane.compat` becomes `^0.5.0 || ^0.6.0 || ^0.7.0`, so the framework 0.7 CLI loads the design. The `@strutvane/ui` peer range is unchanged.

## 0.5.1

### Patch Changes

- e3da3f4: Accepts `@strutvane/ui` 0.6 and the 0.6 core train. The `@strutvane/ui` peer range is now `^0.5.0 || ^0.6.0` and `strutvane.compat` is `^0.5.0 || ^0.6.0`, so the design installs next to ui 0.6 and framework 0.6 and the 0.6 CLI loads it. No code change: the 0.5 train keeps working as before.

## 0.5.0

### Minor Changes

- a45d0f8: Works with `@strutvane/ui` 0.5 and `@strutvane/framework` 0.5 (the 0.5 core train).
  
  - The `@strutvane/ui` peer dependency is now `^0.5.0`, and `strutvane.compat` is `^0.5.0`, so the 0.5 CLI accepts the package.
  - Crisp now styles what ui 0.5 adds: the admin pages add-ons register (timeline tables with tabs, filters and a details panel; dashboards with stat, chart and table widgets on a 12-column grid that stacks on phones) and the list of a record's many-to-many links with its "add a link" picker.
  
  **Upgrading:** move `@strutvane/design-crisp`, `@strutvane/ui`, `@strutvane/framework` and `@strutvane/auth` to `^0.5.0` together, then run `npm install`. Design 0.4 with ui 0.5 fails `npm install` (the peer range doesn't match).

## 0.4.0

### Minor Changes

- 690c888: For `@strutvane/ui` 0.4 and `@strutvane/framework` 0.4 (the 0.4 core train).
  
  - The `@strutvane/ui` peer dependency is now `^0.4.0`, and `strutvane.compat` is `^0.4.0`, so the 0.4 CLI accepts the package (it refuses an add-on whose range doesn't accept 0.4).
  - No visual or API changes: Crisp looks and behaves as in 0.3.
  
  **Upgrading:** move `@strutvane/design-crisp`, `@strutvane/ui`, `@strutvane/framework` and `@strutvane/auth` to `^0.4.0` together, then run `npm install`. Design 0.3 with ui 0.4 fails `npm install` (the peer range doesn't match).

## 0.3.0

### Minor Changes

- Works with the 0.3 core train: the peer dependency is now `@strutvane/ui` `^0.3.0` (it was
  `^0.2.0-next.1`, which ui 0.3 does not satisfy, so 0.3 apps could not install Crisp). Built and
  tested against the published `@strutvane/ui` 0.3.0 and `@strutvane/framework` 0.3.0; the catalogue
  `compat` range is `^0.3.0`. Versions are plain 0.x from now on (0.3.0, 0.3.1, ...), no more
  `-next.N` pre-releases. No change to the look or the API.

## 0.2.0-next.1

### Patch Changes

- Requires `@strutvane/ui` `^0.2.0-next.1`, the first ui version on npm (`0.2.0-next.0` was never
  published), and is tested against exactly that version.

## 0.2.0-next.0

### Minor Changes

- Crisp, the default Strutvane admin design, on the `@strutvane/ui` v2 Design contract: light and
  dark tokens with an accent that follows `--brand-hue` (WCAG AA at every hue), Inter Variable and
  Geist Mono, the shell (sidebar, top bar, inset panel, drawer, auth layout, page header), all
  sixteen component skins, Tabler icons with `createCrisp({ icons })` for more, original
  illustrations and the chart palette. Ships `crisp.css` for strict CSPs and `fonts.css`. Passes
  `designConformance()` in full.
