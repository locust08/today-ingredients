# BugHerd feedback, 2026-12-04

| Task | Page | Feedback | Change |
|---|---|---|---|
| #8, #28 | `/` | Performance card should be a video | Client video re-encoded to `public/videos/performance.mp4` (720p, no audio, 0.85 MB), muted loop, plays only on screen, first frame as poster and reduced-motion still. Card text is now HTML. |
| #74 | `/` | "this part now missing the circular animation" | The food wheel is back. This reverses #27 ("should be static image"). |

## Verification

- `npx vitest run`, `npx playwright test`; screenshots of the section at 1920 and 375 px.
