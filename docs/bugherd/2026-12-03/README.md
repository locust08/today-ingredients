# BugHerd feedback, 2026-12-03

Project 554621. Tasks #5 to #73 (all in `feedback`). Requesters: Hazry, Locus-T PDD.

## Done locally

| Tasks | Change |
|---|---|
| #5, #20 | Home about: front photo overlaps the next section; cursor ripple (#5, #7 also About milestones) |
| #6 | Contact page: details left, form right, cream background |
| #9, #10, #23, #25, #41 | Button hover (colour + flip-text); hero buttons slide in one by one; hover no longer delayed by the reveal |
| #11 | Home logo slides in from the top |
| #12-#16, #68-#70 | Hairlines at wave dividers removed |
| #14, #58, #61 | About milestones on phone/tablet: offset removed (gap and overlap) |
| #17, #63 | Product gallery thumbnails visible on phone/tablet |
| #18, #64 | Related products: grid, all visible, equal height |
| #19, #43, #45, #48 | Back link: no underline, returns to the previous page on this site; replaces article breadcrumbs |
| #21, #36-#38, #29, #52 | No underlines; flip-text hover |
| #22, #24 | Products arrow flips, Resources does not |
| #26 | Header background appears on first scroll |
| #27 | Food images static |
| #30, #42, #44, #46 | Product images clickable; consistent image zoom |
| #31 | Testimonials rebuilt to Figma |
| #32, #49 | Phone digits only, email check, required step-2 fields, error messages |
| #33, #35 | Radios and checkboxes white with outline, green when selected |
| #34, #73 | Text areas one line high, grow while typing |
| #39, #40 | Home logos scroll smoothly to the top |
| #47 | R&D dots removed |
| #51 | Footer address opens Google Maps |
| #53 | Terms page redesigned |
| #54, #55 | No gap above logos on phone/tablet |
| #56 | Card photo keeps its proportions |
| #57, #59 | Phone/tablet banners match desktop colour and overlay |
| #60, #66 | Tablet images taller than the text |
| #62 | Four spec tabs visible on phones |
| #65 | Shorter OEM banner on phones |
| #67 | Comparison table stacks on phones |
| #71, #72 | Career page no longer cut off on phones |

## Open

- #8, #28: waiting for the card video file.
- #50: social profile URLs not supplied.

## Verification

- `npx vitest run`, `npx playwright test`, `npx astro build`.
- Screenshots at 375, 768, 1169 and 1920 px of the changed sections.
