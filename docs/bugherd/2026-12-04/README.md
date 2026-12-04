# BugHerd feedback, 2026-12-04

| Task | Page | Feedback | Change |
|---|---|---|---|
| #8, #28 | `/` | Performance card should be a video | Client video re-encoded to `public/videos/performance.mp4` (720p, no audio, 0.85 MB), muted loop, plays only on screen, first frame as poster and reduced-motion still. Card text is now HTML. |
| #74 | `/` | "this part now missing the circular animation" | The food wheel is back. This reverses #27 ("should be static image"). |

## Verification

- `npx vitest run`, `npx playwright test`; screenshots of the section at 1920 and 375 px.

## Second round, 4 December

| Task | Page | Feedback | Change |
|---|---|---|---|
| #75 | `/gallery` | Gallery not appearing on phone | The reveal needed 15% of the grid on screen, impossible for a 4695 px grid on a 667 px screen. It now also reveals once 15% of the screen is covered. |
| #76 | phone menu | Missing dropdown icon | Chevrons on Products and Resources; they flip when open. |
| #77-#80, #82, #83 | Gallery, Articles, News, Career, Products, About | Overlay bottom (dark) to top (light) on mobile | Applied below 1024 px to every inner-page banner, including Services and Terms. Reverses the side overlay from #57/#59 on phone and tablet. |
| #81 | `/contact-us` | Same overlay; centre the girl | Photo centred on her below 1024 px. |

Verification: `tests/e2e/mobile-feedback.spec.ts`, full test run, screenshots at 375 and 768 px.

## Clarification on #5 (4 December)

The animation wanted is the one in the About section of the Chemlab homepage: photos drift against the cursor, the front one further (14 px and 30 px). It replaces the water ripple on the Home About photos and, for #7 (same wording), on the About milestone photos. Mouse only; off under reduced motion. Verified by `tests/e2e/parallax.spec.ts`.
