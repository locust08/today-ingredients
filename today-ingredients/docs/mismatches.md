# Mismatches — Figma vs. the Astro build

Figma file `CbkGfN36fc65J7AP7kwVAk`, page "V1 - New". This lists everything the build does not reproduce exactly. It also lists every place the builder had to invent something the design does not show.

**Reason codes**
- **Cannot reproduce**: the design has it, but it could not be built or exported exactly.
- **No design**: nothing exists in Figma to follow.
- **Builder's call**: a decision made where the design is silent or ambiguous.

**How desktop was verified (1920px)**
- *Geometry*: every tagged element is within 2px of its Figma box. Checked 52 nodes on Home, 36 on About, 53 on OEM, 11 on Products, 18 on Product detail, 7 in the header and 38 in the footer. All passed.
- *Pixel difference* against the Figma page renders: Home 1.47%, About 1.25%, OEM 1.50%, Products 1.23%, Product detail 1.00%. The remaining difference is font antialiasing and the noise texture.
- *Other widths*: Home geometry also passes at 1440 (2px) and 2560 (3px).

## All pages

| What Figma shows | What the build does | Reason |
|---|---|---|
| Static design. | Content comes from EmDash CMS (products, testimonials, OEM tabs, posts). Empty CMS fields fall back to the design content, so the geometry checks still apply. | Meeting: CMS so images can be changed later |
| Desktop frames only (1920px). No tablet or phone layouts, apart from two mobile hero banners. | From 1024px up, everything scales proportionally from 1920. Below 1024px, all layouts stack in a single column (builder-designed). Heroes follow the two Figma mobile banners. | No design |
| "noise light bg" and "Noise green bg" NOISE effects (radius 4). | Tiled noise textures generated to match the measured render colours: cream averages rgb(254,239,205), green averages rgb(0,51,8). Waves on these sections are masked with the exported SVG so they carry the same texture. | Cannot reproduce: Figma's noise algorithm is not available; this is a statistical match. |
| Header Menu Item hover state (101:66): green underlined text. | Built as designed. On the dark header, green (#00620F) text on #002205 has low contrast. | Builder's call (followed the design) |
| Products and Resources dropdowns (4119:2060, 4259:1499) are shown standalone. | They open on hover, click, Enter or Space, and close on Escape or click outside. The panel position under the menu item is not specified in Figma. | Builder's call |
| Products dropdown label "Japanese MEdium Breadcrumbs" (typo). | Shown as "Japanese Medium Breadcrumbs". | Builder's call |
| Footer: social icons, "Terms & Conditions", "Services". | They link to `#`. No URLs or pages exist. | No design |
| Mobile navigation | Hamburger button with a slide-down panel, using native `<details>` for the Products and Resources submenus. | No design |
| Button labels | Browsers add letter-spacing after the last letter; Figma does not. Compensated with a negative right margin so widths match. | Builder's call |
| Text line heights | Figma rounds every line box to whole pixels (16 × 1.6 → 26px). The CSS uses the rounded pixel values so element heights match. | Builder's call |

## Enquiry form (shared, 4172:2346)

| What Figma shows | What the build does | Reason |
|---|---|---|
| Step 1 and Step 2 layouts. No submission target. | Works client-side only. Next validates Full Name, Email and Phone. Submit shows a "Thank you" message and **sends nothing**. | No design (no backend) |
| Business Type and Country dropdowns with placeholder text only. | Option lists are invented: 6 business types and 13 countries. | No design |
| Annotation: "Destination Address" text field appears for Export / Distribution. | Field added. Figma has no drawing of it, so it uses the standard field style. | No design |
| Privacy checkbox | Made required before submitting. | Builder's call |
| Success state | "Thank you for your enquiry" panel. | No design |
| Validation errors | Red underline on invalid fields. | No design |

## Homepage (2019:722)

| What Figma shows | What the build does | Reason |
|---|---|---|
| Hero background image (4035:1794). The fill is not returned by the Figma API. | Uses a render of that rectangle (fill only, exact). | Cannot reproduce: no direct export of the fill |
| "Consistent performance in production" card (4040:1838): photo fill with a gradient. The fill is not returned by the API. | The card is a Figma render with **its text baked into the image**. The HTML text is kept only for screen readers. At sizes above 1920 the image text is slightly soft. | Cannot reproduce: the photo could not be exported without editing the Figma file |
| H1 animation: reactbits.dev "fold-text" (React). | Re-created in plain JS/CSS: letters unfold from rotateX(-90°), staggered. The timing and easing are an approximation of the reactbits component. | Cannot reproduce exactly (React component; no React used) |
| Hero buttons: the OEM Service arrow is the Inter "→" glyph; View Products uses the Font Awesome arrow. | Both use the Font Awesome arrow-right. Button widths still pass the 2px check. | Builder's call |
| Hidden layers: "Portfolio" section (2019:763) and "Rectangle 32" (4068:2233). | Not built. | Out of scope (hidden) |
| Testimonials: one testimonial; the annotation asks for an autoplay slider. | The slider autoplays every 6s, but only one testimonial exists, so nothing rotates yet. | No design (content) |
| Product carousel arrows (both shown enabled). | Arrows wrap around at the ends instead of disabling. | Builder's call |
| Scroll indicator line (2019:754, 1×60). | Not built: it has no visible fill in the export. | Cannot reproduce |

## About Us (4014:834)

| What Figma shows | What the build does | Reason |
|---|---|---|
| "Mobile Banner - About Us" (4259:1396) | This frame actually contains the **Products archive** text ("Explore Our Breadcrumbs Range"). Its layout is applied to all mobile heroes; its text is not used on About. | Design inconsistency |
| Milestones left column ("side", sticky). | `position: sticky` inside the section, as in Figma. | Builder's call |
| Milestone years and titles use Google Sans Flex. | Self-hosted from @fontsource/google-sans-flex. | — |

## Products archive (4015:1286)

| What Figma shows | What the build does | Reason |
|---|---|---|
| The "Japanese Medium" card layer is named "Grid Cell - Tempura Flour". | Treated as Japanese Medium Breadcrumbs (matches its visible text and image). | Design inconsistency |

## Product detail (4015:1469)

| What Figma shows | What the build does | Reason |
|---|---|---|
| Only Japanese Medium Breadcrumbs is designed. | All 5 products use its full structure (meeting 24 Nov): gallery, intro and 4 spec tabs. The other four use **placeholder** copy reworded from their archive text and design images reused as placeholders, editable in the CMS. | No design (content) |
| "Explore Other Coatings" has no card image for Japanese Medium (it is the current product in Figma). | On other products' pages, the Japanese Medium card uses the homepage highlight image. | No design |
| Thumbnails under the main image. | Clicking a thumbnail swaps the main image; double-click restores it. Not specified in Figma. | Builder's call |
| Spec tabs: 4 variants (4159:1780). | Built as accessible tabs with arrow-key support. | — |
| `/products/<unknown>` | Returns 404 (only the 5 slugs are built). | — |

## OEM Breadcrumbs Solution (4030:1410)

| What Figma shows | What the build does | Reason |
|---|---|---|
| Texture Scale tabs: only "By Texture Scale" has content. | All four tabs work and come from the CMS (`oem_guides`). The other three reuse the designed panel layout with **placeholder** copy and reused images until the client content and generated images are added. Cards lift on hover. | No design (content) |
| Badge text "Referrence Table" (typo). | Kept verbatim. | Followed the design |
| R&D steps row extends past the right edge (4 cards, 994px window). | Horizontally scrollable row, as in Figma. | — |
| Mobile hero (4259:1455) is 899px tall at 600px wide. | Measures about 910px: the browser wraps Inter text one line differently. | Cannot reproduce (text wrapping) |

## Articles, News & Activity, Gallery, Career, Contact Us

| What Figma shows | What the build does | Reason |
|---|---|---|
| Hero only (4263:2888, 2895, 2916, 2902, 2909). No page body. | Articles and News & Activity: hero, then a CMS post listing (newest as a featured card, then a 3-column grid) and post detail pages. The meeting's "jitrapadu" reference layout could not be found, so this layout is the builder's. Gallery and Career: hero, then an empty 80px cream band. | No design |
| Contact Us hero only. | Hero followed by the shared enquiry section (builder's choice of body). | Builder's call |
| Hero frames have no child layer data in the Figma metadata. | The geometry check covers the hero box, the title box and the header only. | Cannot verify more |

## Mobile (below 1024px)

| What Figma shows | What the build does | Reason |
|---|---|---|
| Nothing except the two hero banners. | Single-column stacks. Carousels and the R&D steps become swipeable. The comparison table scrolls sideways. OEM tabs scroll sideways (per the annotation). Decorative rotated images are simplified. | No design |
| Products mobile banner is 749px tall at 600px. | Measures about 720px (one fewer wrapped line of Inter). | Cannot reproduce (text wrapping) |

## Out of scope (by agreement)

These were not built and not swept for annotations:
- Draft frames: `variation-*`, `today-ingredients-landing`, `Specs Section - Variation 1/2`, `Product Cards Grid`, `healthy-food-recipes`.
- The `dump` page.
- Hidden layers.
