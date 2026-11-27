# Today Ingredients website — Astro build from Figma

Date: 2026-11-27
Source of truth: Figma file `CbkGfN36fc65J7AP7kwVAk` ("Today Ingredients"), page `0:1` "V1 - New", read through the Figma MCP connector. The local `Today Ingredients.fig` is the same file; it is binary and is not parsed directly.

## Intent

Turn the Figma design for Today Ingredients Sdn Bhd (Malaysian breadcrumb manufacturer, B2B) into a working Astro website that follows the design and its scaling exactly. Alongside the site, deliver:

1. A list of every annotation (Figma Dev Mode annotations on layers) on the pages and shared components being built. Annotations in draft frames, the `dump` page and hidden layers are out of scope (user decision).
2. A list of every mismatch: anything the build does not or cannot reproduce exactly, and every place the builder had to invent something the design does not show.

## Goals

- Desktop (viewport >= 1024px) matches the 1920px Figma frames proportionally: same layout, type, colours, spacing, images, at any width, scaled from 1920.
- Every visible static asset in the design is downloaded and used in its exact slot.
- Every annotation is either implemented or listed as not implemented with the reason.
- Mobile (viewport < 1024px) is usable and readable.

## Non-goals

- No CMS, no backend, no form submission endpoint.
- No body content for pages that only have a hero in Figma.
- No implementation of the exploration frames (`variation-*`, `today-ingredients-landing`, `Specs Section - Variation 1/2/3`, `Product Cards Grid`, `healthy-food-recipes`) or the `dump` page. Hidden layers are not built.

## Anti-goals

- Desktop that "looks roughly like" the design. Proportions, font sizes and positions must track the frame.
- Temporary Figma asset URLs left in code.
- Pulling in React or Tailwind just to copy the generated reference code.

## Approaches considered

- **A. Scale the whole page at all widths.** Exact everywhere; text unreadable on phones.
- **B. Conventional responsive.** Exact only at 1920; everything below is invented.
- **C. Hybrid — chosen by the user.** Proportional scaling from 1920 for viewports >= 1024px; separate stacked mobile layouts below 1024px, guided by the two mobile banners in Figma (`4259:1396` About Us, `4259:1455` OEM). Desktop exact; mobile invented and recorded as mismatches.

## Scaling mechanism (decided)

- `>= 1024px`: `html { font-size: calc(100vw / 120); }` so `1rem` = 16px at 1920. All design dimensions are written in `rem` (px / 16). Everything scales together, as in Figma.
- `< 1024px`: `html { font-size: 16px; }` and mobile-specific layout rules (single column, stacked cards, hamburger nav).
- Above 1920 the scaling continues (no cap). Builder's call, recorded as such.
- Scrollbar width makes `100vw` slightly wider than the layout viewport; builder chooses the fix (e.g. `overflow-x: clip` on body or a small JS that sets a `--vw` variable from `document.documentElement.clientWidth`). Must not cause horizontal scroll.

## Stack (builder's calls, stated)

- Astro (current stable), static output, TypeScript.
- Plain CSS: global `tokens.css` with Figma variables/styles as custom properties (e.g. `--color-primary-green: #00620F`, `--color-orange-normal: #F2A901`, `--color-title-light: #FAE18F`, `--color-green-light: #E6EFE7`, `--color-orange-light: #FEF6E6`), plus scoped `<style>` in each `.astro` component.
- Fonts: Big Shoulders Display (Bold 700, Black 900) and Inter (400/500/600/700), self-hosted via `@fontsource`.
- Icons: the design uses Font Awesome 6 Free Solid/Brands glyphs (arrows, envelope, phone, location, social). Use `@fortawesome/fontawesome-free` SVGs or the font; must render the same glyphs.
- Figma "noise light bg" effect (NOISE, radius 4) is approximated with a tiled noise texture; recorded as a mismatch if not identical.
- No React. Annotated animations are written in vanilla JS + CSS (IntersectionObserver for reveal effects).

## Site map and Figma sources

