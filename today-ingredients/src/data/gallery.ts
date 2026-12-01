/**
 * Gallery photos. The footer annotation on Figma 2010:722 says the Gallery "Can generate":
 * there is no design or client photo set for it, so it uses photos already on the site
 * (client product shoot and the design's stock photos), resized into /images/gallery/photos/
 * (`<name>.jpg` up to 1600px for the viewer, `<name>-thumb.jpg` up to 800px for the grid).
 * Replace or extend this list when the client sends facility and event photos.
 */
export type GalleryCategory = 'products' | 'applications' | 'operations';

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'products', label: 'Products' },
  { id: 'applications', label: 'Food Applications' },
  { id: 'operations', label: 'Operations & Logistics' },
];

export type GalleryPhoto = { file: string; category: GalleryCategory; alt: string };

export const galleryPhotos: GalleryPhoto[] = [
  { file: 'products-white-panko', category: 'products', alt: 'White panko breadcrumbs in a wooden spoon' },
  { file: 'applications-golden-nuggets', category: 'applications', alt: 'Golden breaded nuggets in a wire basket' },
  { file: 'operations-loading-shipment', category: 'operations', alt: 'Team loading cartons for shipment' },
  { file: 'products-golden-crumbs', category: 'products', alt: 'Golden breadcrumbs in a wooden spoon' },
  { file: 'applications-crumbed-skewers', category: 'applications', alt: 'Crumbed skewers fresh from the fryer' },
  { file: 'operations-bulk-bags', category: 'operations', alt: 'Breadcrumbs scooped from bulk bags' },
  { file: 'products-coated-prawns', category: 'products', alt: 'Prawns coated in breadcrumbs of different colours' },
  { file: 'applications-coating-prawns', category: 'applications', alt: 'Prawns being coated in breadcrumbs' },
  { file: 'products-golden-orange-mix', category: 'products', alt: 'Golden orange breadcrumb mix in a wooden spoon' },
  { file: 'operations-crumb-tray', category: 'operations', alt: 'Tray of fresh breadcrumbs' },
  { file: 'applications-chef-preparation', category: 'applications', alt: 'Chef preparing a breading station' },
  { file: 'products-light-orange-flakes', category: 'products', alt: 'Light orange breadcrumb flakes in a wooden spoon' },
  { file: 'applications-coating-seafood-balls', category: 'applications', alt: 'Seafood balls being rolled in breadcrumbs' },
  { file: 'operations-kitchen-production', category: 'operations', alt: 'Cook frying breaded food in a commercial kitchen' },
  { file: 'products-orange-fine', category: 'products', alt: 'Fine orange breadcrumbs in a wooden spoon' },
  { file: 'applications-breading-chicken', category: 'applications', alt: 'Chicken fillets being breaded by hand' },
  { file: 'applications-deep-frying', category: 'applications', alt: 'Breaded food deep frying in oil' },
  { file: 'operations-retail-chiller', category: 'operations', alt: 'Shopper choosing frozen food from a retail chiller' },
  { file: 'applications-hand-breading', category: 'applications', alt: 'Hand pressing breadcrumbs onto food' },
  { file: 'products-tastie-panko-pack', category: 'products', alt: 'Tastie 1kg panko breadcrumbs pack' },
];

export const galleryImage = (p: GalleryPhoto, thumb = false) =>
  `/images/gallery/photos/${p.file}${thumb ? '-thumb' : ''}.jpg`;
