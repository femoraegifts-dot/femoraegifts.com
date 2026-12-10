/**
 * Shop catalog — MOCK DATA ONLY.
 *
 * There are no catalog endpoints in docs/api-contract.md yet, and the
 * femorae-backend shop tables (migration 005_shop_catalog.sql) are still
 * being built. Everything here is placeholder data flagged `isDemo`.
 *
 * TODO(slice-8): replace this module with calls to the backend catalog
 * endpoints once they are added to docs/api-contract.md. Pages import only
 * the helper functions at the bottom, so the swap stays local to this file.
 */

import { claim } from '@/config/copy';

export interface ShopCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Visual placeholder accent until the owner supplies category photography. */
  accent: string;
  icon: 'card' | 'ribbon' | 'holder' | 'pouch' | 'gift';
  /** Where the category's primary action goes. */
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
  /** Display-only starting price in paise. Never used for charging. */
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
  /** Free-text price note shown on the product page. */
  priceNote: string;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  isFeatured: boolean;
  isDemo: boolean;
  accent: string;
  icon: 'card' | 'ribbon' | 'holder' | 'pouch' | 'gift';
}

/** ID card models from the plan's business rules, used to pre-fill quotes. */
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
    id: 'cat_id_cards',
    slug: 'id-cards',
    name: 'ID Cards',
    description:
      'Resin, metal, holder and pouch models with custom lanyards and notches. Configured, priced and ordered live.',
    accent: 'from-orange-100 via-amber-50 to-white',
    icon: 'card',
    href: '/id-cards',
    sortOrder: 1,
  },
  {
    id: 'cat_lanyards',
    slug: 'lanyards',
    name: 'Lanyards',
    description:
      'Plain, printed and premium lanyards in 12mm, 16mm and 20mm widths. Sold with ID card orders or separately.',
    accent: 'from-amber-100 via-yellow-50 to-white',
    icon: 'ribbon',
    href: '/shop?category=lanyards',
    sortOrder: 2,
  },
  {
    id: 'cat_holders',
    slug: 'holders',
    name: 'Card Holders',
    description:
      'Metal, box and hut-style holders that keep cards rigid and readable through a full school year.',
    accent: 'from-sky-100 via-blue-50 to-white',
    icon: 'holder',
    href: '/shop?category=holders',
    sortOrder: 3,
  },
  {
    id: 'cat_pouches',
    slug: 'pouches',
    name: 'Pouches',
    description:
      'PVC, milky and China pouches in vertical and horizontal formats for everyday school use.',
    accent: 'from-emerald-100 via-teal-50 to-white',
    icon: 'pouch',
    href: '/shop?category=pouches',
    sortOrder: 4,
  },
  {
    id: 'cat_gifts',
    slug: 'gifts',
    name: 'Corporate Gifts',
    description:
      'Branded diaries, pens, bottles and welcome kits for schools, offices and events. Enquiry only.',
    accent: 'from-rose-100 via-pink-50 to-white',
    icon: 'gift',
    href: '/shop?category=gifts',
    sortOrder: 5,
  },
];

const idCardVariant = (
  id: string,
  name: string,
  tier: string,
  priceFromPaise: number,
  isDefault = false
): ShopVariant => ({
  id,
  sku: `ID-${id.toUpperCase()}`,
  name,
  attributes: { tier, lanyard: '16mm included', notch: 'Normal included' },
  pricingMode: 'slabs',
  priceFromPaise,
  isDefault,
});

