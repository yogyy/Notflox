# popover

2026-12-29 — Transformation engine on the user's own legacy `default`-style wrapper (no Base UI golden pair for legacy styles). Migrated cleanly; component is not currently imported by app code.

## Changed

- `src/components/ui/popover.tsx:2` — replaced `@radix-ui/react-popover` with `{ Popover as PopoverPrimitive } from "@base-ui/react/popover"`.
- `src/components/ui/popover.tsx:6-8` — Root/Trigger/Arrow remain bare aliases (`Popover`, `PopoverTrigger`, `PopoverArrow` now Base UI parts; Arrow renders a `<div>` that needs styling rather than Radix's sized arrow).
- `src/components/ui/popover.tsx:10-19` — `PopoverContentProps` now combines `PopoverPrimitive.Popup` props with picked `Positioner` props `align | alignOffset | side | sideOffset` plus `className?: string`.
- `src/components/ui/popover.tsx:21-56` — `PopoverContent` composes `Portal > Positioner > Popup`; defaults `align="center"`, `alignOffset={0}`, `side="bottom"`, `sideOffset={4}`; Positioner gets `isolate z-50`; Popup keeps `z-50` and the original visual classes, with origin switched from `--radix-popover-content-transform-origin` to `--transform-origin` and animation classes switched to `transition-all duration-150` + `data-starting-style`/`data-ending-style` `opacity-0 scale-95`.
- Exports `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverArrow` preserved.
- Leftover scan: `grep -n "radix-ui\|@radix-ui" src/components/ui/popover.tsx` → no matches (clean).

## Left alone

- No app code imports `src/components/ui/popover.tsx` today, so no consumers changed.
- `@headlessui/react` and other non-Radix components untouched.

## Behavior changes

- Positioning props (`align`, `alignOffset`, `side`, `sideOffset`) moved to `Positioner` and are explicitly forwarded, so they no longer land on the Popup DOM node.
- The wrapper only exposes those four Positioner props; Radix Content-only props (`avoidCollisions`, `collisionBoundary`, `collisionPadding`, `sticky`, `onEscapeKeyDown`, `onPointerDownOutside`, `onCloseAutoFocus`, etc.) are no longer accepted. Dismissal interception moves to `Root.onOpenChange(open, eventDetails)` with `eventDetails.cancel()`; no current call sites use them.
- Open/close animates as a 150ms fade + slight scale (no Radix directional slide classes); `sideOffset` default remains 4, `align` default center, `side` default bottom.
- Radix `width`/`height` props on `PopoverArrow` do not exist; size the Base UI Arrow div with CSS if used.

## Verify by hand

1. Mount a popover in a test page: trigger toggles it, Escape and outside click dismiss it, and focus returns to the trigger.
2. Check the panel renders above content (`z-50`), anchors below the trigger with 4px offset, and aligns according to `align`/`alignOffset`/`side` overrides.
3. Confirm the fade/scale transition and dark panel styling match the intended look.
