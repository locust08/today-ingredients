# Today Ingredients — website

An Astro 7 + [EmDash](https://emdashcms.com) CMS site on Cloudflare Workers (D1 database, R2 media), built from the Figma design "Today Ingredients" (file `CbkGfN36fc65J7AP7kwVAk`, page "V1 - New"). All pages are server-rendered.

- `docs/annotations.md` lists every Dev Mode annotation in the design and how each one was implemented.
- `docs/mismatches.md` lists everything that differs from Figma, or that Figma does not cover.

## Run

```sh
npm install
cp .env.example .dev.vars   # then set EMDASH_ENCRYPTION_KEY (openssl rand -base64 32)
npm run dev                 # http://localhost:4321, CMS admin at /_emdash/admin
npm run build               # Worker + assets in dist/
```

First run on an empty local database:

1. Open http://localhost:4321/_emdash/api/setup/dev-bypass?redirect=/_emdash/admin. This applies `seed/seed.json` and signs you in.
2. Upload the seed images (workerd cannot read local files while seeding): `npm run cms:sync`.

Reset the local database: stop the server, delete `.wrangler/state`, repeat the steps above.

## CMS

| Collection | Used on | Notes |
|---|---|---|
| `products` | Homepage highlights, `/products`, `/products/<slug>` | Header and footer product links stay in `src/data/nav.ts`. Name, order, tagline, card texts, detail intro, main image, thumbnails, spec tabs, card images |
| `testimonials` | Homepage testimonials marquee | Quote, name, role, company, order |
| `oem_guides` | OEM "Find the Right Breadcrumb" tabs | Tab label, panel heading, cards |
| `posts` | `/articles`, `/news-activity` and their `/<slug>` pages | `kind` = article or news. Drafts are not shown |

- **Defaults:** `src/data/*.ts` hold the design content. They generate the seed (`npm run seed:build`) and fill any CMS field left empty, so layered Figma images stay until an editor uploads a replacement (`src/lib/cms.ts`).
- **Content sources:** copy from the client copywriting doc ("CC - Today Ingredients Sdn Bhd"), photos from the Drive "PRODUCT PHOTO" folder, resized into `public/images/photos/`.
- **Images:** use the media library at `/_emdash/admin`. Uploaded images are served from R2 at `/_emdash/api/media/file/...`.

## Deploy (Cloudflare, account "Eason CF Main")

Not deployed yet. One-time setup, then deploy:

```sh
npx wrangler d1 create today-ingredients
npx wrangler r2 bucket create today-ingredients-media
npx wrangler secret put EMDASH_ENCRYPTION_KEY
npm run deploy
```

Then sign in to `/_emdash/admin`, and run `EMDASH_TOKEN=... npm run cms:sync -- --base https://<site>` to upload the seed images.

## Pages

| Route | Figma frame |
|---|---|
| `/` | Homepage 2019:722 |
| `/about-us` | About Us 4014:834 |
| `/products` | Products Archive 4015:1286 |
| `/products/<slug>` (5 products) | product-detail 4015:1469 |
| `/articles/<slug>`, `/news-activity/<slug>` | No design (CMS posts) |
| `/oem-breadcrumbs-solution` | oem-page 4030:1410 |
| `/articles`, `/news-activity`, `/gallery`, `/career`, `/contact-us` | Hero_Section frames 4263:* |

## How scaling works

- **1024px and wider:** `html { font-size: calc(var(--vw) * 100 / 120) }`, so `1rem` is 16px at a 1920px viewport. `--vw` is set from `clientWidth`, so the scrollbar is excluded.
- **Units:** CSS is written in Figma pixels. `postcss-pxtorem` converts them to rem at build time, so the whole page scales from the 1920 design. Inline `style` sizes do not go through PostCSS, so they must be written in rem by hand.
- **Below 1024px:** the root size is 16px and each component's `@media (max-width: 1023.98px)` rules stack the layout.

## Project layout

- `src/components/`: shared parts (Header, Footer, Button, Badge, EnquirySection, EnquiryForm, FooterCta, PageHero, WaveMask) and page sections in `home/`, `about/`, `oem/` and `products/`.
- `src/data/`: navigation and default content (products, testimonials, OEM tabs).
- `src/lib/cms.ts`: EmDash queries, merged over the defaults.
- `seed/seed.json`: generated EmDash schema + content (`scripts/cms/build-seed.ts`).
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
- **Resources pages:** Gallery and Career are still hero only (open question from the meeting).
- **Placeholder links:** the social links, "Terms & Conditions" and "Services" point to `#`.
