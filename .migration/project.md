# project

2026-12-29 — Whole-project migration of the shadcn/ui setup from Radix UI to Base UI (`@base-ui/react`) in `notflox` (Next.js 16 Pages Router, React 19, Tailwind v4, npm). Strategy: transformation engine on the project's own wrappers because `components.json` uses the legacy `default` style, which has no `base-<style>` counterpart; the legacy style's custom recipes/classes were preserved rather than retargeted to `base-nova`.

## Dependency swap

- Added `@base-ui/react@^1.10.0` (`npm install @base-ui/react@latest`; resolved to 1.10.0).
- Removed the six direct Radix packages only after the last wrapper was migrated: `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip` (`npm uninstall ...`). `npm ls @radix-ui/... --depth=0` reports empty.
- `package.json` / `package-lock.json` updated via npm; pre-existing uncommitted user changes in the working tree were preserved. Migration changes remain uncommitted because the repo already contained user WIP (skill's clean-tree/one-commit-per-component rule could not be followed without touching that work).

## Component reports

- `.migration/avatar.md`
- `.migration/button.md`
- `.migration/dialog.md`
- `.migration/form.md`
- `.migration/label.md`
- `.migration/popover.md`
- `.migration/sheet.md`
- `.migration/tooltip.md`

## App-code sweep summary

- `src/components/account-menu.tsx:33` and `src/components/notification.tsx:15`: `TooltipProvider delayDuration={200}` → `delay={200}`. The controlled `<Tooltip open={open} onOpenChange={setOpen}>` in `account-menu.tsx:34` needed no change (Base UI's extra `eventDetails` argument is ignored by React's setState).
- Grepped `src/` for `radix-ui`, `@radix-ui`, `asChild`, `delayDuration`, `skipDelayDuration`, `disableHoverableContent`, and Radix `data-[state]` classes: no remaining usages. `src/components/auth/login-form.tsx` uses `Form`/`FormControl`/`Button` without API changes.
- Remaining UI wrappers (`card`, `input`, `pagination`, `skeleton`, etc.) do not depend on Radix.
- Non-Radix libraries intentionally untouched: `@headlessui/react` (`ModalVideo`), `sonner` toasts, `react-hook-form`/Zod/auth stack, etc.

## Final verification

- `npm run typecheck` — passes.
- `npm run build` — passes (Next.js 16.5.3, 8 static + dynamic routes compiled; only pre-existing Better Auth dev-secret warnings).
- `npx oxfmt --check` on all 10 touched files — passes.
- `npx oxlint` on touched files — only pre-existing `react(jsx-no-constructed-context-values)` warnings in `src/components/ui/form.tsx:36` and `:78`; repo-wide `npm run lint` still fails on pre-existing untracked `.agents/skills/shadcn/assets/showcase/state-matrix.tsx` a11y error and loader index-key warnings, unrelated to this migration.
- Leftover sweep on UI directory (`rg -n "radix-ui|@radix-ui" src/components/ui`): 0 matches. **0 wrappers remain on Radix.**

## Flags (not auto-fixed)

- **Legacy style**: `components.json` still has `"style": "default"` (and no Base UI base field in the legacy config). The shadcn CLI will treat this style as Radix and future `shadcn add` calls will deliver Radix variants. There is no `base-default` style; decide whether to switch to a Base UI style (e.g. `base-nova`) or add/transform components manually. Per skill instructions the style was flagged, not changed, to avoid restyling the app.
- **Behavior deltas to QA** (details in each component report):
  - `button`: Base UI Button defaults to `type="button"` when `type` is omitted; removed `asChild` (use `render`).
  - `tooltip`: provider `delayDuration` → `delay`; trigger closes on click by default (`closeOnClick`), important for interactive account-menu tooltip; animation fade/scale instead of directional slide.
  - `dialog`/`sheet`/`popover`: portal composition is now `Portal > [Backdrop +] Positioner > Popup`; animations use Base UI state attributes/transitions; sheet open duration 500ms → 300ms; Radix-specific dismiss props replaced by `Root.onOpenChange` `eventDetails.cancel()`.
  - `label`/`form`: Radix Label replaced by native `<label>`; `FormControl` Slot replaced by `useRender` + `mergeProps`.
- New `components.json` style/base was intentionally not rewritten for the legacy style; near-term component additions should be hand-migrated until the style decision is made.
