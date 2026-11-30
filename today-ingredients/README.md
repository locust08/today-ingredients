# Today Ingredients — website

An Astro static site built from the Figma design "Today Ingredients" (file `CbkGfN36fc65J7AP7kwVAk`, page "V1 - New").

- `docs/annotations.md` lists every Dev Mode annotation in the design and how each one was implemented.
- `docs/mismatches.md` lists everything that differs from Figma, or that Figma does not cover.

## Run

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/
```

## Pages

| Route | Figma frame |
|---|---|
| `/` | Homepage 2019:722 |
| `/about-us` | About Us 4014:834 |
| `/products` | Products Archive 4015:1286 |
| `/products/<slug>` (5 products) | product-detail 4015:1469 |
| `/oem-breadcrumbs-solution` | oem-page 4030:1410 |
| `/articles`, `/news-activity`, `/gallery`, `/career`, `/contact-us` | Hero_Section frames 4263:* |

## How scaling works

- **1024px and wider:** `html { font-size: calc(var(--vw) * 100 / 120) }`, so `1rem` is 16px at a 1920px viewport. `--vw` is set from `clientWidth`, so the scrollbar is excluded.
- **Units:** CSS is written in Figma pixels. `postcss-pxtorem` converts them to rem at build time, so the whole page scales from the 1920 design. Inline `style` sizes do not go through PostCSS, so they must be written in rem by hand.
- **Below 1024px:** the root size is 16px and each component's `@media (max-width: 1023.98px)` rules stack the layout.

## Project layout

- `src/components/`: shared parts (Header, Footer, Button, Badge, EnquirySection, EnquiryForm, FooterCta, PageHero, WaveMask) and page sections in `home/`, `about/`, `oem/` and `products/`.
- `src/data/`: navigation and product data.
- `src/scripts/`: reveal and fold-text animations, the product carousel and shared mouse drag-to-scroll helper (`drag-scroll.ts`, also used by the OEM R&D steps), the testimonial marquee, tabs, and the enquiry form logic. All plain TypeScript, no framework.
- `src/styles/`: design tokens from the Figma variables, global styles and fonts.
- `public/images/`: assets exported from Figma.
- `figma-ref/`: raw Figma reference code, one file per section. Used for reference only; it is not imported.

## Tests and design checks

```sh
npm run test:unit                       # geometry helpers (Vitest)
npx playwright test                     # e2e: behaviour, annotations, 2px geometry gate, responsive
npx tsx scripts/verify/pixel-diff.ts home   # screenshot diff against the Figma render (dev server running)
```

- **Geometry fixtures:** `verification/figma-boxes/*.json` are generated from Figma metadata by `npx tsx scripts/verify/build-boxes.ts`.
- **Dev-only tags:** in dev builds, elements carry `data-figma="<node id>"`, and the geometry check compares their boxes with Figma's within 2px. Production HTML has no such attributes.
- **Ignored output:** Figma renders and diff images go to `verification/<page>/` and are git-ignored.

## Not connected

- **Enquiry form:** it validates input and shows a thank-you message but sends nothing. Connect it to a form service or API before launch.
- **Placeholder links:** the social links, "Terms & Conditions" and "Services" point to `#`.
