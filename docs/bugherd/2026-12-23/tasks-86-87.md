# BugHerd #86, #87 (23 December 2026)

| Task | Page | Asked | Change |
|---|---|---|---|
| 86 | /products | "product sequence need to be reverse. start from Japanese until UK" | Japanese Style first, UK last, everywhere (Products page, home cards, menu, footer, enquiry form). Live CMS order: `scripts/cms/reverse-product-order.mjs`. |
| 87 | / | "the brown crumb need to be change to colour crumb." | Banner pile recoloured golden-orange (`hero-breadcrumb-pile-colour.webp`). An edited image, not a product photo. |

Verification: user confirmed both locally; 98 browser tests passed, 1 skipped; 48 unit tests; build OK.
