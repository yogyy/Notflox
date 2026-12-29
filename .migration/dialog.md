# dialog

2026-12-29 — Transformation engine on the user's own legacy `default`-style wrapper (no Base UI golden pair for legacy styles). Migrated cleanly; component is not currently imported by app code.

## Changed

- `src/components/ui/dialog.tsx:2` — replaced `@radix-ui/react-dialog` with `{ Dialog as DialogPrimitive } from "@base-ui/react/dialog"`.
- `src/components/ui/dialog.tsx:5-9` — Root/Trigger/Portal are Base UI aliases; unexported internal `DialogPortal` wrapper collapsed to `DialogPrimitive.Portal`.
- `src/components/ui/dialog.tsx:11-26` — `DialogOverlay` now wraps `DialogPrimitive.Backdrop`; animation classes converted from Radix `data-[state=closed|open]:animate-*` to `transition-opacity duration-200` + `data-starting-style:opacity-0` / `data-ending-style:opacity-0`.
- `src/components/ui/dialog.tsx:28-61` — `DialogContent` composes `Portal > Backdrop + Popup` (centered modal: no Positioner, per Base UI convention). Popup class converted to `transition-all duration-200` + `data-starting-style`/`data-ending-style` `opacity-0 scale-95`; Close button uses Base UI `DialogPrimitive.Close` with `data-open:bg-accent data-open:text-muted-foreground` instead of Radix `data-[state=open]:*`.
- `src/components/ui/dialog.tsx:82-108` — Title/Description now use Base UI `DialogPrimitive.Title`/`Description`; Header/Footer unchanged. All exports (`Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`) preserved.
- Leftover scan: `grep -n "radix-ui\|@radix-ui" src/components/ui/dialog.tsx` → no matches (clean).

## Left alone

- No app code imports `src/components/ui/dialog.tsx` today, so no consumers changed.
- `@headlessui/react` (`ModalVideo`) and other non-Radix overlays untouched.

## Behavior changes

- Opening/closing animation is now a 200ms fade + slight scale (`scale-95`) on the Popup and a 200ms fade on the backdrop. The previous Radix `animate-in`/`zoom-in`/`slide-in-from-left-1/2`/`slide-in-from-top-[48%]` directional slide is gone.
- Base UI `Dialog.Root` uses modal behavior by default (focus trap, scroll lock, outside pointer blocking) like Radix; exact focus-restore/outside-dismiss behavior should be checked on first real use.
- Any consumer that needs dismissal interception should use Base UI `Root.onOpenChange(open, eventDetails)` with `eventDetails.cancel()`; Radix's `onEscapeKeyDown`/`onPointerDownOutside` props on Content are not exposed by this wrapper.
- Close button `data-open` styling is now driven by Base UI presence attributes; no current consumer depends on it.

## Verify by hand

1. Mount a dialog in a test page and open it; confirm the backdrop, centered panel position (`top-[35%]`, horizontally centered), rounded corners, border/shadow, and close button placement.
2. Confirm Escape and backdrop click close it, focus is trapped while open, and focus returns to the trigger on close.
3. Confirm opening/closing fades/slightly scales instead of sliding, and the page does not scroll while open.
