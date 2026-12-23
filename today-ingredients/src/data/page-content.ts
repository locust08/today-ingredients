/**
 * Editable text and main images of the fixed pages: the one source of the default values.
 * Editors override them in the CMS ("Pages" collection, fields "Page texts" and "Page images");
 * an empty value shows the default below. "shared" holds the sections used on several pages.
 * Line breaks: a blank line starts a new paragraph.
 *
 * After adding a key, run scripts/cms/content-model.mjs so editors see it.
 * No imports here: that script loads this file with plain Node.
 */
export type TextItem = { key: string; label: string; value: string };
export type ImageItem = { key: string; label: string; src: string; alt: string };
export type PageContent = { texts: TextItem[]; images: ImageItem[] };

const text = (key: string, label: string, value: string): TextItem => ({ key, label, value });
const image = (key: string, label: string, src: string, alt = ''): ImageItem => ({ key, label, src, alt });
const hero = (title: string, lead?: string): TextItem[] => [
  text('hero.title', 'Hero: heading', title),
  ...(lead ? [text('hero.lead', 'Hero: introduction', lead)] : []),
];
const heroImage = (src: string) => image('hero.image', 'Hero: background photo', src);

/** Numbered groups ("Milestone 2: title"): keys are `<prefix><n>.<part>`. */
const group = <P extends string>(prefix: string, name: string, parts: [P, string][], rows: Record<P, string>[]) =>
  rows.flatMap((row, i) => parts.map(([part, label]) => text(`${prefix}${i + 1}.${part}`, `${name} ${i + 1}: ${label}`, row[part])));
const titleText: ['title' | 'text', string][] = [['title', 'title'], ['text', 'text']];

