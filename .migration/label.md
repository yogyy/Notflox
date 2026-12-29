# label

2026-12-29 — Transformation engine on the user's own legacy `default`-style wrapper; Base UI has no Label primitive, so migrated to the native `<label>` element per the migration skill. Migrated cleanly; no consumer changes required.

## Changed

- `src/components/ui/label.tsx:1-2` — removed `@radix-ui/react-label`; kept `React` and `class-variance-authority`.
- `src/components/ui/label.tsx:6-8` — preserved the customized `labelVariants` classes exactly, including the user's `select-none`.
- `src/components/ui/label.tsx:10-18` — `Label` now renders a native `<label>` with `htmlFor` explicitly forwarded (satisfies a11y linting) and the same `ref`/className/variant prop shape; export unchanged.
- Leftover scan: `grep -n "radix-ui\|@radix-ui" src/components/ui/label.tsx` → no matches (clean).

## Left alone

- `src/components/ui/form.tsx` — updated separately to type `FormLabel` against this native wrapper (see `.migration/form.md`); its rendering already went through this `Label` component before migration.
- `@headlessui/react` and other non-Radix components untouched.

## Behavior changes

- Radix's `asChild` prop is gone; no usage exists in the repo. `Label` is a native `<label>`, matching Radix Label's rendered element for the existing usage.
- Radix's label mouse-down workaround for interactive children is no longer present; standard native label behavior applies. No known affected call sites (`FormLabel` labels standard inputs).

## Verify by hand

1. `/auth`: click each field label and confirm focus moves to the matching input.
2. Confirm label typography/spacing is unchanged (small medium-weight text, no text selection on labels) and error labels turn destructive.
