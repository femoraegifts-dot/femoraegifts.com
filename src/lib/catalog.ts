/**
 * Shop catalog — DEMO DATA (prices editable here).
 *
 * There are no catalog endpoints in docs/api-contract.md yet. This file is the
 * single place to update demo products/prices until backend catalog is ready.
 */

export interface ShopCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  accent: string;
  icon: 'card' | 'ribbon' | 'holder' | 'pouch' | 'gift';
  href: string;
  sortOrder: number;
}

export type PricingMode = 'slabs' | 'fixed' | 'enquiry_only' | 'tiered';

export interface ShopVariant {
  id: string;
  sku: string;
  name: string;
  attributes: Record<string, string>;
  pricingMode: PricingMode;
  /** Display-only starting price in paise. Update prices here. */
  priceFromPaise?: number;
  isDefault?: boolean;
}

export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  baseUnit: string;
  variants: ShopVariant[];
  priceNote: string;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  isFeatured: boolean;
  isDemo: boolean;
  accent: string;
  icon: 'card' | 'ribbon' | 'holder' | 'pouch' | 'gift';
}

export interface IdCardModelOption {
  name: string;
  tier: 'Premium' | 'Medium' | 'Normal';
}

export const idCardModels: IdCardModelOption[] = [
  { name: 'Resin ID Card', tier: 'Premium' },
  { name: 'Metal ID Card', tier: 'Premium' },
  { name: 'Silicon Holder', tier: 'Medium' },
  { name: 'Plate Holder', tier: 'Medium' },
  { name: 'Parthu Holder', tier: 'Medium' },
  { name: 'ID White Double Side', tier: 'Medium' },
  { name: 'ID Black Double Side', tier: 'Medium' },
  { name: 'Hut Single Side', tier: 'Medium' },
  { name: 'Hut Double Side', tier: 'Medium' },
  { name: 'Box Holder', tier: 'Medium' },
  { name: 'Hut 4 Corner', tier: 'Medium' },
  { name: 'PVC Pouch', tier: 'Normal' },
  { name: 'Milky Pouch', tier: 'Normal' },
  { name: 'China Pouch (Vertical B1)', tier: 'Normal' },
];

export const categories: ShopCategory[] = [
  {
    id: 'cat_school',
    slug: 'school',
    name: 'School',
    description: 'ID cards, lanyards, holders and pouches for schools and institutions.',
    accent: 'from-orange-100 via-amber-50 to-white',
    icon: 'card',
    href: '/shop?category=school',
    sortOrder: 1,
  },
  {
    id: 'cat_corporate',
    slug: 'corporate',
    name: 'Corporate',
    description: 'Employee IDs, branded lanyards and corporate gifting for offices and teams.',
    accent: 'from-sky-100 via-blue-50 to-white',
    icon: 'gift',
    href: '/shop?category=corporate',
    sortOrder: 2,
  },
  {
    id: 'cat_special_event',
    slug: 'special-event',
    name: 'Special Event',
    description: 'Event passes, badges, lanyards and kits for functions, conferences and programs.',
    accent: 'from-rose-100 via-pink-50 to-white',
    icon: 'ribbon',
    href: '/shop?category=special-event',
    sortOrder: 3,
  },
];

