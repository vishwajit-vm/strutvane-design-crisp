---
"@strutvane/design-crisp": patch
---

Accepts @strutvane/framework 0.8 and lays out the workspace switcher and user menu popups (ui 0.6.1+).

- `strutvane.compat` becomes `^0.5.0 || ^0.6.0 || ^0.7.0 || ^0.8.0`, so the hub catalogue lists Crisp for framework 0.8, the installer can offer it to new 0.8 apps, and `node strut add` / `remove` on framework 0.8 load it instead of stopping with `incompatible_package`.
- The popover's row rule (`.svc-popover>div`) now applies only to bare `<div>` rows such as the column picker's. It no longer turns the containers ui 0.6.1+ puts under a popover (`workspace-list`, `user-menu-identity`, `user-menu-items`) into one flex row, which laid every workspace side by side in a screen-wide popover and set the user menu's identity beside its items (the fault design-strata#31 fixed in Strata).
- The workspace switcher and user menu get Crisp rules of their own: both panels size to their content between 16 rem and 24 rem (never wider than the screen less 32 px) instead of taking `.svc-popover`'s viewport width; the workspaces are a vertical list that scrolls under the search box; the user menu is the identity block above a column of items; menu links are quiet rows, not underlined accent links. ui's 44 px rows and keyboard outline stay.
