/**
 * PLACEHOLDER articles for the Articles section, written for review so the archive and post pages
 * can be seen with content. They use only facts already on the site (product range, OEM comparison
 * guide, R&D steps) plus general coating know-how. Replace or unpublish them in the EmDash admin
 * when the client supplies real articles. While `postsAreExamples` (src/data/posts.ts) is true,
 * the archive shows a note saying the articles are examples.
 *
 * Body format: one string per paragraph; a string starting with "## " is a subheading.
 */
export type PlaceholderArticle = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  image: string;
  imageAlt: string;
  body: string[];
};

export const placeholderArticles: PlaceholderArticle[] = [
  {
    slug: 'choosing-the-right-breadcrumb-for-your-product',
    title: 'Choosing the Right Breadcrumb for Your Product',
    excerpt: 'Texture, colour and cooking method all shape which breadcrumb works best. A quick guide to matching crumb style to your application.',
    publishedAt: '2026-11-24T02:00:00.000Z',
    image: '/images/gallery/photos/applications-golden-nuggets.webp',
    imageAlt: 'Golden breaded nuggets in a wire basket',
    body: [
      'The right breadcrumb does more than add crunch. It shapes how a product looks on the shelf, how it holds up in the freezer and how it eats after frying, baking or air-frying. Start with the result you want, then work back to the crumb.',
      '## Start with the coating you need',
      'For dense coating coverage on nuggets, patties and formed meat, fine to medium breadcrumbs give an even, closed surface. When the coating has to stay firm through freezing and handling, UK or harder breadcrumbs are a common choice for frozen food, poultry and meat products.',
      'A balanced, crisp bite for fast food, Western food and marine products often comes from medium hard breadcrumbs. For a Japanese-style finish, Japanese medium or Japanese style (panko) breadcrumbs give a lighter, flakier crunch that suits seafood, katsu and restaurant menus.',
      '## Think about colour',
      'Golden or orange breadcrumbs give strong colour impact, which helps frozen processed foods look cooked and appetising straight from the pack. White or pale breadcrumbs keep a natural cooked finish that suits seafood and Japanese-style dishes.',
      '## Test it in your process',
      'The best way to confirm a choice is to test it on your own line and cooking method. Our team can recommend a starting point and arrange samples for trials.',
    ],
  },
  {
    slug: 'panko-vs-regular-breadcrumbs',
    title: 'Panko vs Regular Breadcrumbs: What Is the Difference?',
    excerpt: 'Japanese-style panko and regular breadcrumbs behave very differently in the fryer. Here is how flake shape changes texture, oil pick-up and appearance.',
    publishedAt: '2026-11-17T02:00:00.000Z',
    image: '/images/gallery/photos/products-white-panko.webp',
    imageAlt: 'White panko breadcrumbs in a wooden spoon',
    body: [
      'Panko and regular breadcrumbs are both made from bread, but the way they are produced gives them a very different shape, and that shape changes everything about the final coating.',
      '## Flake shape and texture',
      'Panko has larger, elongated flakes with an open structure. It gives a light, airy crunch and a rough, textured surface. Regular breadcrumbs are smaller and more granular, so they form a denser, more even coating.',
      '## How they cook',
      'Because of its open structure, panko stays crisp and looks generous on the plate, which suits katsu, tempura-style seafood and premium menu items. Regular breadcrumbs give consistent coverage and a firmer bite, which is useful for formed products and items that are frozen and reheated.',
      '## Which one to use',
      'Choose panko when appearance and a light crunch are the priority. Choose regular breadcrumbs when you need even coverage, a firm structure and a consistent result across large production runs. Many manufacturers use both across their range.',
    ],
  },
  {
    slug: 'getting-a-consistent-coating-on-automated-lines',
    title: 'Getting a Consistent Coating on Automated Breading Lines',
    excerpt: 'On automated battering and breading lines, the breadcrumb has to work with the machinery as well as the product. What to check for even, repeatable coverage.',
    publishedAt: '2026-11-10T02:00:00.000Z',
    image: '/images/gallery/photos/applications-coating-prawns.webp',
    imageAlt: 'Prawns being coated in breadcrumbs',
    body: [
      'For manufacturers using automated battering and breading lines, consistency is everything. A suitable breadcrumb must flow well through the machinery, coat each piece evenly and keep its quality after freezing, packing and cooking.',
      '## Match crumb size to the applicator',
      'Crumb size and flake shape affect how breadcrumbs flow and how much sticks to each piece. Very large flakes can bridge or clump in some applicators, while very fine crumbs may give a thin, flat coating. Testing on your own equipment is the quickest way to find the right balance.',
      '## Watch batter and pick-up',
      'The batter or pre-dust sets how much breadcrumb the product picks up. Keeping batter viscosity and temperature stable through a shift helps keep coating weight and appearance consistent from the first pack to the last.',
      '## Plan for freezing and cooking',
      'A good coating should stay on the product through freezing, handling and transport, and still cook up crisp. Trials should cover the full journey, including the way your customers will cook the product.',
    ],
  },
  {
    slug: 'breadcrumbs-for-frozen-food',
    title: 'Breadcrumbs for Frozen Food: Keeping the Crunch',
    excerpt: 'Frozen coated products face moisture, handling and reheating. How breadcrumb choice helps them stay crisp from the freezer to the plate.',
    publishedAt: '2026-11-03T02:00:00.000Z',
    image: '/images/gallery/photos/applications-crumbed-skewers.webp',
    imageAlt: 'Crumbed skewers fresh from the fryer',
    body: [
      'Frozen coated foods have a tough journey: par-frying, freezing, storage, transport and finally reheating in an oven, fryer or air fryer. The coating has to survive all of it and still deliver a crisp bite.',
      '## Choose a firmer structure',
      'UK and harder breadcrumbs keep a firm coating structure that resists breaking during freezing and handling. This makes them a common choice for frozen poultry, meat and processed foods.',
      '## Use colour to your advantage',
      'Golden or orange breadcrumbs help frozen products look evenly cooked, even when they are reheated in an oven or air fryer rather than deep-fried.',
      '## Test the final cooking method',
      'A coating that works in a deep fryer may behave differently in an air fryer. Include every cooking method on your pack instructions in your trials, so your customers get the same result at home.',
    ],
  },
  {
    slug: 'from-idea-to-production-our-rd-process',
    title: 'From Idea to Production: How Our R&D Process Works',
    excerpt: 'Developing a custom breadcrumb follows four clear steps, from the first consultation to regular commercial supply.',
    publishedAt: '2026-10-27T02:00:00.000Z',
    image: '/images/gallery/photos/applications-chef-preparation.webp',
    imageAlt: 'Chef preparing a breading station',
    body: [
      'Our R&D process helps customers move from a product idea to practical production. It follows four steps, so both teams know what happens next.',
      '## 1. Consultation',
      'We start by understanding your food product, target market, coating process, preferred texture, colour profile, cooking method and volume requirement.',
      '## 2. Sample formulation',
      'Based on your requirements, we recommend a suitable breadcrumb type or discuss a custom formulation for testing.',
      '## 3. Pilot testing',
      'Your team tests the breadcrumb in your own production environment, including battering, breading, freezing, frying, baking, air-frying or reheating.',
      '## 4. Commercial scaling',
      'Once the product meets your requirements, we support regular supply for commercial production with a focus on consistency and stable quality.',
    ],
  },
  {
    slug: 'what-halal-and-iso-22000-certification-mean-for-buyers',
    title: 'What Halal and ISO 22000 Certification Mean for Buyers',
    excerpt: 'Certifications are a quick way to check a supplier. A short guide to what Halal and ISO 22000 cover when you source breadcrumbs.',
    publishedAt: '2026-10-20T02:00:00.000Z',
    image: '/images/gallery/photos/operations-loading-shipment.webp',
    imageAlt: 'Team loading cartons for shipment',
    body: [
      'When you source an ingredient for your own products, your supplier’s standards become part of your product. Certifications give buyers a quick, independent check.',
      '## Halal certification',
      'Halal certification shows that products meet the dietary and manufacturing requirements expected by Muslim consumers. For food manufacturers and exporters serving these markets, a Halal-certified ingredient supply is often essential.',
      '## ISO 22000',
      'ISO 22000 is an international standard for food safety management systems. It covers how hazards are identified and controlled across production, with regular auditing.',
      '## Why it matters for your business',
      'Working with a certified supplier simplifies your own audits and customer approvals, and supports export to markets with strict requirements. Today Ingredients is Halal and ISO 22000 certified.',
    ],
  },
];
