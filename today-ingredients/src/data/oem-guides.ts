/**
 * OEM "Find the Right Breadcrumb for Your Application" tabs (Figma 4030:1505, tab row 4089:1955).
 * Only "By Texture Scale" is designed; the other three reuse its panel layout. Copy from the
 * client copywriting doc, photos from the client's product photo shoot. The CMS ("oem_guides"
 * collection) is the source of truth at runtime.
 */
export type GuideCard = { title: string; text: string; image: string; alt: string; figma?: string };
export type Guide = { slug: string; order: number; tab: string; panelTitle: string; figma: string; width: number; cards: GuideCard[] };

export const guides: Guide[] = [
  {
    slug: 'texture-scale', order: 1, tab: 'By Texture Scale', panelTitle: 'Choose by Texture Scale:', figma: '4089:1945', width: 161,
    cards: [
      { figma: '4030:1512', title: 'Fine to Medium Breadcrumbs', image: '/images/oem/texture-fine-medium-breadcrumbs.webp', alt: 'Bowl of fine golden breadcrumbs', text: 'Fine to medium breadcrumbs are suitable for dense and uniform coverage. They are often used for binding, coating patties, nuggets, processed meat products and foods that need a tight crust. These crumbs are useful when the final product requires full surface coverage and a compact coating rather than a flaky appearance.' },
      { figma: '4030:1519', title: 'Coarse Japanese-Style Breadcrumbs (Panko)', image: '/images/oem/texture-coarse-panko.webp', alt: 'Bowl of coarse Japanese panko flakes', text: 'Coarse Japanese-style breadcrumbs create a lighter, airier and more textured coating. Their longer, jagged and needle-like shape helps create a crispier surface and a more premium visual finish. This style is suitable for seafood, katsu-style products, fast food, hotel menus, central kitchens and premium frozen food products.' },
    ],
  },
  {
    slug: 'color-profile', order: 2, tab: 'By Color Profile', panelTitle: 'Choose by Colour Profile:', figma: '4089:1947', width: 153,
    cards: [
      { title: 'Pure White Breadcrumbs', image: '/images/photos/crumbs-white-panko.webp', alt: 'Spoon of white panko breadcrumbs', text: 'White breadcrumbs are suitable for products that need a clean, natural coating appearance. They are often used for seafood, katsu-style items and products where the final colour should develop naturally during cooking.' },
      { title: 'Golden, Orange or Red Breadcrumbs', image: '/images/photos/crumbs-golden-orange-mix.webp', alt: 'Spoon of golden and orange breadcrumbs', text: 'Pre-coloured breadcrumbs help manufacturers create a more consistent golden or appetising finish. This is useful for industrial frozen foods such as nuggets, fish fingers, croquettes and other processed foods that need to look appealing after frying, air-frying, baking or reheating.' },
    ],
  },
  {
    slug: 'cooking-application', order: 3, tab: 'By Cooking Application', panelTitle: 'Choose by Cooking Application:', figma: '4089:1949', width: 211,
    cards: [
      { title: 'Deep-Fry Applications', image: '/images/product-detail/specs-cooking-application.webp', alt: 'Deep-fried breaded food', text: 'For deep-fried foods, breadcrumbs must create a crisp outer layer while supporting a juicy interior. The right crumb selection can help the finished product achieve a satisfying crunch without feeling too heavy.' },
      { title: 'Air-Fry and Oven-Baked Applications', image: '/images/home/product-uk-breadcrumbs.webp', alt: 'Breaded cutlet', text: 'Some products need breadcrumbs that can brown well and stay crisp even when not fully submerged in oil. This is especially important for modern frozen food products designed for air-fryers, ovens and reheating.' },
      { title: 'Frozen-to-Fry Stability', image: '/images/photos/coated-prawns-colour-range.jpg', alt: 'Prawns coated in different breadcrumbs', text: 'For mass commercial production, breadcrumbs need to maintain coating integrity through freezing, packing, transport and cooking. This is important for frozen snacks, coated seafood, poultry products and export-ready food items.' },
    ],
  },
  {
    slug: 'client-scale', order: 4, tab: 'By Client Scale', panelTitle: 'Choose by Client Scale:', figma: '4089:1951', width: 149,
    cards: [
      { title: 'Foodservice and Central Kitchens', image: '/images/photos/tastie-1kg-panko-pack.webp', alt: 'Tastie Panko breadcrumbs 1kg pack', text: 'For hotels, restaurants, cafés, caterers and central kitchens, breadcrumbs should be convenient to store, easy to use and consistent across daily preparation. Smaller pack formats can support freshness and operational control.' },
      { title: 'Industrial and OEM Bulk Supply', image: '/images/oem/suitable-food-manufacturers.webp', alt: 'Food production line', text: 'For large-scale manufacturers, breadcrumbs must support recurring production volume, batch consistency and cost control. Bulk formats such as 10kg or 25kg bags can be used for industrial production and automated food processing environments, depending on availability and requirement.' },
    ],
  },
];
