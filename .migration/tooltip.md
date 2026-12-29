# tooltip

2026-12-29 — Transformation engine on the user's own legacy `default`-style wrapper (no Base UI golden pair for legacy styles) plus consumer sweep for the provider prop rename. Migrated cleanly; build and typecheck pass.

## Changed

- `src/components/ui/tooltip.tsx:2` — replaced `@radix-ui/react-tooltip` with `{ Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"`.
- `src/components/ui/tooltip.tsx:6-10` — `TooltipProvider`, `Tooltip`, `TooltipTrigger` remain aliases of Base UI Provider/Root/Trigger.
- `src/components/ui/tooltip.tsx:12-58` — `TooltipContent` composes `Portal > Positioner > Popup`; derives props from `TooltipPrimitive.Popup` + picked `Positioner` props `align | alignOffset | side | sideOffset`; defaults `align="center"`, `alignOffset={0}`, `side="top"`, `sideOffset={4}`; Positioner gets `isolate z-50`; Popup keeps original visual classes, origin switched from `--radix-tooltip-content-transform-origin` to `--transform-origin`, and animation classes converted to `transition-all duration-150` + `data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0`.
- `src/components/account-menu.tsx:33` — `<TooltipProvider delayDuration={200}>` → `<TooltipProvider delay={200}>`.
- `src/components/notification.tsx:15` — `<TooltipProvider delayDuration={200}>` → `<TooltipProvider delay={200}>`.
- `src/components/account-menu.tsx:34` — controlled `<Tooltip open={open} onOpenChange={setOpen}>` kept as-is; Base UI calls `onOpenChange(open, eventDetails)` and React `setOpen` ignores the second argument, so it typechecks and behaves as a single-boolean setter.
- Leftover scan: `grep -n "radix-ui\|@radix-ui" src/components/ui/tooltip.tsx src/components/account-menu.tsx src/components/notification.tsx` → no matches (clean); repo-wide `rg "radix-ui"` in `src/` also clean.

## Left alone

- `src/components/account-menu.tsx` / `src/components/notification.tsx` markup beyond the provider prop rename was intentionally not restructured.
- `@headlessui/react` (`ModalVideo`), `sonner`, and other non-Radix libraries untouched.

## Behavior changes

- Provider prop renamed: `delayDuration` is now `delay` (both call sites updated). Base UI also exposes `closeDelay` and `timeout` instead of Radix's `skipDelayDuration`/`disableHoverableContent`; `timeout` defaults to 400ms vs Radix's 300ms instant-open group window.
- Tooltip content animates as a 150ms fade + slight scale; Radix's per-side `slide-in-from-*` classes are gone.
- Base UI `Tooltip.Trigger` closes the tooltip on click by default (`closeOnClick` defaults to `true`); Radix's trigger did not close on click. This matters for the account menu, whose tooltip contains interactive buttons/links ("Profile", "Logout"/"Login"): verify clicking the trigger and moving into the tooltip still lets users click those items. If interaction becomes unreliable, the account menu should be converted from Tooltip to Base UI Popover (not changed here because it would restructure the component).
- Tooltip content is positioned via `Positioner` (`align="end"`, `sideOffset={10}` from consumers still forward correctly to the Positioner).
- Radix Content-only dismissal props (`onEscapeKeyDown`, etc.) are not exposed by this wrapper; no current call sites use them.

## Verify by hand

1. Hover the account menu avatar/name after ~200ms: tooltip/menu appears; move the pointer down into the menu and click Profile, Login, and Logout — all remain clickable and navigation works.
2. Click the trigger once: confirm whether the tooltip closes (Base UI default), and confirm the caret rotates based on `open` state as before.
3. Hover/focus the notification bell: tooltip appears after ~200ms, clicking sets the notification dot to visited and dismisses the tooltip; Escape/blur closes it.
4. Check tooltip position (`align="end"`, 10px offset) and the new fade/scale animation for both consumers.