| Route | Figma frame | Notes |
|---|---|---|
| `/` | Homepage `2019:722` | Transparent header over hero. Hidden `Portfolio` frame skipped. |
| `/about-us` | About Us `4014:834` | |
| `/products` | Products Archive `4015:1286` | 5 product cards. |
| `/products/[slug]` | product-detail `4015:1469` | One template, 5 products (see below). |
| `/oem-breadcrumbs-solution` | oem-page `4030:1410` | |
| `/articles` | Hero_Section - Articles `4263:2888` | Hero + footer only. |
| `/news-activity` | Hero_Section - News & Activity `4263:2895` | Hero + footer only. |
| `/gallery` | Hero_Section - Gallery `4263:2916` | Hero + footer only. |
| `/career` | Hero_Section - Career `4263:2902` | Hero + footer only. |
| `/contact-us` | Hero_Section - Contact Us `4263:2909` | Hero + the shared enquiry section + footer (enquiry section reused as the only sensible body; recorded as builder's call). |

Footer links "Terms & Conditions" and "Services" have no page in Figma: link to `#`, listed as mismatch.

## Shared components

- `Header` — two variants from `2095:899`: `Background=Dark` (inner pages) and `Background=Transparent` (homepage over hero). Nav: About Us, Products (dropdown `4119:2060`), OEM Breadcrumbs Solution, Resources (dropdown `4259:1499`: Articles, News & Activity, Gallery, Career), Contact Us button. Menu item hover state from `101:66`. Not sticky unless an annotation says otherwise. Mobile: hamburger + slide-down panel (invented).
- `Footer` — `4011:2096`.
- `Button` — Primary / Secondary / Outline × Default / Hover / Pressed / Disabled from `104:109`; arrow button `4068:2211`; underlined button `4119:2054`; badge `4099:2058`.
- `EnquirySection` — "Discuss Your Recipe Specs With Our Food Techs" + 2-step form (`4172:2346`, `4259:1581`). Client-side only: step 1 -> step 2 navigation, required-field validation, a success state. No network request. Step 2 fields come from whichever Form frame shows step 2; if Figma has none, that is a mismatch.
- `FooterCta` — "Find The Right Breadcrumb For Your Product" (`4164:1967`).
- Wave section dividers: use the exported SVG assets from Figma, not redrawn curves.
- Carousels (Homepage product highlights, testimonials): vanilla JS, prev/next arrows as designed. Only content present in Figma is used; the testimonial carousel has one testimonial unless more exist in layers.
- Product detail spec tabs (Product Description / Flake Size & Needle Shape / Colour Profile / Cooking Application): clickable tabs. Only content present in Figma is used; tabs without designed content are recorded as mismatches.

## Product data

Five products, held in an Astro content collection (or a typed data file), each with slug, name, short and long description, images:
UK Breadcrumbs, Harder Breadcrumbs, Medium Hard Breadcrumbs, Japanese Medium Breadcrumbs, Japanese Style Breadcrumbs (Panko).
Only Japanese Medium has a full detail design. The other four detail pages reuse the template, taking name, description and image from their archive cards; any field without design content is listed as a mismatch, not invented copy.

## Annotations

- Harvest: call `get_design_context` on every section of every in-scope frame (and shared components) and collect every `data-annotations` value with page, section, node id and layer text.
- Output: `docs/annotations.md` — table of page | section | node id | annotation text | status (implemented / partially / not implemented + reason).
- Known so far (Homepage hero): badge "make this appear fade in slightly delayed"; H1 "apply this animation: https://reactbits.dev/text-animations/fold-text"; button group "button appear one by one". `fold-text` is re-created in vanilla JS/CSS; differences from the reactbits original go in the mismatch list.
- Annotation text never appears in the shipped HTML.

## Mismatch report

`docs/mismatches.md`, grouped by page, each entry: what Figma shows, what the build does, why (cannot reproduce / no design exists / invented by builder). Includes at minimum: all mobile layouts, hero-only pages, missing product detail content, form step 2 and submission, noise effect fidelity, fold-text fidelity, dead footer links, any asset that could not be exported.

## Assets

Download every image/SVG from `get_design_context` asset URLs into `public/images/<page>/` (or `src/assets` if using `astro:assets`), with descriptive names. No temporary Figma URLs remain. Images keep the crop and position from the design (object-fit/object-position or wrapper offsets matching the reference code).

## Location

New project at `today-ingredients/` inside the session working folder. Not a git repo; builder may `git init` it.

## Verification

- `astro build` succeeds with no errors.
- **Pixel tolerance gate at 1920 (user decision).** A page is done only when it passes:
  - Geometry check: Playwright at a 1920px-wide viewport reads the bounding box of every element tagged with its Figma node id (a `data-figma` attribute, added in dev builds only and stripped from production output). Each box must be within **2px** of the node's x / y / width / height from Figma `get_metadata` (relative to the page frame). Covers every section, heading, text block, image, button, card and divider.
  - Pixel diff: full-page Playwright screenshot vs Figma `get_screenshot` render of the same frame at 1920 wide, compared with `pixelmatch` per section. The diff image and mismatch % are saved to `verification/<page>/`. Font antialiasing and the noise texture make a zero-diff impossible, so the diff is reviewed, not gated by a number; any visible drift is fixed or logged as a mismatch.
  - Tooling (Playwright, pixelmatch, the check script) lives in the project as dev dependencies under `scripts/verify/`.
  - Elements that cannot meet 2px (e.g. text reflow from font hinting) are logged in `docs/mismatches.md` with the measured offset.
- Also checked at 1440 and 1024 (proportional; geometry check scaled by viewport/1920) and 375 (mobile: readable, no horizontal scroll; no tolerance gate since no design exists).
- Every asset slot checked: file exists, non-empty, rendered in the right place at the right size.

## Calls made by Claude, not the user (check these)

- Astro + plain CSS + rem scaling (`html { font-size: calc(100vw / 120) }` at >= 1024px); no cap above 1920.
- Fonts self-hosted via `@fontsource`; Font Awesome Free for icons.
- No React; annotated animations re-created in vanilla JS/CSS.
- `/contact-us` gets the shared enquiry section as its body.
- Four non-sample product detail pages reuse the template with archive-card content only.
- Enquiry form is client-side only (no submission).
- Header not sticky unless annotated; mobile hamburger menu invented.
- Pixel diff reviewed by eye; only geometry has the hard 2px gate.

## Left to the builder

File/component structure, naming, the scrollbar fix, noise texture technique, mobile layouts (within "stacked, readable, same content and order"), exact JS for carousels/tabs/animations, how annotations are tracked during the sweep.
