# form

2026-12-29 — Transformation engine on the user's own legacy `default`-style wrapper; removed Radix `Label` and `Slot` dependencies in favor of the local native-label wrapper and Base UI `useRender` + `mergeProps`. Migrated cleanly; existing login form usage needed no changes.

## Changed

- `src/components/ui/form.tsx:2-3` — replaced `@radix-ui/react-label` and `@radix-ui/react-slot` with `mergeProps` from `@base-ui/react/merge-props` and `useRender` from `@base-ui/react/use-render`.
- `src/components/ui/form.tsx:86-101` — `FormLabel` now types its ref/props from the local native `<label>`-based `Label` wrapper (`src/components/ui/label.tsx`) instead of Radix Label; still injects `htmlFor={formItemId}` and error color.
- `src/components/ui/form.tsx:103-127` — `FormControl` replaces Radix `Slot` with `useRender({ ref, render: children, props: mergeProps<"div">({ id, "aria-describedby", "aria-invalid" }, props) })`; keeps the same injected field id/ARIA attributes and merges extra FormControl props via Base UI `mergeProps` (object literal with `aria-*` cast to `React.ComponentProps<"div">` so excess-property checking passes).
- `src/components/ui/form.tsx:16-84`, `:129-189` — react-hook-form context/`FormField`/`FormItem`/`FormDescription`/`FormMessage` and exports unchanged.
- Leftover scan: `grep -n "radix-ui\|@radix-ui" src/components/ui/form.tsx` → no matches (clean).

## Left alone

- `src/components/auth/login-form.tsx` — uses `Form`, `FormField`, `FormItem`, `FormControl`, `FormMessage`; no prop/API changes needed, so untouched.
- `src/components/ui/input.tsx` — plain native input wrapper, not Radix; untouched (it forwards the ref/props injected by `FormControl`).
- `@headlessui/react`, `sonner`, `react-hook-form` and other non-Radix libraries untouched.

## Behavior changes

- `FormControl` no longer accepts Radix Slot's `asChild`-style typing; it takes a single `ReactElement` child and merges field props into it via `useRender`/`mergeProps` (same contract as before for existing usage).
- `FormLabel` now renders through the project's own `Label` wrapper instead of directly through Radix `LabelPrimitive.Root`; visually this matches the original because the original `FormLabel` also rendered the local `Label` component, only the prop/ref typing source changed.
- No runtime behavior change is expected for `login-form.tsx`; if a caller ever passes `className`/handlers directly to `FormControl`, Base UI `mergeProps` merges them with the child's props (child props are overridden by FormControl props where names collide, matching Slot precedence).

## Verify by hand

1. Open `/auth` in login and register modes; type into username/email/password and submit — values reach `onSubmit` and errors still display via `FormMessage`.
2. Trigger validation errors on each field: the input border turns destructive, has the error message, and `aria-invalid` / `aria-describedby` point at the right message id.
3. Check the field `label` association (clicking a label focuses its input) and that the disabled state during submit still blocks input.
