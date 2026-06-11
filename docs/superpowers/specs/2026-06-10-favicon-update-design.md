# Favicon Update — Design Spec

**Date:** 2026-06-10  
**Project:** Noire Clinic (concept-clinic)  
**Scope:** Replace the default Next.js favicon with the NOIRE brand favicon set from the handoffs folder.

---

## Background

The handoffs folder (`handoffs/`) contains a complete NOIRE brand favicon set — a brand "N" monogram (mauve accent stem + cream diagonal on a noir rounded square). The current `src/app/favicon.ico` is the default Next.js icon and needs to be replaced.

## Files to Place

Next.js App Router resolves icons from `src/app/` by filename — no `<link>` tags required.

| Source (handoffs/) | Destination | Convention |
|---|---|---|
| `favicon.ico` | `src/app/favicon.ico` | Replaces existing default; covers legacy + universal tab icon |
| `favicon.svg` (rename) | `src/app/icon.svg` | Served to modern browsers (sharpest rendering) |
| `apple-touch-icon.png` (rename) | `src/app/apple-icon.png` | iOS home-screen icon (180×180) |

Files **not** needed in `src/app/`: `favicon-16.png`, `favicon-32.png`, `favicon-48.png` (already baked into the `.ico`), and `icon-512.png` (no PWA manifest configured).

## Metadata Change

Add a `viewport` export to `src/app/layout.tsx` with `themeColor: '#2B2330'` (brand noir). This colours the browser chrome on mobile.

```ts
export const viewport: Viewport = {
  themeColor: '#2B2330',
}
```

The `Viewport` type is imported from `next`.

## Out of Scope

- PWA manifest (`icon-512.png` unused until a `manifest.json` is added)
- OG/social meta images (separate task listed in CLAUDE.md)
- Any changes to `public/` or existing image assets