export const products: ShopProduct[] = [
  {
    id: 'prod_id_card',
    slug: 'custom-id-card',
    name: 'Custom ID Card',
    categorySlug: 'id-cards',
    shortDescription:
      'Pick a model, lanyard and notch, choose your quantity and see the live price per card.',
    description:
      'Every ID card is printed to order with the school or organisation details supplied in the app. The base price includes a 16mm lanyard and a normal notch; wider lanyards and hook notches are added per card. Quantity 1000 and above is quoted separately by the team.',
    highlights: [
      '14 models across premium, medium and normal tiers',
      '12mm, 16mm and 20mm lanyards',
      'Normal, dog hook and oval hook notches',
      claim('advanceTerms'),
    ],
    baseUnit: 'card',
    variants: [
      idCardVariant('resin', 'Resin ID Card', 'Premium', 9500, true),
      idCardVariant('metal', 'Metal ID Card', 'Premium', 11000),
      idCardVariant('silicon', 'Silicon Holder', 'Medium', 4200),
      idCardVariant('pvc', 'PVC Pouch', 'Normal', 1800),
    ],
    priceNote:
      'Price per card depends on model and quantity slab. 1000+ cards are enquiry only.',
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
    categorySlug: 'lanyards',
    shortDescription:
      'Full-colour printed lanyard with school name or logo, in three width options.',
    description:
      'Soft polyester lanyard printed with your school colours, name or logo. Available in 12mm, 16mm and 20mm widths with a standard safety clip. Artwork is approved in the app before production.',
    highlights: [
      'Full-colour print on one or both sides',
      'Safety clip and strong stitch finish',
      'Widths: 12mm, 16mm, 20mm',
      'Minimum order applies',
    ],
    baseUnit: 'piece',
    variants: [
      {
        id: 'lanyard_12_single',
        sku: 'LAN-12-1S',
        name: '12mm · single side print',
        attributes: { width: '12mm', print: 'single side' },
        pricingMode: 'tiered',
        priceFromPaise: 3200,
      },
      {
        id: 'lanyard_16_single',
        sku: 'LAN-16-1S',
        name: '16mm · single side print',
        attributes: { width: '16mm', print: 'single side' },
        pricingMode: 'tiered',
        priceFromPaise: 4200,
        isDefault: true,
      },
      {
        id: 'lanyard_20_double',
        sku: 'LAN-20-2S',
        name: '20mm · double side print',
        attributes: { width: '20mm', print: 'double side' },
        pricingMode: 'tiered',
        priceFromPaise: 6500,
      },
    ],
    priceNote: 'Demo prices. Final lanyard pricing is confirmed with the team.',
    tags: ['lanyard', 'printed', 'school'],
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
    categorySlug: 'holders',
    shortDescription:
      'Rigid metal holder with a clear window, for organisations that need a premium finish.',
    description:
      'Brushed metal holder with a clear front window and a reinforced slot for the lanyard clip. Keeps the card rigid and readable, and survives a full school year of daily use.',
    highlights: ['Brushed metal finish', 'Reinforced clip slot', 'Fits standard card sizes'],
    baseUnit: 'piece',
    variants: [
      {
        id: 'holder_metal_silver',
        sku: 'HLD-MET-SLV',
        name: 'Silver',
        attributes: { finish: 'brushed silver' },
        pricingMode: 'fixed',
        priceFromPaise: 12500,
        isDefault: true,
      },
      {
        id: 'holder_metal_gold',
        sku: 'HLD-MET-GLD',
        name: 'Gold',
        attributes: { finish: 'brushed gold' },
        pricingMode: 'fixed',
        priceFromPaise: 13500,
      },
    ],
    priceNote: 'Demo prices. Final holder pricing is confirmed with the team.',
    tags: ['holder', 'metal', 'premium'],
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
    categorySlug: 'holders',
    shortDescription:
      'Soft-touch silicon holder in school colours, gentle on cards and lanyards.',
    description:
      'Flexible silicon holder that grips the card without scratching it. A good fit for younger students and for schools that reissue cards often.',
    highlights: ['Soft-touch silicon', 'Available in school colours', 'Easy card replacement'],
    baseUnit: 'piece',
    variants: [
      {
        id: 'holder_silicon_std',
        sku: 'HLD-SIL-STD',
        name: 'Standard',
        attributes: { material: 'silicon' },
        pricingMode: 'fixed',
        priceFromPaise: 4200,
        isDefault: true,
      },
    ],
    priceNote: 'Demo prices. Final holder pricing is confirmed with the team.',
    tags: ['holder', 'silicon', 'school'],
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
    categorySlug: 'holders',
    shortDescription:
      'Enclosed box holder that protects the card from dust, rain and daily wear.',
    description:
      'A sealed box holder with a hinged opening. Keeps the printed card clean through monsoon and sports season, and works with all standard lanyard clips.',
    highlights: ['Dust and splash resistant', 'Hinged opening', 'Works with standard clips'],
    baseUnit: 'piece',
    variants: [
      {
        id: 'holder_box_std',
        sku: 'HLD-BOX-STD',
        name: 'Standard',
        attributes: { material: 'hard plastic' },
        pricingMode: 'fixed',
        priceFromPaise: 3800,
        isDefault: true,
      },
    ],
    priceNote: 'Demo prices. Final holder pricing is confirmed with the team.',
    tags: ['holder', 'box', 'durable'],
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
    categorySlug: 'pouches',
    shortDescription:
      'Clear PVC pouch with a stitched edge, the everyday option for school ID cards.',
    description:
      'Transparent PVC pouch with a reinforced stitched edge and a punched slot for the lanyard. Sold vertically or horizontally to match the card layout.',
    highlights: ['Clear PVC front', 'Reinforced stitching', 'Vertical or horizontal'],
    baseUnit: 'piece',
    variants: [
      {
        id: 'pouch_pvc_vertical',
        sku: 'PCH-PVC-V',
        name: 'Vertical',
        attributes: { orientation: 'vertical' },
        pricingMode: 'fixed',
        priceFromPaise: 1800,
        isDefault: true,
      },
      {
        id: 'pouch_pvc_horizontal',
        sku: 'PCH-PVC-H',
        name: 'Horizontal',
        attributes: { orientation: 'horizontal' },
        pricingMode: 'fixed',
        priceFromPaise: 1800,
      },
    ],
    priceNote: 'Demo prices. Final pouch pricing is confirmed with the team.',
    tags: ['pouch', 'pvc', 'school'],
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
    categorySlug: 'pouches',
    shortDescription:
      'Frosted milky pouch that softens glare and hides scratches better than clear PVC.',
    description:
      'Frosted pouch with a soft matte look. Hides small scratches and fingerprints, which keeps cards looking new for longer in busy school corridors.',
    highlights: ['Frosted matte finish', 'Hides scratches', 'Standard card size'],
    baseUnit: 'piece',
    variants: [
      {
        id: 'pouch_milky_std',
        sku: 'PCH-MLK-STD',
        name: 'Standard',
        attributes: { finish: 'frosted' },
        pricingMode: 'fixed',
        priceFromPaise: 2200,
        isDefault: true,
      },
    ],
    priceNote: 'Demo prices. Final pouch pricing is confirmed with the team.',
    tags: ['pouch', 'milky'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-emerald-100 via-teal-50 to-white',
    icon: 'pouch',
  },
  {
    id: 'prod_printed_diary',
    slug: 'printed-diary',
    name: 'Printed Diary',
    categorySlug: 'gifts',
    shortDescription:
      'Hardbound diary with a branded cover, a common annual gift for staff and parents.',
    description:
      'Hardbound A5 diary with a printed cover, ribbon marker and 160 pages. Branding is approved before production. Enquire for cover options and page layouts.',
    highlights: ['A5 hardbound', 'Printed cover', 'Ribbon marker'],
    baseUnit: 'piece',
    variants: [
      {
        id: 'diary_a5',
        sku: 'GFT-DRY-A5',
        name: 'A5 hardbound',
        attributes: { size: 'A5', binding: 'hardbound' },
        pricingMode: 'enquiry_only',
        isDefault: true,
      },
    ],
    priceNote: 'Enquiry only. Pricing depends on quantity, cover and page count.',
    tags: ['gift', 'diary', 'corporate'],
    status: 'published',
    isFeatured: true,
    isDemo: true,
    accent: 'from-rose-100 via-pink-50 to-white',
    icon: 'gift',
  },
  {
    id: 'prod_welcome_kit',
    slug: 'welcome-kit',
    name: 'Welcome Kit',
    categorySlug: 'gifts',
    shortDescription:
      'A boxed set of branded stationery for new staff, admissions or events. Enquiry only.',
    description:
      'Assembled welcome kit with a notebook, pen, bottle and folder. Contents and branding are chosen with the team, then quoted per box.',
    highlights: ['Notebook, pen, bottle and folder', 'Branded packaging', 'Custom contents on request'],
    baseUnit: 'box',
    variants: [
      {
        id: 'kit_standard',
        sku: 'GFT-KIT-STD',
        name: 'Standard kit',
        attributes: { contents: 'notebook, pen, bottle, folder' },
        pricingMode: 'enquiry_only',
        isDefault: true,
      },
    ],
    priceNote: 'Enquiry only. Pricing depends on contents and quantity.',
    tags: ['gift', 'kit', 'corporate'],
    status: 'published',
    isFeatured: false,
    isDemo: true,
    accent: 'from-rose-100 via-pink-50 to-white',
    icon: 'gift',
  },
];

// ---------------------------------------------------------------------------
// Read helpers — the only surface the pages use.
// Swapping to API calls later only touches the bodies of these functions.
// ---------------------------------------------------------------------------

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

/** Display helper for mock paise prices. Real prices always come from the API. */
export function formatPaise(paise?: number): string {
  if (paise === undefined) return 'Price on enquiry';
  return `₹${(paise / 100).toLocaleString('en-IN', {
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Only ID cards have prices the customer may see here. Every other product is
 * quoted by the team, so the shop never shows a non-ID-card price.
 */
export function getPriceRange(product: ShopProduct): string {
  if (product.categorySlug !== 'id-cards') return 'Price on enquiry';

  const prices = product.variants
    .map((variant) => variant.priceFromPaise)
    .filter((price): price is number => typeof price === 'number');
  if (prices.length === 0) return 'Price on enquiry';
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  if (min === max) return `${formatPaise(min)} / ${product.baseUnit}`;
  return `${formatPaise(min)} – ${formatPaise(max)} / ${product.baseUnit}`;
}
