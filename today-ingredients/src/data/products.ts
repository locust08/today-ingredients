/**
 * Product data, from the Figma design.
 * Only Japanese Medium Breadcrumbs has a full detail design (product-detail
 * 4015:1469 + spec variants 4159:1780). The other four detail pages use the
 * archive card copy and image only; nothing is invented for them.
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
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
