# Today Ingredients Astro Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Today Ingredients website in Astro from Figma file `CbkGfN36fc65J7AP7kwVAk`, matching the 1920px frames within 2px, plus `docs/annotations.md` and `docs/mismatches.md`.

**Architecture:** Static Astro site, plain CSS. At viewport >= 1024px the root font-size is `calc(100vw / 120)` and every design value is written in rem (px/16), so the page scales proportionally from 1920. Below 1024px, root is 16px and per-component mobile rules stack the layout. In dev builds, elements carry `data-figma="<node id>"`; a Playwright geometry test compares their boxes to Figma metadata boxes.

**Tech Stack:** Astro (current stable), TypeScript, plain CSS, `@fontsource/big-shoulders-display`, `@fontsource/inter`, `@fortawesome/fontawesome-free`, Vitest, Playwright, pixelmatch, pngjs.

**Spec:** `docs/superpowers/specs/2026-11-27-today-ingredients-astro-design.md`

## Global Constraints

- Project root: `today-ingredients/` inside the session working folder. All paths below are relative to it.
- Figma reads go through the Figma MCP tools with `fileKey: CbkGfN36fc65J7AP7kwVAk` and `sessionId: 11184ab1-b18c-4b6a-9fb3-a68714657412`. Load `skill://figma/figma-design-to-code/SKILL.md` before any `get_design_context` call; pass `skillNames: "resource:figma-design-to-code"`, `clientFrameworks: "astro"`.
- Root scaling: `>= 1024px` → `html { font-size: calc(100vw / 120); }`; `< 1024px` → `html { font-size: 16px; }`. No cap above 1920. No horizontal scroll at any width.
- All design dimensions in rem = Figma px / 16. No px values for layout above 1024px except 1px hairlines.
- No React, no Tailwind. Reference code from Figma is React+Tailwind; translate to `.astro` + scoped CSS.
- No temporary `figma.com/api/mcp/asset` URLs anywhere in `src/` or `public/` (Task 11 greps for it).
- `data-annotations` text never appears in output HTML. `data-figma` attributes only in dev (`import.meta.env.DEV`).
- Tokens (exact): `--color-primary-green: #00620F`, `--color-action-hover: #00580E`, `--color-dark-green: #004E0C`, `--color-orange-normal: #F2A901`, `--color-orange-accent: #F28E01`, `--color-orange-light: #FEF6E6`, `--color-green-light: #E6EFE7`, `--color-title-light: #FAE18F`, `--color-white: #FFFFFF`. Add any further Figma variables found in Task 2 with their Figma names.
- Type: H1 Big Shoulders Display Black 900, 110px, line-height 1.1, letter-spacing -1.5px; H5 Big Shoulders Display Bold 700, 22px, lh 1.25; Button Inter Medium 500, 16px, lh 1.6, letter-spacing 1.5px, uppercase. Other styles from Task 2's `get_variable_defs`.
- Annotation list scope: built pages and shared components only.
- Enquiry form never sends a network request.
- Out of scope: `variation-*`, `today-ingredients-landing`, `Specs Section - Variation 1/2`, `Product Cards Grid`, `healthy-food-recipes`, `dump` page, hidden layers (e.g. Homepage `Portfolio` 2019:763, `Rectangle 32` 4068:2233).

## Figma node map

