/**
 * Default product content. EmDash ("products" collection) is the source of truth at
 * runtime; these values seed the CMS (scripts/cms/build-seed.ts) and fill any CMS
 * field that is left empty (see src/lib/cms.ts).
 *
 * Japanese Medium Breadcrumbs is the designed detail page (product-detail 4015:1469 +
 * spec variants 4159:1780). Per the 24 Nov meeting its structure is used for all five
 * products. Detail copy for the other four comes from the client copywriting doc;
 * crumb close-ups and colour shots come from the client's product photo shoot.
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
  id?: string;
  updated?: Date | null;
  seo?: import('../lib/cms').CmsSeo;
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

const list: Product[] = [
  {
    slug: 'uk-breadcrumbs',
    name: 'UK Breadcrumbs',
    archiveName: 'UK Breadcrumbs',
    tagline: 'Grainy, hard-textured breadcrumbs for frozen food and industrial coating applications.',
    archiveText: 'Our UK breadcrumbs are grainy, firm and designed to hold up well in high volume production. Their harder texture makes them ideal for frozen applications, where durability and structure are essential. Food producers choose this style for snacks, coated frozen items and products that require a stable crumb that does not soften too quickly during processing.',
    archiveImages: ['/images/products/uk-breadcrumbs-card.webp'],
    relatedImage: '/images/product-detail/related-uk-breadcrumbs.webp',
    archiveFigma: '4015:1317',
    home: { images: ['/images/home/product-uk-breadcrumbs.webp'], alt: 'Breaded chicken cutlet with salad', figma: '4119:2894' },
    order: 5,
    detail: {
      // Copy: client copywriting doc ("CC - Today Ingredients Sdn Bhd"). Photos: Drive "PRODUCT PHOTO".
      intro: ["UK breadcrumbs are designed for applications that require a firm, grainy and durable coating. Their harder texture makes them suitable for frozen food products that go through coating, freezing, packing, transport and final cooking before reaching the end customer.", "This breadcrumb style is especially useful for food manufacturers that need stable coating coverage and a more compact bite. It supports commercial production where consistency matters across every batch."],
      mainImages: ['/images/home/product-uk-breadcrumbs.webp'],
      thumbs: [
        { images: ['/images/photos/crumbs-orange-fine.webp'], alt: "Close-up of the breadcrumbs" },
        { images: ['/images/photos/coated-prawns-colour-range.jpg'], alt: "Prawns coated in different breadcrumb colours" },
        { images: ['/images/products/uk-breadcrumbs-card.webp'], alt: "UK Breadcrumbs" },
      ],
      specs: [
        { tab: "Product Description", heading: "Firm Coating for Commercial Food Production", body: ["UK breadcrumbs provide a dense and grainy texture that creates a firm coating layer on food products. They are a practical choice for frozen food manufacturers because the crumbs can hold well during processing and handling.", "Their harder texture helps create structure around the product surface. This is useful for items that need a strong outer layer before freezing or frying, such as coated meat, seafood, snacks and processed frozen foods."], image: '/images/products/uk-breadcrumbs-card.webp' },
        { tab: "Flake Size & Needle Shape", heading: "Grainy and Compact Texture", body: ["UK breadcrumbs sit on the firmer side of the texture scale. Compared with Japanese-style panko, they are less airy and less needle-like, giving a more compact and controlled coating.", "This makes them suitable for products that require even coverage rather than a highly flaky or spiky appearance. They are ideal when the goal is a firm, traditional breadcrumb finish."], image: '/images/photos/crumbs-orange-fine.webp', tall: true },
        { tab: "Colour Profile", heading: "Consistent Colour Options for Industrial Use", body: ["UK breadcrumbs can be supplied in colour profiles suitable for different product requirements, such as white, pale, golden or orange tones, depending on the formulation available. Lighter colours are useful when manufacturers want a more natural finish after frying or baking.", "Warmer golden or orange tones can help processed foods look more appetising after cooking. This is especially helpful for frozen food products where colour consistency is important across large production batches."], image: '/images/photos/coated-prawns-colour-range.jpg', tall: true, imageFill: true },
        { tab: "Cooking Application", heading: "Best for Frozen Food Stability", body: ["UK breadcrumbs are suitable for frozen foods that need a strong coating before and after storage. They help provide surface coverage, coating structure and a firmer bite.", "They can be used for frozen snacks, fish products, meat products, poultry items, patties, croquettes and other coated foods. The harder texture makes them useful for products that need to survive handling and freezing without losing too much coating integrity.", "For recipe and product development, UK breadcrumbs work well when the target is a dense coating, firm crust and stable industrial finish."], image: '/images/home/product-uk-breadcrumbs.webp', tall: true, imageFill: true },
      ],
    },
  },
  {
    slug: 'harder-breadcrumbs',
    name: 'Harder Breadcrumbs',
    archiveName: 'Harder Breadcrumbs',
    tagline: 'Firm breadcrumbs for frozen food, poultry and meat product applications.',
    archiveText: 'This variation offers a slightly softer bite than UK breadcrumbs while maintaining good strength during coating and frying. It performs well in poultry and meat applications, giving a consistent finish that suits large processing plants and quick service kitchens. A reliable choice for manufacturers who need texture without excessive hardness.',
    archiveImages: ['/images/products/harder-breadcrumbs-card.webp'],
    relatedImage: '/images/product-detail/related-harder-breadcrumbs.webp',
    archiveFigma: '4015:1328',
    home: { images: ['/images/home/product-harder-breadcrumbs.webp'], alt: 'Crumbed fish fillets with ketchup', figma: '4119:2895' },
    order: 4,
    detail: {
      // Copy: client copywriting doc ("CC - Today Ingredients Sdn Bhd"). Photos: Drive "PRODUCT PHOTO".
      intro: ["Harder breadcrumbs are made for food products that require a strong coating texture, while still being slightly softer than UK breadcrumbs. They are commonly used for frozen food, poultry and meat products where coating performance and bite are both important.", "This category is suitable for manufacturers that want a durable breadcrumb coating without the extra hardness of UK breadcrumbs."],
      mainImages: ['/images/home/product-harder-breadcrumbs.webp'],
      thumbs: [
        { images: ['/images/photos/crumbs-golden.webp'], alt: "Close-up of the breadcrumbs" },
        { images: ['/images/photos/coated-prawns-colour-range.jpg'], alt: "Prawns coated in different breadcrumb colours" },
        { images: ['/images/products/harder-breadcrumbs-card.webp'], alt: "Harder Breadcrumbs" },
      ],
      specs: [
        { tab: "Product Description", heading: "Strong Texture With Better Bite Balance", body: ["Harder breadcrumbs provide a firm coating structure that supports commercial food processing. Compared with UK breadcrumbs, they offer a slightly softer eating texture while still maintaining the strength needed for coated frozen products.", "They are a practical choice for poultry and meat applications because they help create a consistent coating surface. Their texture supports everyday production needs where the final product must look good, hold well and deliver a satisfying bite."], image: '/images/products/harder-breadcrumbs-card.webp' },
        { tab: "Flake Size & Needle Shape", heading: "Firm and Controlled Crumb Structure", body: ["Harder breadcrumbs have a compact crumb structure with a firm texture. They are not as long or airy as Japanese-style breadcrumbs, which makes them suitable for products that need more controlled coverage.", "The texture is ideal for food manufacturers that want a stronger coating layer, but still need a slightly softer mouthfeel compared with the hardest breadcrumb types."], image: '/images/photos/crumbs-golden.webp', tall: true },
        { tab: "Colour Profile", heading: "Colour Options for Meat, Poultry and Frozen Foods", body: ["Harder breadcrumbs may be used in lighter or warmer colour profiles depending on the desired final product appearance. White or pale crumbs can give a more natural coating base, while golden or orange tones can create a more cooked and appetising look.", "For poultry and meat products, colour consistency is especially important because buyers often judge the product by its final fried or baked appearance. A suitable colour profile helps the finished product look more uniform across batches."], image: '/images/photos/coated-prawns-colour-range.jpg', tall: true, imageFill: true },
        { tab: "Cooking Application", heading: "Suitable for Poultry, Meat and Frozen Food Production", body: ["Harder breadcrumbs are suitable for coated chicken products, meat patties, nuggets, cutlets, frozen snacks and similar processed foods. Their firm texture helps create a strong coating that supports handling during production.", "They are especially useful when a product needs more coating strength than medium breadcrumbs can provide, but does not require the very hard bite of UK breadcrumbs.", "In product development, this category is useful for creating foods with a firm crust, reliable coverage and balanced texture after frying, baking or reheating."], image: '/images/home/product-harder-breadcrumbs.webp', tall: true, imageFill: true },
      ],
    },
  },
  {
    slug: 'medium-hard-breadcrumbs',
    name: 'Medium Hard Breadcrumbs',
    archiveName: 'Medium Hard Breadcrumbs',
    tagline: 'Balanced breadcrumbs for fast food, Western food and marine product applications.',
    archiveText: 'Medium hard breadcrumbs provide a balanced texture that works across a wide mix of applications. Slimmer in shape and less firm, they deliver good coverage for fast food, Western dishes and marine products. This style is popular among both Horeca chefs and OEM producers seeking flexibility without compromising on appearance.',
    archiveImages: ['/images/products/medium-hard-breadcrumbs-card.webp'],
    relatedImage: '/images/product-detail/related-medium-hard-breadcrumbs.webp',
    archiveFigma: '4015:1339',
    home: { images: ['/images/home/product-medium-hard-breadcrumbs-1.webp', '/images/home/product-medium-hard-breadcrumbs-2.webp'], alt: 'Golden chicken nuggets', figma: '4119:2896' },
    order: 3,
    detail: {
      // Copy: client copywriting doc ("CC - Today Ingredients Sdn Bhd"). Photos: Drive "PRODUCT PHOTO".
      intro: ["Medium hard breadcrumbs are slightly slim in shape and less hard in texture. They offer a balanced coating option for food businesses that need good coverage, pleasant bite and flexible application across different product types.", "This breadcrumb category is suitable for fast food, Western food and marine products where texture should be noticeable but not too hard."],
      mainImages: ['/images/home/product-medium-hard-breadcrumbs-1.webp'],
      thumbs: [
        { images: ['/images/photos/crumbs-light-orange-flakes.webp'], alt: "Close-up of the breadcrumbs" },
        { images: ['/images/photos/coated-prawns-colour-range.jpg'], alt: "Prawns coated in different breadcrumb colours" },
        { images: ['/images/products/medium-hard-breadcrumbs-card.webp'], alt: "Medium Hard Breadcrumbs" },
      ],
      specs: [
        { tab: "Product Description", heading: "A Versatile Coating for Everyday Food Production", body: ["Medium hard breadcrumbs are designed for businesses that need a practical middle ground between hard industrial crumbs and lighter Japanese-style breadcrumbs. They provide a coating that is firm enough for commercial use, while still offering a more comfortable bite.", "Their slightly slim shape gives the finished product a cleaner and more textured surface. This makes them suitable for a wide range of food applications, from quick-service menu items to processed seafood and Western-style coated foods."], image: '/images/products/medium-hard-breadcrumbs-card.webp' },
        { tab: "Flake Size & Needle Shape", heading: "Slightly Slim With Moderate Texture", body: ["Medium hard breadcrumbs have a slightly slimmer shape compared with more compact industrial crumbs. They are less hard than UK and harder breadcrumbs, making them suitable for products that need a more balanced eating experience.", "On the texture scale, they sit between dense crumbs and Japanese-style flakes. This gives manufacturers flexibility when developing products that need both coating coverage and a pleasant crisp texture."], image: '/images/photos/crumbs-light-orange-flakes.webp', tall: true },
        { tab: "Colour Profile", heading: "Flexible Colours for Foodservice and Manufacturing", body: ["Medium hard breadcrumbs can support different visual requirements, from lighter colour profiles to warmer golden or orange finishes. Lighter crumbs can be used for products where a natural post-cooking colour is preferred.", "Golden and orange profiles can help create a stronger visual impact, especially for fast food and frozen products. This helps the final product appear crisp, appetising and consistent after frying, baking or reheating."], image: '/images/photos/coated-prawns-colour-range.jpg', tall: true, imageFill: true },
        { tab: "Cooking Application", heading: "Ideal for Fast Food, Western Food and Marine Products", body: ["Medium hard breadcrumbs work well for coated fish, seafood portions, chicken products, Western-style cutlets, fried snacks and fast food items. Their balanced texture helps create a crisp coating without becoming overly hard.", "They are useful for products that need a good surface finish and reliable bite across different cooking methods. For manufacturers and central kitchens, this makes them a flexible choice for menu development and product production.", "This variation is especially helpful when the product needs more texture than a fine crumb, but less sharpness than a long Japanese-style panko."], image: '/images/home/product-medium-hard-breadcrumbs-1.webp', tall: true, imageFill: true },
      ],
    },
  },
  {
    slug: 'japanese-medium-breadcrumbs',
    name: 'Japanese Medium Breadcrumbs',
    archiveName: 'Japanese Medium Breadcrumbs',
    tagline: 'Medium Japanese-style breadcrumbs for fast food, Western food and marine products.',
    archiveText: 'Japanese medium crumbs offer a light, slim texture that delivers a crisp finish while remaining easy to handle in production lines. They suit restaurants and manufacturers creating fried items that need even coverage and a clean, consistent look.',
    archiveImages: ['/images/products/japanese-panko-card.webp', '/images/products/japanese-medium-card-overlay.webp'],
    relatedImage: '/images/home/product-japanese-medium-breadcrumbs.webp', // no related card in Figma for this product
    archiveFigma: '4015:1350',
    home: { images: ['/images/home/product-japanese-medium-breadcrumbs.webp'], alt: 'Breaded prawns with Japanese medium crumbs', figma: '4119:2897' },
    order: 2,
    detail: {
      intro: [
        'Japanese medium breadcrumbs are designed for applications that need a lighter, more textured coating than standard industrial crumbs, but with a more controlled shape than long Japanese-style panko. They are slightly slim in shape and have a less hard texture.',
        'This makes them suitable for food manufacturers, restaurants, central kitchens and seafood processors that want a Japanese-inspired coating with practical production performance.',
      ],
      mainImages: ['/images/product-detail/main-product-macro-base.webp', '/images/product-detail/main-product-macro-overlay.webp'],
      thumbs: [
        { images: ['/images/product-detail/thumb-1-base.webp', '/images/product-detail/thumb-1-overlay.webp'], alt: 'Breaded prawns coated in Japanese medium crumbs' },
        { images: ['/images/product-detail/thumb-2.webp'], alt: 'Close-up of Japanese medium breadcrumbs' },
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
          image: '/images/product-detail/specs-product-description.webp',
        },
        {
          tab: 'Flake Size & Needle Shape',
          heading: 'Medium Flake Profile With a Slightly Slim Shape',
          body: [
            'Japanese medium breadcrumbs have a slightly slim profile with moderate flake structure. They are less dense than standard industrial crumbs and less long than full Japanese-style panko.',
            'This makes them suitable for buyers who want a textured coating without an overly coarse or spiky appearance. They provide a balanced surface that works well for both foodservice presentation and commercial food production.',
          ],
          image: '/images/product-detail/specs-flake-size.webp',
          tall: true,
        },
        {
          tab: 'Colour Profile',
          heading: 'Clean and Appetising Coating Finishes',
          body: [
            'Japanese medium breadcrumbs can be used in colour profiles that support different final product styles. White or pale tones are suitable for a cleaner, more natural Japanese-style appearance after cooking.',
            'Golden or warmer tones can be used when the finished product needs to look more cooked, crisp and appetising with shorter preparation time. This is useful for fast food, frozen seafood and central kitchen applications.',
          ],
          image: '/images/product-detail/specs-colour-profile.webp',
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
          image: '/images/product-detail/specs-cooking-application.webp',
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
    archiveImages: ['/images/products/japanese-panko-card.webp'],
    relatedImage: '/images/product-detail/related-japanese-style-breadcrumbs.webp',
    archiveFigma: '4015:1361',
    home: { images: ['/images/home/product-japanese-style-breadcrumbs.webp'], alt: 'Panko-coated ebi fry', figma: '4119:2898' },
    order: 1,
    detail: {
      // Copy: client copywriting doc ("CC - Today Ingredients Sdn Bhd"). Photos: Drive "PRODUCT PHOTO".
      intro: ["Japanese style breadcrumbs, also commonly known as panko-style breadcrumbs, are slim and long in shape with a slightly softer texture. They are suitable for marine products and other applications that need a lighter, crispier and more attractive coating.", "This breadcrumb style is ideal for businesses that want a premium fried-food appearance with a more open, flaky texture."],
      mainImages: ['/images/home/product-japanese-style-breadcrumbs.webp'],
      thumbs: [
        { images: ['/images/photos/crumbs-white-panko.webp'], alt: "Close-up of the breadcrumbs" },
        { images: ['/images/photos/coated-prawns-colour-range.jpg'], alt: "Prawns coated in different breadcrumb colours" },
        { images: ['/images/products/japanese-panko-card.webp'], alt: "Japanese Style Breadcrumbs (Panko)" },
        { images: ['/images/photos/tastie-1kg-panko-pack.webp'], alt: "Tastie Panko breadcrumbs 1kg pack", contain: true },
      ],
      specs: [
        { tab: "Product Description", heading: "Light, Flaky and Visually Appealing", body: ["Japanese style breadcrumbs are known for their longer and slimmer crumb shape. This creates a more textured surface compared with traditional dense breadcrumbs.", "When applied properly, they help create a crispy coating with a lighter bite. Their shape gives the final product a more premium appearance, making them especially suitable for seafood, Japanese-style dishes and foodservice presentation."], image: '/images/products/japanese-panko-card.webp' },
        { tab: "Flake Size & Needle Shape", heading: "Slim and Long for a Signature Panko-Style Crunch", body: ["Japanese style breadcrumbs sit on the lighter and more elongated side of the texture scale. Their slim and long shape helps create the signature flaky coating associated with Japanese-style fried foods.", "Compared with compact breadcrumbs, they create a more open surface texture. This helps the coating feel lighter and gives the product a crisp, attractive finish."], image: '/images/photos/crumbs-white-panko.webp', tall: true },
        { tab: "Colour Profile", heading: "From Natural White to Appetising Golden Finishes", body: ["Japanese style breadcrumbs can support different colour profiles depending on product needs. White or pale breadcrumbs are often suitable for Japanese-style applications where the product develops a natural golden finish during cooking.", "Golden or warmer colour profiles can be used when a more consistent cooked appearance is needed. This is useful for food manufacturers and central kitchens that want the final product to look appetising after frying, air-frying, baking or reheating.", "Product images can be placed here to show colour differences clearly."], image: '/images/photos/coated-prawns-colour-range.jpg', tall: true, imageFill: true },
        { tab: "Cooking Application", heading: "Ideal for Seafood, Katsu-Style Foods and Premium Coatings", body: ["Japanese style breadcrumbs are suitable for fish, prawns, seafood cutlets, katsu-style chicken, croquettes and other products that need a light, crispy coating. Their longer shape helps create a flaky, premium-looking surface.", "This variation is especially useful when appearance matters as much as texture. It can help foodservice operators and manufacturers create products that look more handcrafted, crispy and appetising.", "For recipe ideas, Japanese style breadcrumbs can be used for tempura-style prawns, fish fillets, chicken katsu, seafood patties, vegetable croquettes and premium fried snacks."], image: '/images/home/product-japanese-style-breadcrumbs.webp', tall: true, imageFill: true },
      ],
    },
  },
];

/** In display order (BugHerd #86: Japanese Style first, UK last). */
export const products: Product[] = [...list].sort((a, b) => a.order - b.order);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
