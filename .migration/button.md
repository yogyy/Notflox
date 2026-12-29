# button

2026-12-29 — Transformation engine on the user's own legacy `default`-style wrapper, using the real `@base-ui/react/button` primitive as required by the migration skill. Migrated cleanly; no consumer changes required.

## Changed

- `src/components/ui/button.tsx:1` — replaced `@radix-ui/react-slot` with `{ Button as ButtonPrimitive } from "@base-ui/react/button"`.
- `src/components/ui/button.tsx:35-47` — `ButtonProps` now extends `Omit<ButtonPrimitive.Props, "className">` + `VariantProps<typeof buttonVariants>` with `className?: string`; `Button` renders `<ButtonPrimitive>` directly (supports Base UI `render`), dropped `asChild` and the hand-rolled Slot/forwardRef wrapper.
- Preserved all `buttonVariants` classes/defaults (`src/components/ui/button.tsx:6-33`) and both exports (`Button`, `buttonVariants`).
- Leftover scan: `grep -n "radix-ui\|@radix-ui" src/components/ui/button.tsx` → no matches (clean).

## Left alone

- No call site in `src/` used `asChild`; `src/components/auth/login-form.tsx` already passes `type="submit"` explicitly and needed no edit.
- `@headlessui/react` and other non-Radix libraries untouched.

## Behavior changes

- `asChild` is removed from the public `ButtonProps`; use Base UI's `render={<Component />}` instead (no repo call sites affected). When rendering a non-`<button>` element, also pass `nativeButton={false}` for correct ARIA/keyboard behavior.
- Base UI `Button` sets `type="button"` when `type` is omitted. A native `<button>` (and the previous Radix wrapper) defaulted to implicit form submission. `login-form.tsx` explicitly sets `type="submit"`, so it is unaffected, but any future form button must pass `type="submit"`.
- Base UI Button adds `focusableWhenDisabled` and native-button keyboard handling; visual classes are unchanged.

## Verify by hand

1. Login/register form: click the submit button and press Enter in each field — both submit and show the spinner while `isSubmitting`.
2. Disabled button state during submit: no click/submit, reduced opacity as before.
3. Spot-check button variants used across the app (outline/ghost/secondary) for unchanged hover and focus-ring styling.