| Page | Frame | Sections (node id) |
|---|---|---|
| Homepage `/` | 2019:722 | header 2010:962 (transparent), Hero 2019:742, about us 4035:1795, Why Choose Us 4007:512, Product Highlights 4040:1842, Testimonials 4007:612, Enquiry 4119:2075, Footer 2010:722 |
| About Us `/about-us` | 4014:834 | header 4014:835, Hero 4014:850, Who We Are 4014:856, Vision/Mission 4014:866, floating image 4133:3030, Milestones 4014:884, Recognition 4014:946, footer-cta 4164:1967, Footer 4014:969 |
| Products `/products` | 4015:1286 | header 4015:1287, Archive Hero 4015:1302, Grid 4015:1315, Enquiry 4172:2684, Footer 4015:1414 |
| Product detail `/products/[slug]` | 4015:1469 | header 4015:1470, Detail Showcase 4015:1491, Specs (Variation 3) 4049:1889, Related 4015:1569, Enquiry 4172:2691, Footer 4015:1587 |
| OEM `/oem-breadcrumbs-solution` | 4030:1410 | header 4030:1411, Hero 4030:1431, OEM_Manufacturing 4030:1452, RD_Support 4030:1469, Texture_Scale 4030:1505, Comparison_Guide 4030:1584, Bulk_Logistics 4030:1573, Enquiry 4172:2677, Footer 4030:1632 |
| Hero-only | — | Articles 4263:2888, News & Activity 4263:2895, Gallery 4263:2916, Career 4263:2902, Contact Us 4263:2909 |
| Shared | — | header variants 2095:899, Footer 4011:2096, Products dropdown 4119:2060, Resources dropdown 4259:1499, Menu Item 101:66, Button set 104:109, Arrow Button 4068:2211, underlined button 4119:2054, badge 4099:2058, Forms 4172:2346 & 4259:1581, Product Additional Information 4159:1780 |
| Mobile refs | — | About Us banner 4259:1396, OEM banner 4259:1455 |

## Review Focus

1. Viewport exactly 1024 and 1023: layout must switch cleanly with no overlap or horizontal scroll → Task 10 test `breakpoint edges have no horizontal overflow`.
2. Viewport wider than 1920 (2560): everything keeps scaling, wave dividers still span full width with no gap → Task 10 test `2560 keeps proportions and full-bleed dividers`.
3. Enquiry form: clicking Next with empty required fields must not advance; pressing Enter in a field must not submit/reload → Task 3 tests `next blocked when required empty`, `enter does not reload`.
4. Unknown product slug: `/products/does-not-exist` must 404, not render an empty template → Task 7 test `unknown slug 404s` (static build emits only the 5 slugs).
5. Keyboard navigation: dropdowns and carousel arrows reachable and operable by Tab/Enter/Escape → Task 3 test `dropdown opens on focus/enter and closes on escape`, Task 5 test `carousel arrows work by keyboard`.

---

### Task 1: Scaffold, tokens, scaling, verification harness

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/lib/figma.ts`, `src/pages/index.astro` (placeholder), `scripts/verify/geometry.ts`, `scripts/verify/geometry.test.ts`, `scripts/verify/page-geometry.spec.ts`, `scripts/verify/pixel-diff.ts`, `playwright.config.ts`, `vitest.config.ts`

**Interfaces:**
- Produces:
  - `fig(id: string): Record<string, string>` in `src/lib/figma.ts` → `{ 'data-figma': id }` when `import.meta.env.DEV`, else `{}`. Use as `<div {...fig('2019:742')}>`.
  - `type Box = { x: number; y: number; width: number; height: number }`
  - `scaleBox(box: Box, viewportWidth: number): Box` → multiplies all fields by `viewportWidth / 1920`.
  - `compareBox(actual: Box, expected: Box, tolerancePx = 2): { ok: boolean; dx: number; dy: number; dw: number; dh: number }`
  - `absoluteBoxes(metadataXml: string, frameId: string): Record<string, Box>` → parses Figma `get_metadata` XML, accumulates parent offsets so every node's box is relative to the page frame's top-left.
  - Fixture format `verification/figma-boxes/<page>.json`: `{ frameId: string, boxes: Record<nodeId, Box> }`.
  - `BaseLayout.astro` props: `{ title: string; description?: string; headerVariant: 'dark' | 'transparent' }` (header slot wired in Task 3; render `<slot />` now).
  - Playwright spec reads env `PAGE_PATH` and `PAGE_KEY`; for each `[data-figma]` in the page whose id is in the fixture, asserts `compareBox(...).ok`, and writes failures to `verification/<PAGE_KEY>/geometry.json`.
  - `pixelDiff(actualPng: string, expectedPng: string, outPng: string): { mismatchPct: number }`.

- [ ] **Step 1:** `npm create astro@latest today-ingredients -- --template minimal --typescript strict --no-install --no-git`, then `npm i @fontsource/big-shoulders-display @fontsource/inter @fortawesome/fontawesome-free` and `npm i -D vitest @playwright/test pixelmatch pngjs fast-xml-parser`, `npx playwright install chromium`. `git init`.
- [ ] **Step 2: Write failing tests** in `scripts/verify/geometry.test.ts`:

```ts
test('scaleBox halves at 960', () =>
  expect(scaleBox({x:100,y:200,width:300,height:40}, 960)).toEqual({x:50,y:100,width:150,height:20}));
