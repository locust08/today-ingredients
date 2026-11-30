/**
 * Default product content. EmDash ("products" collection) is the source of truth at
 * runtime; these values seed the CMS (scripts/cms/build-seed.ts) and fill any CMS
 * field that is left empty (see src/lib/cms.ts).
 *
 * Japanese Medium Breadcrumbs is the designed detail page (product-detail 4015:1469 +
 * spec variants 4159:1780). Per the 24 Nov meeting its structure is used for all five
 * products. The other four use PLACEHOLDER detail copy (reworded from their archive
 * card text, no new claims) and placeholder images reused from the design until the
 * client's write-up and product photo shoot arrive.
 */
export type SpecTab = {
  tab: string;
  heading: string;
  body: string[];
  image: string;
  /** Figma variants 2-4 fix the card at 726px and let the image fill the rest */
  tall?: boolean;
  imageFill?: boolean;
};

export type Product = {
  slug: string;
  name: string;            // nav / footer / related name
  archiveName: string;     // name on the products archive card
  tagline: string;         // short line (homepage card, detail sub-title)
  archiveText: string;     // archive card paragraph
  archiveImages: string[]; // archive card image layers (bottom first)
  relatedImage: string;    // "Explore Other Coatings" card image
  archiveFigma: string;    // archive card node id
  home: { images: string[]; alt: string; figma: string }; // homepage highlight card
  order: number;
  detail?: {
    intro: string[];
    mainImages: string[];
    thumbs: { images: string[]; contain?: boolean; alt: string }[];
    specs: SpecTab[];
  };
};

