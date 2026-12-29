# avatar

2026-12-29 — Transformation engine on the user's own legacy `default`-style wrapper (no `base-default` counterpart exists, so the Base UI golden was used only as a shape reference). Migrated cleanly; no consumer changes required.

## Changed

- `src/components/ui/avatar.tsx:2` — replaced `@radix-ui/react-avatar` namespace import with `{ Avatar as AvatarPrimitive } from "@base-ui/react/avatar"`.
- `src/components/ui/avatar.tsx:6-21`, `src/components/ui/avatar.tsx:23-35`, `src/components/ui/avatar.tsx:37-52` — rewired Root/Image/Fallback to Base UI `Avatar.Root`/`Avatar.Image`/`Avatar.Fallback`; kept the original classes, forwardRef typing, display names, and `Avatar`/`AvatarImage`/`AvatarFallback` exports.
- Leftover scan: `grep -n "radix-ui\|@radix-ui" src/components/ui/avatar.tsx` → no matches (clean).

## Left alone

- `src/components/account-menu.tsx` — Avatar usage required no prop changes; its only edit was the unrelated tooltip provider delay prop (see `.migration/tooltip.md`).
- `@headlessui/react` (`ModalVideo`) and other non-Radix components untouched.

## Behavior changes

- Base UI `Avatar.Fallback` uses a `delay` prop instead of Radix's `delayMs`; no avatar in the repo passes either, so no visible change.
- Base UI exposes `data-loading-status` on the root instead of Radix's image loading state; no CSS targets it.
- Image/fallback rendering is otherwise equivalent for the existing account-menu usage.

## Verify by hand

1. Open the account menu while logged in with an avatar URL: the image fills the small rounded box next to the caret.
2. Log out / use a broken image URL: the fallback (initials or `DEFAULT_USER_IMAGE`) appears in the same size and background.