export const products: ShopProduct[] = [
  // SCHOOL
  {
    id: 'prod_id_card',
    slug: 'custom-id-card',
    name: 'Custom School ID Card',
    categorySlug: 'school',
    shortDescription: 'Pick a model, lanyard and notch. Configure and send enquiry.',
    description: 'Printed to order for schools/organisations. Base includes 16mm lanyard and normal notch. Final quote confirmed by team.',
    highlights: ['14 models across premium, medium and normal tiers', '12mm/16mm/20mm lanyards', 'Normal/dog/oval notch', 'Enquiry-first (no online payment)'],
    baseUnit: 'card',
    variants: [
      { id: 'resin', sku: 'ID-RESIN', name: 'Resin ID Card', attributes: { tier: 'Premium' }, pricingMode: 'slabs', priceFromPaise: 9500, isDefault: true },
      { id: 'metal', sku: 'ID-METAL', name: 'Metal ID Card', attributes: { tier: 'Premium' }, pricingMode: 'slabs', priceFromPaise: 11000 },
      { id: 'silicon', sku: 'ID-SILICON', name: 'Silicon Holder', attributes: { tier: 'Medium' }, pricingMode: 'slabs', priceFromPaise: 4200 },
      { id: 'pvc', sku: 'ID-PVC', name: 'PVC Pouch', attributes: { tier: 'Normal' }, pricingMode: 'slabs', priceFromPaise: 1800 },
    ],
    priceNote: 'Demo price — update in catalog.ts. Final quote confirmed by team.',
    tags: ['id-card', 'school', 'bulk'],
    status: 'published',
    isFeatured: true,
    isDemo: true,
    accent: 'from-orange-100 via-amber-50 to-white',
    icon: 'card',
  },
  {
    id: 'prod_print_lanyard',
    slug: 'printed-lanyard',
    name: 'Printed Lanyard',
    categorySlug: 'school',
    shortDescription: 'Full-colour printed lanyard with school name/logo in 12/16/20mm.',
    description: 'Soft polyester lanyard printed with your school colours, name or logo. Standard safety clip.',
    highlights: ['Single/double side print', '12mm, 16mm, 20mm widths', 'Safety clip'],
    baseUnit: 'piece',
    variants: [
      { id: 'lanyard_12_single', sku: 'LAN-12-1S', name: '12mm · single side', attributes: { width: '12mm' }, pricingMode: 'tiered', priceFromPaise: 3200 },
      { id: 'lanyard_16_single', sku: 'LAN-16-1S', name: '16mm · single side', attributes: { width: '16mm' }, pricingMode: 'tiered', priceFromPaise: 4200, isDefault: true },
      { id: 'lanyard_20_double', sku: 'LAN-20-2S', name: '20mm · double side', attributes: { width: '20mm' }, pricingMode: 'tiered', priceFromPaise: 6500 },
    ],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['lanyard', 'school'],
    status: 'published',
    isFeatured: true,
    isDemo: true,
    accent: 'from-amber-100 via-yellow-50 to-white',
    icon: 'ribbon',
  },
  {
    id: 'prod_metal_holder',
    slug: 'metal-card-holder',
    name: 'Metal Card Holder',
    categorySlug: 'school',
    shortDescription: 'Rigid metal holder with clear window for premium finish.',
    description: 'Brushed metal holder with clear front window and reinforced slot for lanyard clip.',
    highlights: ['Brushed metal finish', 'Reinforced clip slot', 'Fits standard card sizes'],
    baseUnit: 'piece',
    variants: [
      { id: 'holder_metal_silver', sku: 'HLD-MET-SLV', name: 'Silver', attributes: { finish: 'silver' }, pricingMode: 'fixed', priceFromPaise: 12500, isDefault: true },
      { id: 'holder_metal_gold', sku: 'HLD-MET-GLD', name: 'Gold', attributes: { finish: 'gold' }, pricingMode: 'fixed', priceFromPaise: 13500 },
    ],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['holder', 'metal'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-sky-100 via-blue-50 to-white',
    icon: 'holder',
  },
  {
    id: 'prod_silicon_holder',
    slug: 'silicon-holder',
    name: 'Silicon Holder',
    categorySlug: 'school',
    shortDescription: 'Soft-touch silicon holder in school colours.',
    description: 'Flexible silicon holder that grips the card without scratching it.',
    highlights: ['Soft-touch silicon', 'School colours', 'Easy card replacement'],
    baseUnit: 'piece',
    variants: [{ id: 'holder_silicon_std', sku: 'HLD-SIL-STD', name: 'Standard', attributes: { material: 'silicon' }, pricingMode: 'fixed', priceFromPaise: 4200, isDefault: true }],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['holder', 'silicon'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-emerald-100 via-teal-50 to-white',
    icon: 'holder',
  },
  {
    id: 'prod_box_holder',
    slug: 'box-holder',
    name: 'Box Holder',
    categorySlug: 'school',
    shortDescription: 'Enclosed box holder that protects the card from dust and daily wear.',
    description: 'Sealed box holder with hinged opening. Works with standard lanyard clips.',
    highlights: ['Dust/splash resistant', 'Hinged opening', 'Standard clips'],
    baseUnit: 'piece',
    variants: [{ id: 'holder_box_std', sku: 'HLD-BOX-STD', name: 'Standard', attributes: { material: 'hard plastic' }, pricingMode: 'fixed', priceFromPaise: 3800, isDefault: true }],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['holder', 'box'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-sky-100 via-blue-50 to-white',
    icon: 'holder',
  },
  {
    id: 'prod_pvc_pouch',
    slug: 'pvc-pouch',
    name: 'PVC Pouch',
    categorySlug: 'school',
    shortDescription: 'Clear PVC pouch with stitched edge for everyday school ID cards.',
    description: 'Transparent PVC pouch with reinforced stitched edge and punched slot for lanyard.',
    highlights: ['Clear PVC front', 'Reinforced stitching', 'Vertical or horizontal'],
    baseUnit: 'piece',
    variants: [
      { id: 'pouch_pvc_vertical', sku: 'PCH-PVC-V', name: 'Vertical', attributes: { orientation: 'vertical' }, pricingMode: 'fixed', priceFromPaise: 1800, isDefault: true },
      { id: 'pouch_pvc_horizontal', sku: 'PCH-PVC-H', name: 'Horizontal', attributes: { orientation: 'horizontal' }, pricingMode: 'fixed', priceFromPaise: 1800 },
    ],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['pouch', 'pvc'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-emerald-100 via-teal-50 to-white',
    icon: 'pouch',
  },
  {
    id: 'prod_milky_pouch',
    slug: 'milky-pouch',
    name: 'Milky Pouch',
    categorySlug: 'school',
    shortDescription: 'Frosted milky pouch that softens glare and hides scratches.',
    description: 'Frosted pouch with a soft matte look. Keeps cards looking new for longer.',
    highlights: ['Frosted matte finish', 'Hides scratches', 'Standard card size'],
    baseUnit: 'piece',
    variants: [{ id: 'pouch_milky_std', sku: 'PCH-MLK-STD', name: 'Standard', attributes: { finish: 'frosted' }, pricingMode: 'fixed', priceFromPaise: 2200, isDefault: true }],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['pouch', 'milky'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-emerald-100 via-teal-50 to-white',
    icon: 'pouch',
  },

  // CORPORATE
  {
    id: 'prod_corporate_id',
    slug: 'corporate-id-card',
    name: 'Corporate ID Card',
    categorySlug: 'corporate',
    shortDescription: 'Professional employee ID cards with logo, photo and role details.',
    description: 'Custom corporate ID cards for offices, factories and teams. Branded to your organisation.',
    highlights: ['Logo + employee details', 'Premium/standard options', 'Bulk pricing'],
    baseUnit: 'card',
    variants: [
      { id: 'corp_standard', sku: 'CORP-ID-STD', name: 'Standard', attributes: { type: 'standard' }, pricingMode: 'fixed', priceFromPaise: 3500, isDefault: true },
      { id: 'corp_premium', sku: 'CORP-ID-PRM', name: 'Premium', attributes: { type: 'premium' }, pricingMode: 'fixed', priceFromPaise: 7500 },
    ],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['corporate', 'id-card'],
    status: 'published',
    isFeatured: true,
    isDemo: true,
    accent: 'from-sky-100 via-blue-50 to-white',
    icon: 'card',
  },
  {
    id: 'prod_printed_diary',
    slug: 'printed-diary',
    name: 'Printed Diary',
    categorySlug: 'corporate',
    shortDescription: 'Hardbound branded diary for staff and corporate gifting.',
    description: 'Hardbound A5 diary with printed cover, ribbon marker and 160 pages.',
    highlights: ['A5 hardbound', 'Printed cover', 'Ribbon marker'],
    baseUnit: 'piece',
    variants: [{ id: 'diary_a5', sku: 'GFT-DRY-A5', name: 'A5 hardbound', attributes: { size: 'A5' }, pricingMode: 'fixed', priceFromPaise: 25000, isDefault: true }],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['gift', 'diary', 'corporate'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-rose-100 via-pink-50 to-white',
    icon: 'gift',
  },
  {
    id: 'prod_welcome_kit',
    slug: 'welcome-kit',
    name: 'Welcome Kit',
    categorySlug: 'corporate',
    shortDescription: 'Branded welcome kit for new staff, onboarding or events.',
    description: 'Assembled welcome kit with notebook, pen, bottle and folder. Contents and branding can be customised.',
    highlights: ['Notebook, pen, bottle, folder', 'Branded packaging', 'Custom contents'],
    baseUnit: 'box',
    variants: [{ id: 'kit_standard', sku: 'GFT-KIT-STD', name: 'Standard kit', attributes: { contents: 'notebook, pen, bottle, folder' }, pricingMode: 'fixed', priceFromPaise: 85000, isDefault: true }],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['gift', 'kit', 'corporate'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-rose-100 via-pink-50 to-white',
    icon: 'gift',
  },

  // SPECIAL EVENT
  {
    id: 'prod_event_pass',
    slug: 'event-pass',
    name: 'Event Pass / Badge',
    categorySlug: 'special-event',
    shortDescription: 'Printed event passes/badges for conferences, functions and programs.',
    description: 'Custom event pass with name, role, QR/barcode option and branding. Works with lanyard or clip.',
    highlights: ['Custom design', 'Name/role/QR option', 'Fast bulk production'],
    baseUnit: 'pass',
    variants: [
      { id: 'event_pass_std', sku: 'EVT-PASS-STD', name: 'Standard pass', attributes: { type: 'standard' }, pricingMode: 'fixed', priceFromPaise: 2500, isDefault: true },
      { id: 'event_pass_premium', sku: 'EVT-PASS-PRM', name: 'Premium pass', attributes: { type: 'premium' }, pricingMode: 'fixed', priceFromPaise: 4500 },
    ],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['event', 'pass', 'badge'],
    status: 'published',
    isFeatured: true,
    isDemo: true,
    accent: 'from-rose-100 via-pink-50 to-white',
    icon: 'card',
  },
  {
    id: 'prod_event_lanyard',
    slug: 'event-lanyard',
    name: 'Event Lanyard',
    categorySlug: 'special-event',
    shortDescription: 'Branded lanyards for events, conferences and special programs.',
    description: 'Printed lanyards with event branding/name. Available in multiple widths.',
    highlights: ['Event branding', '12/16/20mm', 'Bulk orders'],
    baseUnit: 'piece',
    variants: [
      { id: 'event_lanyard_16', sku: 'EVT-LAN-16', name: '16mm printed', attributes: { width: '16mm' }, pricingMode: 'fixed', priceFromPaise: 3500, isDefault: true },
      { id: 'event_lanyard_20', sku: 'EVT-LAN-20', name: '20mm printed', attributes: { width: '20mm' }, pricingMode: 'fixed', priceFromPaise: 5000 },
    ],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['event', 'lanyard'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-amber-100 via-yellow-50 to-white',
    icon: 'ribbon',
  },
  {
    id: 'prod_event_kit',
    slug: 'event-kit',
    name: 'Event Kit',
    categorySlug: 'special-event',
    shortDescription: 'Custom event kit (badge + lanyard + essentials) for attendees.',
    description: 'Bundled event kit for conferences/programs. Contents can be customised based on event needs.',
    highlights: ['Badge + lanyard combo', 'Custom contents', 'Bulk pricing'],
    baseUnit: 'kit',
    variants: [{ id: 'event_kit_std', sku: 'EVT-KIT-STD', name: 'Standard kit', attributes: { contents: 'badge + lanyard' }, pricingMode: 'fixed', priceFromPaise: 9900, isDefault: true }],
    priceNote: 'Demo price — update in catalog.ts.',
    tags: ['event', 'kit'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-rose-100 via-pink-50 to-white',
    icon: 'gift',
  },
];

export function getCategories(): ShopCategory[] {
  return [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getCategory(slug: string): ShopCategory | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getAllProducts(): ShopProduct[] {
  return products.filter((product) => product.status === 'published');
}

export function getProduct(slug: string): ShopProduct | undefined {
  return products.find((product) => product.slug === slug && product.status === 'published');
}

export function getProductsByCategory(categorySlug: string): ShopProduct[] {
  return getAllProducts().filter((product) => product.categorySlug === categorySlug);
}

export function getFeaturedProducts(): ShopProduct[] {
  return getAllProducts().filter((product) => product.isFeatured);
}

export function getRelatedProducts(product: ShopProduct, limit = 3): ShopProduct[] {
  return getAllProducts()
    .filter((candidate) => candidate.id !== product.id)
    .sort((a, b) => {
      const aSame = a.categorySlug === product.categorySlug ? 0 : 1;
      const bSame = b.categorySlug === product.categorySlug ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, limit);
}

/** Display helper for paise prices. */
export function formatPaise(paise?: number): string {
  if (paise === undefined) return 'Price on enquiry';
  return `₹${(paise / 100).toLocaleString('en-IN', {
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

/** Show price range for products that have prices. */
export function getPriceRange(product: ShopProduct): string {
  const prices = product.variants
    .map((variant) => variant.priceFromPaise)
    .filter((price): price is number => typeof price === 'number');
  if (prices.length === 0) return 'Price on enquiry';
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  if (min === max) return `${formatPaise(min)} / ${product.baseUnit}`;
  return `${formatPaise(min)} – ${formatPaise(max)} / ${product.baseUnit}`;
}