export const pageContent: Record<string, PageContent> = {
  home: {
    texts: [
      text('hero.badge', 'Hero: small label', 'Trusted Breadcrumb Specialist'),
      ...hero('Malaysia’s First Breadcrumbs Manufacturer Since 1989'),
      text('hero.button1', 'Hero: first button', 'View Products'),
      text('hero.button2', 'Hero: second button', 'OEM Service'),
      text('heritage.badge', 'Our Heritage: small label', 'Our Heritage'),
      text('heritage.title', 'Our Heritage: heading', 'Industrial, foodservice, OEM and Japanese-style panko breadcrumbs made for consistent coating, crunch and colour.'),
      text('heritage.body', 'Our Heritage: text', 'Today Ingredients is Malaysia’s first breadcrumbs manufacturer, producing Halal certified UK style crumbs, harder crumbs, medium crumbs and Japanese panko for the food industry. We support Horeca operators, OEM food manufacturers, processors, importers and distributors who need reliable, consistent coating performance. Our products are designed to meet the demands of both large production lines and fast-moving kitchens. With more than forty years of experience, we continue to supply quality you can trust.'),
      text('heritage.button', 'Our Heritage: button', 'Learn About Us'),
      text('why.badge', 'Why Choose Us: small label', 'Market Leaders'),
      text('why.title', 'Why Choose Us: heading', 'Why Food Processors Choose Today Ingredients'),
      text('why.intro', 'Why Choose Us: introduction', 'Since establishing Malaysia\'s pioneering crumb line, we\'ve remained the trusted partner for regional fast-food chains, frozen food factories, and major retail packaging houses.'),
      ...group('why.card', 'Why Choose Us: card', titleText, [
        { title: 'Malaysia’s first breadcrumbs manufacturer', text: 'We set the standard in 1989 and continue to lead the local market with proven expertise.' },
        { title: 'Full range of breadcrumb styles', text: 'From UK style to Japanese panko, we produce every texture your products and menus need.' },
        { title: 'Halal and ISO certified quality', text: 'Our processes follow strict food safety and quality requirements that give buyers peace of mind.' },
        { title: 'Trusted by local and export partners', text: 'Recognised for dependable supply and long-term product quality across the region.' },
        { title: 'Consistent performance in production', text: 'Stable texture, colour and coating results that support high volume manufacturing.' },
      ]),
      text('products.badge', 'Product Highlights: small label', 'Product Highlights'),
      text('products.title', 'Product Highlights: heading', 'Engineered for Perfect Crunch'),
      text('products.intro', 'Product Highlights: introduction', 'Explore our core breadcrumb styles designed for food manufacturers, Horeca operators and distributors.'),
      text('testimonials.badge', 'Testimonials: small label', 'Industry Voices'),
      text('testimonials.title', 'Testimonials: heading', 'What Our Partners Say'),
    ],
    images: [
      image('hero.image', 'Hero: background photo (replaces the video too)', '/images/home/hero-bg.webp'),
      image('heritage.photo1', 'Our Heritage: first photo', '/images/home/about-photo-1.webp', 'Golden breaded corn dogs on skewers'),
      image('heritage.photo2', 'Our Heritage: second photo', '/images/home/about-photo-2.webp', 'Chef preparing a breadcrumb coating station'),
      image('why.photo', 'Why Choose Us: photo on card 1', '/images/home/why-card-first-manufacturer.webp', 'Hand holding a golden breaded nugget above a plate'),
    ],
  },

  'about-us': {
    texts: [
      ...hero('About Today Ingredients'),
      text('who.badge', 'Who We Are: small label', 'Pioneering Heritage'),
      text('who.title', 'Who We Are: heading', 'Who We Are'),
      text('who.body', 'Who We Are: text', [
        'Today Ingredients Sdn Bhd is Malaysia’s first breadcrumbs manufacturer, established in 1989 and trusted by both local and international food producers. We specialise in industrial breadcrumbs and Japanese-style panko under the Tastie brand, supplying Horeca operators, OEM manufacturers, food processors, importers and distributors.',
        'From our early days as a pioneer in the market to our current role as a leading Halal certified producer, we have always focused on consistent quality, safe manufacturing practices and reliable supply. Our team understands production needs, coating performance and the demands of large-scale kitchens, which allows us to deliver breadcrumbs that work well across different applications and environments.',
        'Today, our products are used across Malaysia and exported to various regions, supported by strong brand recognition, stable texture control and competitive pricing that helps businesses run efficiently.',
      ].join('\n\n')),
      text('values.badge', 'Vision and Mission: small label', 'Corporate Values'),
      text('values.title', 'Vision and Mission: heading', 'Vision and Mission'),
      text('vision.title', 'Vision: title', 'Our Vision'),
      text('vision.text', 'Vision: text', 'To supply the highest quality products to consumers at the most reasonable price and to be the leading brand in the breadcrumbs industry in Malaysia.'),
      text('mission.title', 'Mission: title', 'our Mission'),
      text('mission.text', 'Mission: text', 'To produce safe, consistent and reliable breadcrumbs that meet industry standards and customer needs.'),
      text('milestones.badge', 'Milestones: small label', 'Chronology'),
      text('milestones.title', 'Milestones: heading', 'Our Milestones'),
      ...group('milestone', 'Milestone', [['year', 'year'], ...titleText], [
        { year: '1989', title: 'Company Founded', text: 'Founded as the first breadcrumbs manufacturer in Malaysia.' },
        { year: '1990s', title: 'Capacity Expansion', text: 'Expanded production capacity substantially to serve the rapidly growing domestic Horeca and OEM food manufacturing sectors.' },
        { year: '2000s', title: 'Launch of Tastie', text: 'Introduced our signature Tastie-branded breadcrumbs to capture both local retail demand and strategic export markets.' },
        { year: '2010s', title: 'Full Range Portfolio', text: 'Launched a complete range of breadcrumbs including UK style fine, harder crumbs, medium hard blends, and authentic Japanese panko.' },
        { year: 'ISO 22000', title: 'Food Safety System', text: 'Achieved international food safety management certification to strengthen our global quality assurance and factory standardization.' },
        { year: 'Halal JAKIM', title: 'JAKIM Certified', text: 'Obtained official Halal Certification from JAKIM, ensuring all products and processes meet the highest requirements of global Muslim markets.' },
        { year: 'Today', title: 'Industry Leader', text: "Recognised as Malaysia's trusted breadcrumbs specialist with over 40 years of aggregate family and industrial expertise." },
      ]),
      text('recognition.badge', 'Certifications: small label', 'Compliance & Trust'),
      text('recognition.title', 'Certifications: heading', 'Recognition and Certifications'),
      ...group('certificate', 'Certificate', [['title', 'title'], ['subtitle', 'subtitle'], ['text', 'text']], [
        { title: 'Halal Certified', subtitle: 'BY JAKIM MALAYSIA', text: 'Ensures our products meet strict dietary and manufacturing standards required by Muslim consumers globally.' },
        { title: 'ISO 22000 Certified', subtitle: 'FOOD SAFETY MANAGEMENT', text: 'Guarantees that our food safety management systems meet demanding international specifications and preventative auditing.' },
      ]),
    ],
    images: [
      heroImage('/images/about/hero-bg.webp'),
      image('vision.photo', 'Vision: photo', '/images/about/vision-card.webp', 'Assorted breaded fried foods on a wooden board'),
      image('mission.photo', 'Mission: photo', '/images/about/mission-card.webp', 'Bowl of fine breadcrumbs beside sliced bread'),
      image('milestones.photo1', 'Milestones: first photo', '/images/about/milestones-photo-1.webp', 'Close-up of fine golden breadcrumbs'),
      image('milestones.photo2', 'Milestones: second photo', '/images/about/milestones-photo-2.webp', 'Hand dipping a dumpling into breadcrumbs'),
    ],
  },

  products: {
    texts: hero('Explore Our Breadcrumbs Range', 'We produce a complete range of breadcrumbs for Horeca, OEM manufacturers, food processors and distributors. Each style is crafted for consistent coating performance, stable colour, reliable texture and smooth production handling. Whether you need UK style crumbs for frozen processing lines or long Japanese panko for crisp frying results, we offer solutions that fit different menus and manufacturing needs'),
    images: [heroImage('/images/products/archive-hero-bg.webp')],
  },

  'oem-breadcrumbs-solution': {
    texts: [
      ...hero('OEM & Custom Breadcrumb Solutions', 'Custom breadcrumb formulations, R&D support and bulk supply for food manufacturers, central kitchens and export-ready brands.'),
      text('hero.body', 'Hero: text', [
        'Today Ingredients Sdn. Bhd. supports B2B customers that need more than standard breadcrumb supply. Through our OEM and R&D support, we work with food manufacturers, central kitchens, importers and distributors to develop breadcrumb solutions based on product type, coating system, texture, colour, cooking method and production volume.',
        'Whether you are producing frozen foods, seafood products, meat and poultry items, fast food products or Japanese-style coated foods, we can help you identify the right breadcrumb style or develop a more suitable formulation.',
      ].join('\n\n')),
      text('manufacturing.badge', 'OEM Manufacturing: small label', 'Breadcrumbs Made for Your Product and Process'),
      text('manufacturing.title', 'OEM Manufacturing: heading', 'OEM Breadcrumb Manufacturing'),
      text('manufacturing.body', 'OEM Manufacturing: text', [
        'Our OEM service is designed for food businesses that require specific breadcrumb performance. We can support requirements related to crumb size, flake shape, colour, crispiness, coating coverage, cooking method and production scale.',
        'For manufacturers using automated battering and breading lines, consistency is especially important. A suitable breadcrumb must work with the machinery, coat the product evenly and maintain quality after freezing, packing and cooking.',
      ].join('\n\n')),
      text('suitable.title', 'Suitable For: heading', 'Our Breadcrumbs Are Suitable for:'),
      text('suitable1.label', 'Suitable For: card 1', 'Food manufacturers & frozen food producers'),
      text('suitable2.label', 'Suitable For: card 2', 'Central kitchens & private-label brands'),
      text('suitable3.label', 'Suitable For: card 3', 'Seafood processors, meat & poultry processors'),
      text('suitable4.label', 'Suitable For: card 4', 'Importers, distributors & export-focused food companies'),
      text('rd.badge', 'R&D: small label', 'From Application Brief to Commercial Production'),
      text('rd.title', 'R&D: heading', 'R&D and Product Development Support'),
      text('rd.text', 'R&D: introduction', 'Our R&D process helps customers move from product idea to practical production. We work with your team to understand the final product, cooking method, coating expectations, and production requirements before recommending or developing a suitable breadcrumb.'),
      ...group('rd.step', 'R&D: step', titleText, [
        { title: 'Consultation', text: 'We begin by understanding your food product, target market, coating process, preferred texture, colour profile, cooking method and volume requirement.' },
        { title: 'Sample Formulation', text: 'Based on your requirements, we recommend a suitable breadcrumb type or discuss a custom formulation for testing.' },
        { title: 'Pilot Testing', text: 'Your team can test the breadcrumb in your production environment, including battering, breading, freezing, frying, baking, air-frying or reheating.' },
        { title: 'Commercial Scaling', text: 'Once the product meets your requirements, we support regular supply for commercial production with a focus on consistency and stable quality.' },
      ]),
      text('texture.title', 'Application Guide: heading', 'Find the Right Breadcrumb for Your Application'),
      text('compare.badge', 'Comparison Table: small label', 'Referrence Table'),
      text('compare.title', 'Comparison Table: heading', 'OEM Breadcrumb Comparison Guide'),
      text('compare.column1', 'Comparison Table: first column title', 'Requirement'),
      text('compare.column2', 'Comparison Table: second column title', 'Recommended Direction'),
      text('compare.column3', 'Comparison Table: third column title', 'Best For'),
      ...group('compare.row', 'Comparison Table: row', [['need', 'requirement'], ['direction', 'recommended direction'], ['use', 'best for']], [
        { need: 'Dense coating coverage', direction: 'Fine to medium breadcrumbs', use: 'Nuggets, patties, meat binding' },
        { need: 'Firm coating structure', direction: 'UK or harder breadcrumbs', use: 'Frozen food, poultry, meat products' },
        { need: 'Balanced crisp texture', direction: 'Medium hard breadcrumbs', use: 'Fast food, Western food, marine products' },
        { need: 'Japanese-style coating', direction: 'Japanese medium breadcrumbs', use: 'Seafood, fast food, central kitchens' },
        { need: 'Premium flaky crunch', direction: 'Japanese style breadcrumbs', use: 'Katsu, seafood, hotel and restaurant menus' },
        { need: 'Strong colour impact', direction: 'Golden or orange breadcrumbs', use: 'Frozen processed foods' },
        { need: 'Natural cooked finish', direction: 'White or pale breadcrumbs', use: 'Seafood, Japanese-style applications' },
      ]),
      text('bulk.badge', 'Bulk Supply: small label', 'OEM & Export Services'),
      text('bulk.title', 'Bulk Supply: heading', 'Bulk Supply and Logistics'),
      text('bulk.body', 'Bulk Supply: text', [
        'We support B2B customers that need stable breadcrumb supply for monthly or recurring production. Our team can discuss volume requirements, product specifications, packaging formats and delivery arrangements based on your business needs.',
        'For importers and distributors, we can also discuss product range, export supply requirements and suitable breadcrumb categories for your market.',
      ].join('\n\n')),
    ],
    images: [
      image('hero.image', 'Hero: background photo', '/images/oem/hero-bg.webp'),
      image('suitable1.photo', 'Suitable For: photo 1', '/images/oem/suitable-food-manufacturers.webp', 'Breaded chicken nuggets'),
      image('suitable2.photo', 'Suitable For: photo 2', '/images/oem/suitable-central-kitchens.webp', 'Chef dredging food in breadcrumbs'),
      image('suitable3.photo', 'Suitable For: photo 3', '/images/oem/suitable-seafood-meat-poultry.webp', 'Breaded dumplings on a tray'),
      image('suitable4.photo', 'Suitable For: photo 4', '/images/oem/suitable-importers-distributors.webp', 'Distributor stacking food cartons'),
      image('bulk.photo1', 'Bulk Supply: first photo', '/images/oem/bulk-logistics-photo-1.webp'),
      image('bulk.photo2', 'Bulk Supply: second photo', '/images/oem/bulk-logistics-photo-2.webp'),
    ],
  },

  services: {
    texts: [
      ...hero('Our Services', 'Breadcrumb supply, OEM manufacturing, R&D support and bulk export supply for food manufacturers, Horeca operators, importers and distributors.'),
      text('intro.badge', 'What We Do: small label', 'What We Do'),
      text('intro.title', 'What We Do: heading', 'Breadcrumb Solutions Since 1989'),
      text('intro.text', 'What We Do: introduction', 'Today Ingredients is Malaysia’s first breadcrumbs manufacturer, established in 1989. We are Halal and ISO 22000 certified, and supply customers across Malaysia and in export markets.'),
      ...group('service', 'Service', [...titleText, ['link', 'link label']], [
        { title: 'Breadcrumb Supply', text: 'Industrial breadcrumbs and Japanese-style panko under the Tastie brand: UK, Harder, Medium Hard, Japanese Medium and Japanese Style breadcrumbs, in a range of textures and colours.', link: 'View Products' },
        { title: 'OEM Breadcrumb Manufacturing', text: 'Breadcrumbs made for your product and process, with requirements for crumb size, flake shape, colour, crispiness, coating coverage, cooking method and production scale, including automated battering and breading lines.', link: 'OEM Solutions' },
        { title: 'R&D and Product Development', text: 'From application brief to commercial production: consultation, sample formulation, pilot testing in your production environment, and commercial scaling with consistent, stable quality.', link: 'Our R&D Process' },
        { title: 'Bulk Supply and Export', text: 'Stable supply for monthly or recurring production. We discuss volume, product specifications, packaging formats and delivery, and work with importers and distributors on export supply for their market.', link: 'Discuss Your Volume' },
      ]),
      text('process.title', 'How We Work: heading', 'How We Work With You'),
      ...group('step', 'How We Work: step', titleText, [
        { title: 'Consultation', text: 'We learn about your food product, target market, coating process, preferred texture, colour profile, cooking method and volume.' },
        { title: 'Sample Formulation', text: 'We recommend a suitable breadcrumb type or discuss a custom formulation for testing.' },
        { title: 'Pilot Testing', text: 'Your team tests the breadcrumb in your production: battering, breading, freezing, frying, baking, air-frying or reheating.' },
        { title: 'Commercial Scaling', text: 'Once the product meets your requirements, we support regular supply for commercial production.' },
      ]),
      text('cta.text', 'Closing: question', 'Not sure which service fits your product?'),
      text('cta.button', 'Closing: button', 'Contact Our Team'),
    ],
    images: [heroImage('/images/oem/hero-bg.webp')],
  },

  'contact-us': {
    texts: [
      ...hero('Get in Touch', 'We are here to support your product enquiries, OEM requirements and export needs. Reach out to our team for quotations, samples or technical information.'),
      text('details.badge', 'Contact details: small label', 'Contact Us'),
      text('details.title', 'Contact details: heading', 'Discuss Your Recipe Specs With Our Food Techs'),
    ],
    images: [heroImage('/images/contact-us/hero-bg.webp')],
  },

  gallery: {
    texts: hero('Gallery', 'View photos of our products, facilities and past activities.'),
    images: [heroImage('/images/gallery/hero-bg.webp')],
  },

  career: {
    texts: [
      ...hero('Career', 'Join a growing company with a strong foundation in Malaysia’s food industry. We welcome individuals who want to build their career in a stable, supportive and forward moving environment.'),
      text('jobs.badge', 'Open positions: small label', 'Open Positions'),
      text('jobs.title', 'Open positions: heading', 'Find Your Role At Today Ingredients'),
    ],
    images: [heroImage('/images/career/hero-bg.webp')],
  },

  articles: {
    texts: hero('Articles', 'Explore insights, tips and industry updates that support food manufacturers, Horeca operators and distributors.'),
    images: [heroImage('/images/articles/hero-bg.webp')],
  },

  'news-activity': {
    texts: hero('News and Activities', 'See what is happening at Today Ingredients, from company updates to events and internal activities.'),
    images: [heroImage('/images/news-activity/hero-bg.webp')],
  },

  'terms-and-conditions': {
    texts: [
      ...hero('Terms & Conditions', 'The terms that apply when you use the Today Ingredients website.'),
      text('intro.badge', 'Introduction: small label', 'Website Terms'),
      text('intro.title', 'Introduction: heading', 'Please Read Before Using Our Website'),
      text('intro.updated', 'Introduction: date last updated', '1 December 2026'),
      ...group('section', 'Section', titleText, [
        { title: 'About These Terms', text: 'This website is operated by Today Ingredients Sdn. Bhd. (0180913K / 198901003606) ("Today Ingredients", "we", "us"). By using this website you agree to these terms. If you do not agree, please do not use the website.' },
        { title: 'Use of the Website', text: 'You may browse this website and share links to its pages for your own business or personal use. You must not use the website in a way that breaks the law, harms the website or other users, or tries to gain unauthorised access to our systems.' },
        { title: 'Product Information', text: 'Product descriptions, photos, specifications and application suggestions on this website are for general information. Actual products may vary in colour, texture and packaging. Please contact us to confirm specifications, availability and suitability for your application before you order.\n\nPhotos may show serving or application suggestions that are not part of the product.' },
        { title: 'Enquiries, Quotations and Orders', text: 'Sending an enquiry or application through this website does not create a contract. Prices, quotations, samples and orders are subject to separate written confirmation from Today Ingredients and the terms agreed in that confirmation.' },
        { title: 'Intellectual Property', text: 'The content of this website, including text, logos, the Today and Tastie brand names, product photos and design, belongs to Today Ingredients or is used with permission. You may not copy, change or use it for commercial purposes without our written permission.\n\nSome images on this website are sourced from Freepik, Unsplash and Flaticon and are used under their terms. If you have a concern about the use of an image, please contact us.' },
        { title: 'Links to Other Websites', text: 'This website may link to websites run by others. We are not responsible for their content or how they handle your information.' },
        { title: 'Personal Data', text: 'When you send an enquiry or a job application, we use the details you give us only to respond to you or to assess your application. We handle personal data in line with the Personal Data Protection Act 2010 (Malaysia). To ask about, correct or remove your data, contact us using the details below.' },
        { title: 'Limitation of Liability', text: 'We aim to keep the information on this website accurate and up to date, but we do not guarantee that it is complete or free of errors, or that the website will always be available. To the extent the law allows, Today Ingredients is not liable for any loss arising from the use of this website or reliance on its content.' },
        { title: 'Changes to These Terms', text: 'We may update these terms from time to time. The date at the top of this page shows when they last changed. Continuing to use the website after a change means you accept the updated terms.' },
        { title: 'Governing Law', text: 'These terms are governed by the laws of Malaysia, and the courts of Malaysia have jurisdiction over any dispute about them.' },
      ]),
      text('contact.title', 'Contact box: heading', 'Questions About These Terms?'),
      text('contact.button', 'Contact box: button', 'Contact Us'),
    ],
    images: [heroImage('/images/contact-us/hero-bg.webp')],
  },

  shared: {
    texts: [
      text('enquiry.badge', 'Enquiry section: small label', 'Contact Us'),
      text('enquiry.title', 'Enquiry section: heading', 'Discuss Your Recipe Specs With Our Food Techs'),
      text('enquiry.text', 'Enquiry section: text', 'Get in touch with our team for product details, quotations or export enquiries. Whether you require standard grades, specific colors, or customized packaging, our R&D lab is ready to formulate your ideal solution.'),
      text('cta.badge', 'Range banner: small label', 'Explore Our Range'),
      text('cta.title', 'Range banner: heading', 'Find the Right Breadcrumb\nfor Your Product'),
      text('cta.button', 'Range banner: button', 'View Our Products'),
    ],
    images: [
      image('enquiry.image', 'Enquiry section: background photo', '/images/home/enquiry-bg.webp'),
      image('cta.image', 'Range banner: background photo', '/images/shared/footer-cta-bg.webp'),
    ],
  },
};