export const products: Product[] = [
  {
    slug: 'uk-breadcrumbs',
    name: 'UK Breadcrumbs',
    archiveName: 'UK Breadcrumbs',
    tagline: 'Grainy, hard-textured breadcrumbs for frozen food and industrial coating applications.',
    archiveText: 'Our UK breadcrumbs are grainy, firm and designed to hold up well in high volume production. Their harder texture makes them ideal for frozen applications, where durability and structure are essential. Food producers choose this style for snacks, coated frozen items and products that require a stable crumb that does not soften too quickly during processing.',
    archiveImages: ['/images/products/uk-breadcrumbs-card.png'],
    relatedImage: '/images/product-detail/related-uk-breadcrumbs.png',
    archiveFigma: '4015:1317',
    home: { images: ['/images/home/product-uk-breadcrumbs.png'], alt: 'Breaded chicken cutlet with salad', figma: '4119:2894' },
    order: 1,
    detail: {
      // PLACEHOLDER copy and images: replace via the CMS when the client write-up and photos arrive.
      intro: ['Our UK breadcrumbs are grainy, firm and designed to hold up well in high volume production.', 'Their harder texture makes them ideal for frozen applications, where durability and structure are essential.'],
      mainImages: ['/images/home/product-uk-breadcrumbs.png'],
      thumbs: [
        { images: ['/images/products/uk-breadcrumbs-card.png'], alt: 'UK breadcrumbs' },
        { images: ['/images/product-detail/related-uk-breadcrumbs.png'], alt: 'UK breadcrumbs' },
      ],
      specs: [
        { tab: 'Product Description', heading: 'A Firm, Grainy Crumb Built for Production', body: ['UK breadcrumbs are grainy and hard-textured, made for frozen food and industrial coating applications.', 'Food producers choose this style for snacks, coated frozen items and products that need a stable crumb that does not soften too quickly during processing.'], image: '/images/products/uk-breadcrumbs-card.png' },
        { tab: 'Flake Size & Needle Shape', heading: 'Grainy Texture With a Stable Structure', body: ['A grainy, firm crumb that holds its structure through high volume processing lines and frozen storage.'], image: '/images/product-detail/related-uk-breadcrumbs.png', tall: true },
        { tab: 'Colour Profile', heading: 'Clean and Appetising Coating Finishes', body: ['Colour profile details for this breadcrumb style will be confirmed with the client write-up.', 'White or pale tones suit a cleaner, more natural finish after cooking, while golden or warmer tones help the finished product look crisp and appetising.'], image: '/images/home/product-uk-breadcrumbs.png', tall: true, imageFill: true },
        { tab: 'Cooking Application', heading: 'Suitable for Frozen Food and Industrial Coating', body: ['Use UK breadcrumbs for snacks, coated frozen items and other products that need a durable coating through processing, freezing and cooking.'], image: '/images/products/uk-breadcrumbs-card.png', tall: true, imageFill: true },
      ],
    },
  },
  {
    slug: 'harder-breadcrumbs',
    name: 'Harder Breadcrumbs',
    archiveName: 'Harder Breadcrumbs',
    tagline: 'Firm breadcrumbs for frozen food, poultry and meat product applications.',
    archiveText: 'This variation offers a slightly softer bite than UK breadcrumbs while maintaining good strength during coating and frying. It performs well in poultry and meat applications, giving a consistent finish that suits large processing plants and quick service kitchens. A reliable choice for manufacturers who need texture without excessive hardness.',
    archiveImages: ['/images/products/harder-breadcrumbs-card.png'],
    relatedImage: '/images/product-detail/related-harder-breadcrumbs.png',
    archiveFigma: '4015:1328',
    home: { images: ['/images/home/product-harder-breadcrumbs.png'], alt: 'Crumbed fish fillets with ketchup', figma: '4119:2895' },
    order: 2,
    detail: {
      // PLACEHOLDER copy and images: replace via the CMS when the client write-up and photos arrive.
      intro: ['This variation offers a slightly softer bite than UK breadcrumbs while maintaining good strength during coating and frying.', 'It gives a consistent finish that suits large processing plants and quick service kitchens.'],
      mainImages: ['/images/home/product-harder-breadcrumbs.png'],
      thumbs: [
        { images: ['/images/products/harder-breadcrumbs-card.png'], alt: 'Harder breadcrumbs' },
        { images: ['/images/product-detail/related-harder-breadcrumbs.png'], alt: 'Harder breadcrumbs' },
      ],
      specs: [
        { tab: 'Product Description', heading: 'Texture Without Excessive Hardness', body: ['Harder breadcrumbs are firm breadcrumbs for frozen food, poultry and meat product applications.', 'A reliable choice for manufacturers who need texture without excessive hardness.'], image: '/images/products/harder-breadcrumbs-card.png' },
        { tab: 'Flake Size & Needle Shape', heading: 'Firm Crumb With a Slightly Softer Bite', body: ['Slightly softer than UK breadcrumbs, with the strength to hold up during coating and frying.'], image: '/images/product-detail/related-harder-breadcrumbs.png', tall: true },
        { tab: 'Colour Profile', heading: 'Clean and Appetising Coating Finishes', body: ['Colour profile details for this breadcrumb style will be confirmed with the client write-up.', 'White or pale tones suit a cleaner, more natural finish after cooking, while golden or warmer tones help the finished product look crisp and appetising.'], image: '/images/home/product-harder-breadcrumbs.png', tall: true, imageFill: true },
        { tab: 'Cooking Application', heading: 'Suitable for Poultry, Meat and Frozen Food', body: ['Harder breadcrumbs perform well in poultry and meat applications, giving a consistent finish for large processing plants and quick service kitchens.'], image: '/images/products/harder-breadcrumbs-card.png', tall: true, imageFill: true },
      ],
    },
  },
  {
    slug: 'medium-hard-breadcrumbs',
    name: 'Medium Hard Breadcrumbs',
    archiveName: 'Medium Hard Breadcrumbs',
    tagline: 'Balanced breadcrumbs for fast food, Western food and marine product applications.',
    archiveText: 'Medium hard breadcrumbs provide a balanced texture that works across a wide mix of applications. Slimmer in shape and less firm, they deliver good coverage for fast food, Western dishes and marine products. This style is popular among both Horeca chefs and OEM producers seeking flexibility without compromising on appearance.',
    archiveImages: ['/images/products/medium-hard-breadcrumbs-card.png'],
    relatedImage: '/images/product-detail/related-medium-hard-breadcrumbs.png',
    archiveFigma: '4015:1339',
    home: { images: ['/images/home/product-medium-hard-breadcrumbs-1.png', '/images/home/product-medium-hard-breadcrumbs-2.png'], alt: 'Golden chicken nuggets', figma: '4119:2896' },
    order: 3,
    detail: {
      // PLACEHOLDER copy and images: replace via the CMS when the client write-up and photos arrive.
      intro: ['Medium hard breadcrumbs provide a balanced texture that works across a wide mix of applications.', 'This style is popular among both Horeca chefs and OEM producers seeking flexibility without compromising on appearance.'],
      mainImages: ['/images/home/product-medium-hard-breadcrumbs-1.png'],
      thumbs: [
        { images: ['/images/products/medium-hard-breadcrumbs-card.png'], alt: 'Medium hard breadcrumbs' },
        { images: ['/images/product-detail/related-medium-hard-breadcrumbs.png'], alt: 'Medium hard breadcrumbs' },
      ],
      specs: [
        { tab: 'Product Description', heading: 'A Balanced Crumb for Many Menus', body: ['Medium hard breadcrumbs are balanced breadcrumbs for fast food, Western food and marine product applications.', 'They deliver good coverage while keeping a flexible, attractive finish.'], image: '/images/products/medium-hard-breadcrumbs-card.png' },
        { tab: 'Flake Size & Needle Shape', heading: 'Slimmer Shape, Less Firm Texture', body: ['Slimmer in shape and less firm than harder styles, giving good coverage across different product shapes.'], image: '/images/product-detail/related-medium-hard-breadcrumbs.png', tall: true },
        { tab: 'Colour Profile', heading: 'Clean and Appetising Coating Finishes', body: ['Colour profile details for this breadcrumb style will be confirmed with the client write-up.', 'White or pale tones suit a cleaner, more natural finish after cooking, while golden or warmer tones help the finished product look crisp and appetising.'], image: '/images/home/product-medium-hard-breadcrumbs-1.png', tall: true, imageFill: true },
        { tab: 'Cooking Application', heading: 'Suitable for Fast Food, Western Food and Marine Products', body: ['Use medium hard breadcrumbs for fast food, Western dishes and marine products where coverage and appearance both matter.'], image: '/images/products/medium-hard-breadcrumbs-card.png', tall: true, imageFill: true },
      ],
    },
  },
  {
    slug: 'japanese-medium-breadcrumbs',
    name: 'Japanese Medium Breadcrumbs',
    archiveName: 'Japanese Medium Breadcrumbs',
    tagline: 'Medium Japanese-style breadcrumbs for fast food, Western food and marine products.',
    archiveText: 'Japanese medium crumbs offer a light, slim texture that delivers a crisp finish while remaining easy to handle in production lines. They suit restaurants and manufacturers creating fried items that need even coverage and a clean, consistent look.',
    archiveImages: ['/images/products/japanese-panko-card.png', '/images/products/japanese-medium-card-overlay.png'],
    relatedImage: '/images/home/product-japanese-medium-breadcrumbs.png', // no related card in Figma for this product
    archiveFigma: '4015:1350',
    home: { images: ['/images/home/product-japanese-medium-breadcrumbs.png'], alt: 'Breaded prawns with Japanese medium crumbs', figma: '4119:2897' },
    order: 4,
    detail: {
      intro: [
        'Japanese medium breadcrumbs are designed for applications that need a lighter, more textured coating than standard industrial crumbs, but with a more controlled shape than long Japanese-style panko. They are slightly slim in shape and have a less hard texture.',
        'This makes them suitable for food manufacturers, restaurants, central kitchens and seafood processors that want a Japanese-inspired coating with practical production performance.',
      ],
      mainImages: ['/images/product-detail/main-product-macro-base.png', '/images/product-detail/main-product-macro-overlay.png'],
      thumbs: [
        { images: ['/images/product-detail/thumb-1-base.png', '/images/product-detail/thumb-1-overlay.png'], alt: 'Breaded prawns coated in Japanese medium crumbs' },
        { images: ['/images/product-detail/thumb-2.png'], alt: 'Close-up of Japanese medium breadcrumbs' },
        { images: ['/images/product-detail/thumb-3-pack.png'], contain: true, alt: 'Tastie breadcrumbs retail pack' },
      ],
      specs: [
        {
          tab: 'Product Description',
          heading: 'A Japanese-Style Texture With Practical Versatility',
          body: [
            'Japanese medium breadcrumbs offer a balanced Japanese-style coating that works across fast food, Western food and marine product applications. They help create a more textured and attractive surface while maintaining practical handling during food preparation and production.',
            'Compared with denser breadcrumbs, this category gives a lighter coating effect. Compared with longer Japanese-style breadcrumbs, it offers a more moderate finish that can be easier to apply across different product shapes.',
          ],
          image: '/images/product-detail/specs-product-description.png',
        },
        {
          tab: 'Flake Size & Needle Shape',
          heading: 'Medium Flake Profile With a Slightly Slim Shape',
          body: [
            'Japanese medium breadcrumbs have a slightly slim profile with moderate flake structure. They are less dense than standard industrial crumbs and less long than full Japanese-style panko.',
            'This makes them suitable for buyers who want a textured coating without an overly coarse or spiky appearance. They provide a balanced surface that works well for both foodservice presentation and commercial food production.',
          ],
          image: '/images/product-detail/specs-flake-size.png',
          tall: true,
        },
        {
          tab: 'Colour Profile',
          heading: 'Clean and Appetising Coating Finishes',
          body: [
            'Japanese medium breadcrumbs can be used in colour profiles that support different final product styles. White or pale tones are suitable for a cleaner, more natural Japanese-style appearance after cooking.',
            'Golden or warmer tones can be used when the finished product needs to look more cooked, crisp and appetising with shorter preparation time. This is useful for fast food, frozen seafood and central kitchen applications.',
          ],
          image: '/images/product-detail/specs-colour-profile.png',
          tall: true,
          imageFill: true,
        },
        {
          tab: 'Cooking Application',
          heading: 'Suitable for Fast Food, Western Food and Seafood',
          body: [
            'Japanese medium breadcrumbs can be used for seafood products, fried fish, prawns, chicken cutlets, Western-style fried items, fast food products and central kitchen recipes. Their texture gives the product a crisp coating while keeping the appearance clean and balanced.',
            'They are especially suitable when a business wants a Japanese-style crumb effect without using a very long or coarse panko. This makes them a flexible option for both local menus and export-oriented products.',
            'For recipe ideas, they can be used in coated fish fillets, prawn cutlets, crispy chicken portions, seafood bites, croquettes and Japanese-inspired fried foods.',
          ],
          image: '/images/product-detail/specs-cooking-application.png',
          tall: true,
          imageFill: true,
        },
      ],
    },
  },
  {
    slug: 'japanese-style-breadcrumbs',
    name: 'Japanese Style Breadcrumbs',
    archiveName: 'Japanese Style Breadcrumbs (Panko)',
    tagline: 'Slim, long Japanese-style breadcrumbs for crisp, light and premium coatings.',
    archiveText: 'Our full Japanese style panko features long, slim flakes that create a signature crunch and attractive golden finish. Softer in texture than standard crumbs yet crisp after frying, panko is preferred for seafood, tempura style dishes and premium coated products. This style is widely used by Horeca operators and export manufacturers seeking a high quality, authentic panko result.',
    archiveImages: ['/images/products/japanese-panko-card.png'],
    relatedImage: '/images/product-detail/related-japanese-style-breadcrumbs.png',
    archiveFigma: '4015:1361',
    home: { images: ['/images/home/product-japanese-style-breadcrumbs.png'], alt: 'Panko-coated ebi fry', figma: '4119:2898' },
    order: 5,
    detail: {
      // PLACEHOLDER copy and images: replace via the CMS when the client write-up and photos arrive.
      intro: ['Our full Japanese style panko features long, slim flakes that create a signature crunch and attractive golden finish.', 'Softer in texture than standard crumbs yet crisp after frying, panko is preferred for seafood, tempura style dishes and premium coated products.'],
      mainImages: ['/images/home/product-japanese-style-breadcrumbs.png'],
      thumbs: [
        { images: ['/images/products/japanese-panko-card.png'], alt: 'Japanese style breadcrumbs' },
        { images: ['/images/product-detail/related-japanese-style-breadcrumbs.png'], alt: 'Japanese style breadcrumbs' },
      ],
      specs: [
        { tab: 'Product Description', heading: 'Authentic Panko for Premium Coatings', body: ['Japanese style breadcrumbs are slim, long breadcrumbs for crisp, light and premium coatings.', 'This style is widely used by Horeca operators and export manufacturers seeking a high quality, authentic panko result.'], image: '/images/products/japanese-panko-card.png' },
        { tab: 'Flake Size & Needle Shape', heading: 'Long, Slim Flakes', body: ['Long, slim flakes create a light, airy coating with a signature crunch after frying.'], image: '/images/product-detail/related-japanese-style-breadcrumbs.png', tall: true },
        { tab: 'Colour Profile', heading: 'Clean and Appetising Coating Finishes', body: ['Colour profile details for this breadcrumb style will be confirmed with the client write-up.', 'White or pale tones suit a cleaner, more natural finish after cooking, while golden or warmer tones help the finished product look crisp and appetising.'], image: '/images/home/product-japanese-style-breadcrumbs.png', tall: true, imageFill: true },
        { tab: 'Cooking Application', heading: 'Suitable for Seafood, Tempura Style and Premium Products', body: ['Use Japanese style panko for seafood, tempura style dishes and premium coated products for Horeca menus and export production.'], image: '/images/products/japanese-panko-card.png', tall: true, imageFill: true },
      ],
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