test('compareBox passes within 2px', () =>
  expect(compareBox({x:101,y:198,width:300,height:41},{x:100,y:200,width:300,height:40}).ok).toBe(true));
test('compareBox fails beyond 2px', () =>
  expect(compareBox({x:103,y:200,width:300,height:40},{x:100,y:200,width:300,height:40}).ok).toBe(false));
test('absoluteBoxes accumulates parent offsets', () => {
  const xml = `<frame id="1:1" x="0" y="0" width="1920" height="900"><frame id="1:2" x="0" y="133" width="1920" height="600"><text id="1:3" x="10" y="20" width="50" height="10"/></frame></frame>`;
  expect(absoluteBoxes(xml, '1:1')['1:3']).toEqual({x:10,y:153,width:50,height:10});
});
```

- [ ] **Step 3:** `npx vitest run scripts/verify` → FAIL (functions not defined).
- [ ] **Step 4:** Implement `scripts/verify/geometry.ts` (use `fast-xml-parser`, attribute mode; the frame itself is origin 0,0 regardless of its canvas x/y).
- [ ] **Step 5:** `npx vitest run scripts/verify` → 4 PASS.
- [ ] **Step 6:** Write `tokens.css` (Global Constraints tokens + type scale as custom properties), `global.css` (fontsource imports, reset, the two `html` font-size rules, `body { overflow-x: clip; }`), `BaseLayout.astro`, `figma.ts`, `playwright.config.ts` (webServer `npm run dev`, chromium, `viewport: { width: 1920, height: 1080 }`), page-geometry spec, `pixel-diff.ts`. Add npm scripts: `test:unit` = vitest, `verify:page` = playwright spec.
- [ ] **Step 7:** `npm run build` → completes with no errors. Open `/` in dev at 1920 and 1024 in the browser pane; `getComputedStyle(document.documentElement).fontSize` = `16px` and `8.53333px` respectively.
- [ ] **Step 8:** Commit `chore: scaffold astro site with scaling and verify harness`.

### Task 2: Figma extraction — references, assets, boxes, annotations

**Files:**
- Create: `figma-ref/<page>/<nodeId>.tsx` (raw `get_design_context` output, one per section; reference only, not imported), `public/images/<page>/*.{png,jpg,svg}`, `verification/figma-boxes/<page>.json`, `verification/<page>/figma.png`, `docs/annotations.md`, `src/styles/tokens.css` (extend)

**Interfaces:**
- Consumes: `absoluteBoxes` (Task 1).
- Produces:
  - Page keys used everywhere: `home`, `about`, `products`, `product-detail`, `oem`, `articles`, `news-activity`, `gallery`, `career`, `contact-us`, `shared`.
  - `figma-ref/<page>/<nodeId>.tsx` with asset constants rewritten to `/images/<page>/<name>.<ext>`.
  - `docs/annotations.md` table columns: `Page | Section | Node id | Layer text | Annotation | Status | Notes`. Status starts `pending`; Tasks 4–9 set `implemented` / `partial` / `not implemented`.

- [ ] **Step 1:** For every section node in the node map (and every shared node), call `get_design_context`. If the response is flagged sparse, call it on visible child nodes in one parallel batch. Save each response to `figma-ref/`.
- [ ] **Step 2:** Download each asset URL with `curl -fL -o public/images/<page>/<descriptive-name>.<ext> <url>`; rewrite the constant in the saved ref. Same asset hash used on multiple pages → one copy in `public/images/shared/`.
- [ ] **Step 3:** For each page frame, call `get_metadata` on the frame id; save XML to `verification/figma-boxes/<page>.xml`; generate `<page>.json` via a small `scripts/verify/build-boxes.ts` that calls `absoluteBoxes`.
- [ ] **Step 4:** `get_screenshot` each page frame with `maxDimension` = frame height (full 1920 width); save as `verification/<page>/figma.png`.
- [ ] **Step 5:** `get_variable_defs` on each page frame; add any missing tokens to `tokens.css` under their Figma names (kebab-cased).
- [ ] **Step 6:** Extract every `data-annotations` value from the saved refs into `docs/annotations.md` (status `pending`). Known Homepage hero entries: badge 4102:2061 "make this appear fade in slightly delayed"; H1 2019:746 "apply this animation: https://reactbits.dev/text-animations/fold-text"; button group 2019:749 "button appear one by one".
- [ ] **Step 7: Verify:** `grep -r "figma.com/api/mcp/asset" figma-ref public` → no output. `find public/images -size 0` → no output. Every `.json` fixture has > 0 boxes.
- [ ] **Step 8:** Commit `chore: extract figma references, assets, boxes, annotations`.

### Task 3: Shared components and interaction scripts

**Files:**
- Create: `src/components/Header.astro`, `src/components/NavDropdown.astro`, `src/components/MobileMenu.astro`, `src/components/Footer.astro`, `src/components/Button.astro`, `src/components/Badge.astro`, `src/components/SectionDivider.astro`, `src/components/EnquirySection.astro`, `src/components/FooterCta.astro`, `src/components/PageHero.astro`, `src/scripts/enquiry-form.ts`, `src/scripts/reveal.ts`, `src/scripts/fold-text.ts`, `src/data/nav.ts`, `tests/e2e/shared.spec.ts`
- Modify: `src/layouts/BaseLayout.astro` (render Header + Footer)

**Interfaces:**
- Consumes: `fig()`, `BaseLayout` (Task 1); refs and assets (Task 2).
- Produces:
  - `Button.astro` props `{ href?: string; variant: 'primary' | 'secondary' | 'outline' | 'underlined'; icon?: 'arrow-right' | 'envelope' | 'file'; disabled?: boolean; type?: 'button' | 'submit' }` — states Default/Hover/Pressed/Disabled per 104:109 (primary drop-shadow `4px 4px 0 #F28E01`, secondary `#F2A901` with `4px 4px 0 #004E0C`, radius 60px, padding 10px 20px, gap 15px).
  - `Badge.astro` props `{ text: string; tone?: 'green' | 'orange' }`.
  - `SectionDivider.astro` props `{ src: string; height: number /* figma px */; flip?: boolean }` — uses exported SVG, full-bleed.
  - `PageHero.astro` props `{ title: string; image: string; figmaId: string; children slot for subtitle }` — 600px-tall inner-page hero (4263:* frames, 4014:850).
  - `EnquirySection.astro` props `{ figmaId: string }`.
  - `nav.ts`: `export const products: {slug, name}[]` (5 items, in dropdown order: UK, Harder, Medium Hard, Japanese Medium, Japanese Style) and `export const resources: {href, label}[]` (Articles, News & Activity, Gallery, Career).
  - `reveal.ts`: elements with `data-reveal="fade" | "stagger"` and optional `data-reveal-delay="<ms>"` animate in on IntersectionObserver; respects `prefers-reduced-motion`.
  - `foldText(el: HTMLElement): void` in `fold-text.ts`; elements `data-fold-text` auto-init.

- [ ] **Step 1: Write failing e2e tests** in `tests/e2e/shared.spec.ts` (run against `/` and `/about-us` at 1920 unless noted):
  - `header is transparent on home and dark on about`: computed background of `header` on `/` has alpha 0; on `/about-us` is not transparent.
  - `dropdown opens on focus/enter and closes on escape`: Tab to "Products", press Enter → 5 links visible with texts from `nav.ts`; Escape → hidden.
  - `next blocked when required empty`: click "Next" in enquiry form → step 1 still visible, Full Name has `aria-invalid="true"`.
  - `enter does not reload`: type in Full Name, press Enter → no navigation event, no request fired (`page.on('request')` counts only same-origin assets).
  - `form completes without network`: fill step 1, Next, fill step 2, submit → success message visible, zero non-GET requests.
  - `mobile menu at 375`: viewport 375×812, hamburger visible, desktop nav hidden; open → all nav items visible.
- [ ] **Step 2:** `npx playwright test tests/e2e/shared.spec.ts` → FAIL.
- [ ] **Step 3:** Implement components from `figma-ref/shared/*` and section refs. Header: Dark = 2095:899 `Background=Dark`, Transparent = `Background=Transparent`, absolute over hero on home. Dropdown panels per 4119:2060 / 4259:1499. Footer per 4011:2096 (links: Quick Links → routes; Products → `/products/<slug>`; Terms & Conditions, Services → `#`). Enquiry form: step 1 fields Full Name*, Email Address*, Phone Number*, Company Name, Business Type (select), Country (select), Company Address; step 2 fields from whichever Form frame (4172:2346 / 4259:1581) shows step 2 — if none, step 2 = message textarea + submit, logged as mismatch in Task 11. Add `fig()` to every element that maps to a Figma node.
- [ ] **Step 4:** `npx playwright test tests/e2e/shared.spec.ts` → 6 PASS.
- [ ] **Step 5:** Commit `feat: shared header, footer, buttons, enquiry form, reveal scripts`.

### Task 4: Homepage

**Files:**
- Create: `src/pages/index.astro`, `src/components/home/Hero.astro`, `src/components/home/AboutIntro.astro`, `src/components/home/WhyChooseUs.astro`, `src/components/home/ProductHighlights.astro`, `src/components/home/Testimonials.astro`, `src/scripts/carousel.ts`, `tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: shared components (Task 3); `products` list (Task 3 `nav.ts`) for highlight cards; refs `figma-ref/home/*`.
- Produces: `initCarousel(root: HTMLElement): void` in `carousel.ts` — root has `[data-carousel-track]`, `[data-carousel-prev]`, `[data-carousel-next]`; buttons are `<button>`; scrolls by one card; disables arrow at ends.

- [ ] **Step 1: Write failing tests** in `tests/e2e/home.spec.ts`:
  - `geometry gate`: run page-geometry spec with `PAGE_PATH=/`, `PAGE_KEY=home` → zero failures.
  - `carousel arrows work by keyboard`: focus product-highlights next arrow, press Enter → track `scrollLeft` increases.
  - `annotations applied`: H1 2019:746 has `data-fold-text`; badge 4102:2061 has `data-reveal="fade"` with delay > 0; button group 2019:749 has `data-reveal="stagger"`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Build sections from refs (positions converted to flex/grid where the ref's absolute layout is a normal flow; keep absolute for decorative overlaps such as the breadcrumb piles at 4131:3009, 4021:7760, 4025:1341). Implement every other homepage annotation found in Task 2; update `docs/annotations.md` statuses.
- [ ] **Step 4:** Run → PASS. Also `npx tsx scripts/verify/pixel-diff.ts home` writes `verification/home/diff.png`; review it in the browser pane and fix visible drift.
- [ ] **Step 5:** Commit `feat: homepage`.

### Task 5: About Us page

**Files:**
- Create: `src/pages/about-us.astro`, `src/components/about/{WhoWeAre,VisionMission,Milestones,Recognition}.astro`, `tests/e2e/about.spec.ts`

**Interfaces:**
- Consumes: `PageHero`, `FooterCta`, `Badge`, `SectionDivider` (Task 3).

- [ ] **Step 1: Write failing tests:** `geometry gate` (`PAGE_PATH=/about-us`, `PAGE_KEY=about`) → zero failures; `milestones list has 7 entries` with years `1989, 1990s, 2000s, 2010s, ISO 22000, Halal JAKIM, Today` in order.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Build from `figma-ref/about/*`; floating brown-sugar image 4133:3030 overlaps Who We Are/Vision boundary at x=-115 (partly off-canvas, clip at viewport). Apply About annotations; update `docs/annotations.md`.
- [ ] **Step 4:** Run → PASS; pixel diff reviewed.
- [ ] **Step 5:** Commit `feat: about us page`.

### Task 6: OEM page

**Files:**
- Create: `src/pages/oem-breadcrumbs-solution.astro`, `src/components/oem/{OemHero,OemManufacturing,RdSupport,TextureScale,ComparisonGuide,BulkLogistics}.astro`, `src/scripts/tabs.ts`, `tests/e2e/oem.spec.ts`

**Interfaces:**
- Produces: `initTabs(root: HTMLElement): void` in `tabs.ts` — `role="tablist"` / `role="tab"` / `role="tabpanel"`, arrow-key navigation. Reused by Task 7.

- [ ] **Step 1: Write failing tests:** `geometry gate` (`/oem-breadcrumbs-solution`, `oem`); `texture scale tabs switch` — 4 tabs "By Texture Scale", "By Colour Profile", "By Cooking Application", plus a 4th tab whose label is copied exactly from the Texture_Scale ref; clicking a tab with designed content shows its panel; tabs without designed content follow the rule in Step 3; `comparison table has header Requirement / Recommended Direction / Best For`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Build from refs. Tabs with no designed panel content: keep the tab, show the first tab's layout with no invented copy only if Figma has content; otherwise render the tab disabled (`aria-disabled="true"`) and log in mismatches. RD_Support process steps row extends past the viewport in Figma (third card cut at right edge): reproduce as horizontally scrollable row. Update `docs/annotations.md`.
- [ ] **Step 4:** Run → PASS; pixel diff reviewed.
- [ ] **Step 5:** Commit `feat: oem page`.

### Task 7: Products archive, product data, product detail

**Files:**
- Create: `src/content.config.ts`, `src/content/products/{uk-breadcrumbs,harder-breadcrumbs,medium-hard-breadcrumbs,japanese-medium-breadcrumbs,japanese-style-breadcrumbs}.json`, `src/pages/products/index.astro`, `src/pages/products/[slug].astro`, `src/components/products/{ProductCard,ProductGallery,SpecsTabs,RelatedProducts}.astro`, `tests/e2e/products.spec.ts`
- Modify: `src/data/nav.ts` (derive from collection or keep slugs identical)

**Interfaces:**
- Consumes: `initTabs` (Task 6), `EnquirySection`, `PageHero`-style archive hero.
- Produces: collection `products` schema `{ name: string; order: number; cardDescription: string; tagline?: string; intro?: string[]; images: { card: string; gallery?: string[] }; specs?: { tab: string; heading: string; body: string[]; image?: string }[] }`. Slugs exactly as filenames above.

- [ ] **Step 1: Write failing tests:**
  - `archive geometry gate` (`/products`, `products`) and `detail geometry gate` (`/products/japanese-medium-breadcrumbs`, `product-detail`) → zero failures.
  - `archive lists 5 cards in order` UK, Harder, Medium Hard, Japanese Medium, Japanese Style Breadcrumbs (Panko); each "Product Details" link goes to its slug.
  - `related section excludes current product` on Japanese Medium → 4 cards, none named Japanese Medium.
  - `unknown slug 404s`: `/products/does-not-exist` returns 404.
  - `non-sample products have no invented copy`: `/products/uk-breadcrumbs` spec section shows only tabs whose `specs` entries exist.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Fill Japanese Medium from `figma-ref/product-detail/*` (and `Product Additional Information` 4159:1780 for tab content). Other four: name, card description, card image only, plus any content found in 4159:1780 for them. `getStaticPaths` from the collection. Update `docs/annotations.md`.
- [ ] **Step 4:** Run → PASS; pixel diff reviewed for both frames.
- [ ] **Step 5:** Commit `feat: products archive and detail pages`.

### Task 8: Hero-only pages

**Files:**
- Create: `src/pages/{articles,news-activity,gallery,career,contact-us}.astro`, `tests/e2e/hero-pages.spec.ts`

**Interfaces:**
- Consumes: `PageHero`, `EnquirySection` (contact-us only), `BaseLayout` header `dark`.

- [ ] **Step 1: Write failing tests:** for each of the 5 routes, hero geometry vs its 4263:* fixture (fixture page keys `articles`, `news-activity`, `gallery`, `career`, `contact-us`; header and footer checked against shared fixture) → zero failures; `contact-us has enquiry form`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Build pages: header, hero, (contact-us: EnquirySection), footer. No placeholder body copy.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: hero-only pages`.

### Task 9: Remaining annotations sweep

**Files:**
- Modify: any component named in a `pending` row of `docs/annotations.md`; `src/scripts/*`

- [ ] **Step 1:** List rows still `pending`. For each, implement it or set `not implemented` with the reason (e.g. needs backend, needs content that does not exist).
- [ ] **Step 2: Test:** add one assertion per implemented behavioural annotation to the owning page spec (attribute present / element visible after scroll). Run full e2e → PASS.
- [ ] **Step 3: Verify:** `grep -c pending docs/annotations.md` → 0. `npm run build && grep -r "data-annotations\|data-figma" dist` → no output.
- [ ] **Step 4:** Commit `feat: implement remaining design annotations`.

### Task 10: Mobile layouts (< 1024px) and breakpoint edges

**Files:**
- Modify: component `<style>` blocks (add `@media (max-width: 1023.98px)` rules)
- Create: `tests/e2e/responsive.spec.ts`

- [ ] **Step 1: Write failing tests** across all 10 routes (+ one product detail):
  - `breakpoint edges have no horizontal overflow`: at widths 1024, 1023, 768, 375 → `document.documentElement.scrollWidth <= clientWidth`.
  - `2560 keeps proportions and full-bleed dividers`: at 2560 the homepage geometry gate passes with `scaleBox(.., 2560)`; every `SectionDivider` rendered width = viewport width.
  - `mobile text readable`: at 375 no visible text element has computed font-size < 12px.
  - `mobile hero matches banner refs`: `/about-us` and `/oem-breadcrumbs-solution` at 600px width — hero heights within 2px of 749 and 899 respectively (frames 4259:1396, 4259:1455).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Add mobile rules: single column, cards stacked, carousels swipeable, tables horizontally scrollable, hero per mobile banner refs.
- [ ] **Step 4:** Run → PASS. Screenshot each route at 375 in the browser pane and check by eye.
- [ ] **Step 5:** Commit `feat: mobile layouts`.

### Task 11: Mismatch report and final verification

**Files:**
- Create: `docs/mismatches.md`, `README.md` (how to run dev, build, `test:unit`, e2e, verify)

- [ ] **Step 1:** Write `docs/mismatches.md` grouped by page: `What Figma shows | What the build does | Reason (cannot reproduce / no design / builder's call) | Measured offset if geometry`. Must include: all mobile layouts; 5 hero-only pages; non-sample product detail gaps; form step 2 (if undesigned) and no submission; noise texture fidelity; fold-text fidelity vs reactbits; dead links Terms & Conditions / Services; disabled OEM tabs; every geometry element logged as over 2px; any asset that failed to export.
- [ ] **Step 2: Full verification:**
  - `npm run test:unit` → all pass.
  - `npx playwright test` → all pass.
  - `npm run build` → no errors.
  - `grep -r "figma.com/api/mcp/asset" src public dist` → no output.
- [ ] **Step 3:** Commit `docs: annotations and mismatch reports`.
