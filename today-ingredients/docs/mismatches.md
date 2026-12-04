# Mismatches — Figma vs. the Astro build

Figma file `CbkGfN36fc65J7AP7kwVAk`, page "V1 - New". This lists everything the build does not reproduce exactly. It also lists every place the builder had to invent something the design does not show.

**Reason codes**
- **Cannot reproduce**: the design has it, but it could not be built or exported exactly.
- **No design**: nothing exists in Figma to follow.
- **Builder's call**: a decision made where the design is silent or ambiguous.

**How desktop was verified (1920px)**
- *Geometry*: every tagged element is within 2px of its Figma box. Checked 52 nodes on Home, 36 on About, 53 on OEM, 11 on Products, 18 on Product detail, 7 in the header and 38 in the footer. All passed. Exception: nodes changed on purpose after the client meeting are listed in `INTENTIONAL_CHANGES` (`scripts/verify/check-geometry.ts`) and skipped: the testimonial card 4007:619/622/623 on Home, and the Vision & Mission block 4081:1708, 4014:867/870/871/872/876/878/882 on About.
- *Pixel difference* against the Figma page renders: Home 1.47%, About 1.25%, OEM 1.50%, Products 1.23%, Product detail 1.00%. The remaining difference is font antialiasing and the noise texture.
- *Other widths*: Home geometry also passes at 1440 (2px) and 2560 (3px).

## All pages

