/**
 * OEM "Find the Right Breadcrumb for Your Application" tabs (Figma 4030:1505, tab row 4089:1955).
 * Only "By Texture Scale" is designed. Per the 24 Nov meeting all four tabs have content;
 * the other three hold PLACEHOLDER copy (built from wording already on the site) and reuse
 * design images as placeholders until the client content and generated images are added
 * in the CMS ("oem_guides" collection), which is the source of truth at runtime.
 */
export type GuideCard = { title: string; text: string; image: string; alt: string; figma?: string };
export type Guide = { slug: string; order: number; tab: string; panelTitle: string; figma: string; width: number; cards: GuideCard[] };

export const guides: Guide[] = [
  {
    slug: 'texture-scale', order: 1, tab: 'By Texture Scale', panelTitle: 'Choose by Texture Scale:', figma: '4089:1945', width: 161,
    cards: [
      { figma: '4030:1512', title: 'Fine to Medium Breadcrumbs', image: '/images/oem/texture-fine-medium-breadcrumbs.png', alt: 'Bowl of fine golden breadcrumbs', text: 'Fine to medium breadcrumbs are suitable for dense and uniform coverage. They are often used for binding, coating patties, nuggets, processed meat products and foods that need a tight crust. These crumbs are useful when the final product requires full surface coverage and a compact coating rather than a flaky appearance.' },
      { figma: '4030:1519', title: 'Coarse Japanese-Style Breadcrumbs (Panko)', image: '/images/oem/texture-coarse-panko.png', alt: 'Bowl of coarse Japanese panko flakes', text: 'Coarse Japanese-style breadcrumbs create a lighter, airier and more textured coating. Their longer, jagged and needle-like shape helps create a crispier surface and a more premium visual finish. This style is suitable for seafood, katsu-style products, fast food, hotel menus, central kitchens and premium frozen food products.' },
    ],
  },
  {
    slug: 'color-profile', order: 2, tab: 'By Color Profile', panelTitle: 'Choose by Color Profile:', figma: '4089:1947', width: 153,
    cards: [
      { title: 'White or Pale Breadcrumbs', image: '/images/product-detail/specs-colour-profile.png', alt: 'Pale breadcrumbs', text: 'White or pale tones are suitable for a cleaner, more natural Japanese-style appearance after cooking. (Placeholder: replace with client content.)' },
      { title: 'Golden or Warm-Toned Breadcrumbs', image: '/images/home/product-japanese-style-breadcrumbs.png', alt: 'Golden fried coating', text: 'Golden or warmer tones help the finished product look more cooked, crisp and appetising with shorter preparation time, useful for fast food, frozen seafood and central kitchens. (Placeholder: replace with client content.)' },
    ],
  },
  {
    slug: 'cooking-application', order: 3, tab: 'By Cooking Application', panelTitle: 'Choose by Cooking Application:', figma: '4089:1949', width: 211,
    cards: [
      { title: 'Deep Frying', image: '/images/product-detail/specs-cooking-application.png', alt: 'Fried breaded food', text: 'Breadcrumbs for deep-fried products such as cutlets, prawns, nuggets and katsu-style items that need a crisp, even coating. (Placeholder: replace with client content.)' },
      { title: 'Baking & Air Frying', image: '/images/home/product-uk-breadcrumbs.png', alt: 'Breaded cutlet', text: 'Breadcrumbs for oven-baked, air-fried and reheated frozen products where the coating must hold its structure. (Placeholder: replace with client content.)' },
    ],
  },
  {
    slug: 'client-scale', order: 4, tab: 'By Client Scale', panelTitle: 'Choose by Client Scale:', figma: '4089:1951', width: 149,
    cards: [
      { title: 'Food Manufacturers & Central Kitchens', image: '/images/oem/suitable-food-manufacturers.png', alt: 'Food production line', text: 'Bulk supply and consistent batches for food manufacturers, frozen food producers and central kitchens running high-volume lines. (Placeholder: replace with client content.)' },
      { title: 'Importers & Distributors', image: '/images/oem/suitable-importers-distributors.png', alt: 'Warehouse distribution', text: 'Export-ready packing and documentation support for importers and distributors. (Placeholder: replace with client content.)' },
    ],
  },
];
