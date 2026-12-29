# sheet

2026-12-29 — Transformation engine on the user's own legacy `default`-style wrapper (no Base UI golden pair for legacy styles). Migrated cleanly; component is not currently imported by app code.

## Changed

- `src/components/ui/sheet.tsx:2` — replaced `@radix-ui/react-dialog` with `{ Dialog as SheetPrimitive } from "@base-ui/react/dialog"`; removed now-unused `cva`/`VariantProps` import because the internal `sheetVariants` was inlined.
- `src/components/ui/sheet.tsx:6-12` — Root/Trigger/Close/Portal are Base UI aliases.
- `src/components/ui/sheet.tsx:14-26` — `SheetOverlay` now wraps `SheetPrimitive.Backdrop`; animation classes converted to `transition-opacity duration-300` + `data-starting-style`/`data-ending-style` `opacity-0`.
- `src/components/ui/sheet.tsx:28-73` — `SheetContent` keeps `side = "left"` default and the same `SheetContentProps` shape (`side?: "top" | "bottom" | "left" | "right"`), sets `data-side={side}` on Base UI `Popup`, and inlines the former cva side classes with `transition-transform duration-300 ease-in-out` + per-side `data-starting-style`/`data-ending-style` `translate` offsets; Close button uses Base UI Close with `data-open:bg-[#121212]`.
- `src/components/ui/sheet.tsx:96-122` — Title/Description use Base UI parts; Header/Footer unchanged. Exports `Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription` preserved (internal `SheetPortal`/`SheetOverlay` remain unexported, as before).
- Leftover scan: `grep -n "radix-ui\|@radix-ui" src/components/ui/sheet.tsx` → no matches (clean).

## Left alone

- No app code imports `src/components/ui/sheet.tsx` today, so no consumers changed.
- `@headlessui/react` and other non-Radix overlays untouched.

## Behavior changes

- Animation mechanism changed from Radix `animate-in`/`animate-out` + `data-[state]` classes to CSS transitions with `data-side`/`data-starting-style`/`data-ending-style`. Opening was 500ms and closing 300ms under the old classes; both are now 300ms (`duration-300`), and the backdrop fades over 300ms.
- Side variants still translate the full width/height on enter/exit (`-translate-x-full`, `translate-y-full`, etc.) and retain the same inset/size classes.
- Radix-specific dismissal props (`onEscapeKeyDown`/`onPointerDownOutside`) are not exposed; use Base UI `Root.onOpenChange(open, eventDetails)` + `eventDetails.cancel()` if needed.

## Verify by hand

1. Mount a sheet in a test page for each `side` (`left`, `right`, `top`, `bottom`): confirm it attaches to the correct edge, covers the expected fraction (`w-3/4`, full height; `sm:max-w-sm` for left/right), and slides in/out smoothly.
2. Confirm backdrop dims/blur, Escape/backdrop click close, focus trap/restore, and page scroll lock while open.
3. Check the close button position/opacity and Title/Description typography.