| What Figma shows | What the build does | Reason |
|---|---|---|
| Static design. | Content comes from EmDash CMS (products, testimonials, OEM tabs, posts). Empty CMS fields fall back to the design content, so the geometry checks still apply. | Meeting: CMS so images can be changed later |
| Desktop frames only (1920px). No tablet or phone layouts, apart from two mobile hero banners. | From 1024px up, everything scales proportionally from 1920. Below 1024px, all layouts stack in a single column (builder-designed). Heroes follow the two Figma mobile banners. | No design |
| "noise light bg" and "Noise green bg" NOISE effects (radius 4). | Tiled noise textures generated to match the measured render colours: cream averages rgb(254,239,205), green averages rgb(0,51,8). Waves on these sections are masked with the exported SVG so they carry the same texture. | Cannot reproduce: Figma's noise algorithm is not available; this is a statistical match. |
| Header Menu Item hover state (101:66): green underlined text. | Built as designed. On the dark header, green (#00620F) text on #002C07 has low contrast. | Builder's call (followed the design) |
| Header Background=Dark is #002205; the header scrolls away with the page. | Client meeting: the header is sticky on every page and uses the footer colour #002C07 (`--color-green-dark-active`). On the homepage it stays transparent over the hero, then fades to the footer colour (0.35 s) once the hero has scrolled past. `scroll-padding-top` (133px; 80px on mobile) keeps anchor targets clear of it. The About milestones column sticks 133px from the top so it sits under the header. | Client request |
| Scroll reveals exist only where Figma annotates them. | Client meeting: every major section now animates in. Headings and text blocks reveal one by one, side images slide in from their side, card rows and tables slide in from the right (`data-reveal`). Added to Why Choose Us, Product Highlights, Testimonials header, the enquiry section, Who We Are, Vision & Mission head, Milestones, Recognition head, the footer CTA and all OEM sections except Texture Scale. The products pages get them only through the shared enquiry section, because `src/components/products/` and `src/pages/products/` were out of bounds for this change. | Client request |
| Products and Resources dropdowns (4119:2060, 4259:1499) are shown standalone. | They open on hover, click, Enter or Space, and close on Escape or click outside. The panel position under the menu item is not specified in Figma. | Builder's call |
| Products dropdown label "Japanese MEdium Breadcrumbs" (typo). | Shown as "Japanese Medium Breadcrumbs". | Builder's call |
| Footer: social icons. | They link to `#`. No profile URLs exist. | No design |
| Footer: "Terms & Conditions", "Services" (annotation "generate the content for these 2 pages"). | Generated pages `/terms-and-conditions` and `/services` with the inner-page hero (photos reused from Contact Us and OEM). The terms are a draft for client and legal review. | No design |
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
| Testimonials: one centred testimonial with prev/next arrows; the annotation asks for an autoplay slider. | Client meeting: a continuous marquee of three testimonials (from the Figma draft), cards 600px wide in the cream "Orange/Light" colour, starting at the same top (385px). Arrows removed; a small pause button sits right of the title (WCAG 2.2.2). Avatars omitted (only one photo exists). The section keeps its 742px height. Data lives in `const testimonials` at the top of `Testimonials.astro` for a later CMS swap. | Client request |
| Product carousel arrows (both shown enabled). | Arrows wrap around at the ends instead of disabling. | Builder's call |
| Product carousel: arrows only, no hover state. | Client meeting: mouse click-and-drag with a short momentum glide that snaps to a card on release (`src/scripts/drag-scroll.ts`); a click that ends a drag does not follow the card's link; touch keeps native swiping. No autoplay. Hover: the photo zooms to 106% and the text lifts 6px; the whole card cannot lift because the scroll track clips anything above its top edge, and padding the track would move it off its Figma box. | Client request |
| "Full range of breadcrumb styles" food cluster: fixed positions. | Client meeting: a curved carousel wheel (see annotation 5). The Figma resting positions of the six objects are no longer used; the card box itself is unchanged. | Client request |
| Scroll indicator line (2019:754, 1×60). | Not built: it has no visible fill in the export. | Cannot reproduce |

## About Us (4014:834)

| What Figma shows | What the build does | Reason |
|---|---|---|
| "Mobile Banner - About Us" (4259:1396) | This frame actually contains the **Products archive** text ("Explore Our Breadcrumbs Range"). Its layout is applied to all mobile heroes; its text is not used on About. | Design inconsistency |
| Milestones left column ("side", sticky). | `position: sticky` inside the section, as in Figma, 133px from the top so it clears the sticky header. | Builder's call |
| Vision & Mission card photos are 300px tall. | Client meeting ("the first image can be bigger"): the first content image after the hero is the Vision card photo. Both card photos are now 375px (+25%) so the two cards stay level (Mission card 567 to 642px). The section keeps its 905px height: the content block moved up 30px (top 80 to 50) and the head-to-cards gap went from 50 to 40px. Mobile photos 200 to 250px. | Client request |
| Milestone years and titles use Google Sans Flex. | Self-hosted from @fontsource/google-sans-flex. | — |

## Products archive (4015:1286)

| What Figma shows | What the build does | Reason |
|---|---|---|
| The "Japanese Medium" card layer is named "Grid Cell - Tempura Flour". | Treated as Japanese Medium Breadcrumbs (matches its visible text and image). | Design inconsistency |

## Product detail (4015:1469)

| What Figma shows | What the build does | Reason |
|---|---|---|
| Only Japanese Medium Breadcrumbs is designed. | All 5 products use its full structure (meeting 24 Nov): gallery, intro and 4 spec tabs. The other four use copy from the client copywriting doc and photos from the client's product photo shoot (crumb close-ups, coloured-prawn shot, Tastie pack). Which close-up goes with which product is the builder's best match by texture; confirm with the client. The doc's per-product CTA blocks ("Ready to Source…? / Add to Enquiry") are not built: the design has the enquiry form there instead. | No design (content) |
| "Explore Other Coatings" has no card image for Japanese Medium (it is the current product in Figma). | On other products' pages, the Japanese Medium card uses the homepage highlight image. | No design |
| Thumbnails under the main image. | Clicking a thumbnail swaps the main image; double-click restores it. Not specified in Figma. | Builder's call |
| Spec tabs: 4 variants (4159:1780). | Built as accessible tabs with arrow-key support. | — |
| `/products/<unknown>` | Returns 404 (only the 5 slugs are built). | — |

## OEM Breadcrumbs Solution (4030:1410)

| What Figma shows | What the build does | Reason |
|---|---|---|
| Texture Scale tabs: only "By Texture Scale" has content. | All four tabs work and come from the CMS (`oem_guides`). The other three reuse the designed panel layout with copy from the client copywriting doc and photos from the product photo shoot. Cards lift on hover. | No design (content) |
| Badge text "Referrence Table" (typo). | Kept verbatim. | Followed the design |
| R&D steps row extends past the right edge (4 cards, 994px window). | Client meeting: a mouse-draggable slider that snaps per card (no autoplay), with four clickable position dots below the row (top 572px). The row has 534px of end padding so the last card can also snap to the start. Keyboard: the row is focusable and scrolls with the arrow keys; the dots are buttons. | Client request |
| Image cards have no hover state. | Client meeting: the four "Suitable for" cards (with their labels) and the two Bulk Supply photos lift 6px with a soft shadow on hover (250 ms ease). No lift under reduced motion. The R&D step cards do not lift: their scroll row clips them. Texture Scale was not changed (owned by another developer). | Client request |
| Mobile hero (4259:1455) is 899px tall at 600px wide. | Measures about 910px: the browser wraps Inter text one line differently. | Cannot reproduce (text wrapping) |

## Articles, News & Activity, Gallery, Career, Contact Us

| What Figma shows | What the build does | Reason |
|---|---|---|
| Hero only (4263:2888, 2895, 2916, 2902, 2909). No page body. | Footer annotations on Figma 2010:722 (see annotations 15-17). Articles and News & Activity follow the reference https://jitrapadu.sites.locus-t.com/blog/ (sidebar, featured post, two-column cards, numbered pages; post page with banner, breadcrumb and related posts). The sidebar switches between the two sections instead of filtering categories, because each section has its own page. Gallery: generated photo grid with filters and a viewer. Career: follows https://chemlab.sites.locus-t.com/career (job accordion left, application form right, same fields). | Annotation (reference sites) |
| Career form fields come from the reference site. | Validated in the browser only; nothing is sent (no backend, same as the enquiry form). Job list is four placeholder roles until the client sends real openings. | Missing client content and backend |
| Contact Us hero only. | Hero followed by the shared enquiry section (builder's choice of body). | Builder's call |
| Hero frames have no child layer data in the Figma metadata. | The geometry check covers the hero box, the title box and the header only. | Cannot verify more |

## Mobile (below 1024px)

| What Figma shows | What the build does | Reason |
|---|---|---|
| Nothing except the two hero banners. | Single-column stacks. Carousels and the R&D steps become swipeable (R&D dots stay below the row). The testimonial marquee runs full width with 300px cards. The breadcrumb wheel keeps turning inside the full-width card. The comparison table scrolls sideways. OEM tabs scroll sideways (per the annotation). Decorative rotated images are simplified. | No design |
| Products mobile banner is 749px tall at 600px. | Measures about 720px (one fewer wrapped line of Inter). | Cannot reproduce (text wrapping) |

## Out of scope (by agreement)

These were not built and not swept for annotations:
- Draft frames: `variation-*`, `today-ingredients-landing`, `Specs Section - Variation 1/2`, `Product Cards Grid`, `healthy-food-recipes`.
- The `dump` page.
- Hidden layers.

## BugHerd round 2 (3 Dec 2026): client changes that replace earlier behaviour

| Before | Now | Reason |
|---|---|---|
| Testimonials marquee (client meeting). | One centred quote with avatar, arrows and autoplay (Figma 4007:612). One avatar photo reused. | BugHerd #31 |
| Static food images (BugHerd #27, 3 Dec). | Rotating food wheel again, as in the client meeting and annotation 4065:2055. | BugHerd #74 (4 Dec) |
| Performance card: still photo with text baked in. | Muted looping video with HTML text. | BugHerd #8, #28 |
| R&D steps position dots. | Removed; the row is still draggable. | BugHerd #47, matches Figma |
| Home header solid after the hero. | Solid as soon as the page scrolls. | BugHerd #26 |
| Menu hover: green underlined text (101:66). | Flip-text with a light-yellow colour change; no underline. Green is hard to read on the dark header. | BugHerd #21, #36-38; annotation 20 |
| Both dropdown arrows flip. | Only Products flips. | BugHerd #22, #24 |
| Phone/tablet banner: yellow title, bottom-up shade (4259:1396). | White title with a side overlay, as on desktop. | BugHerd #57, #59 |
| OEM phone banner holds all text (4259:1455). | Photo banner holds title and lead; description sits below. | BugHerd #65 |
| Phone/tablet banners: side overlay as on desktop (BugHerd #57, #59). | Overlay dark at the bottom, light at the top, on every inner-page banner below 1024px. Contact banner centred on the person. | BugHerd #77-83 (4 Dec) |
| Cursor water ripple on the Home About and Milestones photos (3 Dec). | Photos drift against the cursor, front one further, as in the Chemlab homepage About section. | Clarification of BugHerd #5 (and #7, same wording) |
