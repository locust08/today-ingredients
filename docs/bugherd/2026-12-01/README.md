# BugHerd feedback, 2026-12-01

Project: Today Ingredients (BugHerd 554621). Requester: Haliza Mohamed. Reported at 1920 x 911, Chrome 158 on Windows 10.

| Task | Page | Feedback | Change | Status set |
|---|---|---|---|---|
| #1 | `/` hero | "This is video please refer to prototype" | Hero background is now the client's video (`public/videos/hero.mp4`), muted, looping, autoplaying, `playsinline`. Source file was HEVC with audio (9.7 MB); re-encoded to H.264 High, no audio, faststart (4.1 MB) so Chrome on Windows plays it. Dimmed with `brightness(0.64)` to match the still (mean luma 115 vs 181 raw) so the yellow H1 stays readable. `hero-bg.png` stays underneath as the loading state and the reduced-motion fallback. | ready for review |
| #2, #3, #4 | `/oem-breadcrumbs-solution/` R&D steps | "This is an arrow. Please refer prototype" | The Figma export of `rd-arrow.png` kept a crop but lost the rotation, so only a slanted tail showed. Now the whole arrow shows, rotated 34deg to point right as in Figma node 4081:1818. | ready for review |

## Verification

- Figma: R&D section 4030:1469 and arrow 4081:1818 show a horizontal right-pointing arrow; the local page before the fix showed a cropped slanted stroke (reproduced at 1920 x 911).
- Local, 1920 x 911: arrows render horizontal, pointing right; hero video plays (`readyState` 4, `videoWidth` 1920, no console errors).
- `npx vitest run`: 6/6 pass. `astro check` not run (it asks to install `@astrojs/check`).
- User confirmed all four tasks before deploy.
