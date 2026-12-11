/**
 * Shop catalog — generated from website/src/lib/Femorae_Product_Catalogue.xlsx
 * Prices are not set yet (enquiry). Update variant priceFromPaise (paise) when ready.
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
  subcategories: string[];
}

export type PricingMode = 'slabs' | 'fixed' | 'enquiry_only' | 'tiered';

export interface ShopVariant {
  id: string;
  sku: string;
  name: string;
  attributes: Record<string, string>;
  pricingMode: PricingMode;
  priceFromPaise?: number;
  isDefault?: boolean;
}

export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  subcategory: string;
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
    "id": "cat_school",
    "slug": "school",
    "name": "School",
    "description": "Stationery, gifts, ID cards and mementos for schools and institutions.",
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card",
    "href": "/shop?category=school",
    "sortOrder": 1,
    "subcategories": [
      "Stationery",
      "Gifts",
      "ID Cards",
      "Mementos"
    ]
  },
  {
    "id": "cat_corporate",
    "slug": "corporate",
    "name": "Corporate",
    "description": "Corporate gifts, ID cards and stationery for offices and teams.",
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift",
    "href": "/shop?category=corporate",
    "sortOrder": 2,
    "subcategories": [
      "Corporate Gifts",
      "ID Cards",
      "Stationery"
    ]
  },
  {
    "id": "cat_special",
    "slug": "special-event",
    "name": "Special Events",
    "description": "Birthday, anniversary, festival and seasonal gifting for every occasion.",
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift",
    "href": "/shop?category=special-event",
    "sortOrder": 3,
    "subcategories": [
      "Birthday Gifts",
      "Anniversary Gifts",
      "Christmas Gifts",
      "Diwali Gifts",
      "Eid Gifts",
      "Ramadan Gifts",
      "Other Seasonal & Life Events"
    ]
  }
];

export const products: ShopProduct[] = [
  {
    "id": "p_1",
    "slug": "container-style-desk-organizer",
    "name": "Container-style desk organizer",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Multi-compartment; school colours; logo printing",
    "description": "Multi-compartment; school colours; logo printing. Student gift sets, classroom desk use",
    "highlights": [
      "Multi-compartment; school colours; logo printing",
      "Student gift sets, classroom desk use",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_1_1",
        "sku": "SKU-0001",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": true,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_2",
    "slug": "pencil-box-pencil-case",
    "name": "Pencil box / pencil case",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Hard case, fabric, pop-up, double-decker; name printing",
    "description": "Hard case, fabric, pop-up, double-decker; name printing. School reopening, student gifts",
    "highlights": [
      "Hard case, fabric, pop-up, double-decker; name printing",
      "School reopening, student gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_2_1",
        "sku": "SKU-0002",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_3",
    "slug": "cartoon-pencil-sharpener",
    "name": "Cartoon pencil sharpener",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Manual or battery-operated; animal/cartoon shapes",
    "description": "Manual or battery-operated; animal/cartoon shapes. Kids' gift packs",
    "highlights": [
      "Manual or battery-operated; animal/cartoon shapes",
      "Kids' gift packs",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_3_1",
        "sku": "SKU-0003",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_4",
    "slug": "electric-pencil-sharpener",
    "name": "Electric pencil sharpener",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "USB or battery-operated; safety cover",
    "description": "USB or battery-operated; safety cover. Premium student gifts",
    "highlights": [
      "USB or battery-operated; safety cover",
      "Premium student gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_4_1",
        "sku": "SKU-0004",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_5",
    "slug": "gel-pen-set",
    "name": "Gel pen set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "3D toppers, pastel, glitter, multicolour",
    "description": "3D toppers, pastel, glitter, multicolour. Student kits, competitions",
    "highlights": [
      "3D toppers, pastel, glitter, multicolour",
      "Student kits, competitions",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_5_1",
        "sku": "SKU-0005",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_6",
    "slug": "fountain-pen-premium-pen",
    "name": "Fountain pen / premium pen",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Student-grade; name engraving",
    "description": "Student-grade; name engraving. Achievement gifts",
    "highlights": [
      "Student-grade; name engraving",
      "Achievement gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_6_1",
        "sku": "SKU-0006",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_7",
    "slug": "highlighter-set",
    "name": "Highlighter set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Pastel, dual-tip, mini sets",
    "description": "Pastel, dual-tip, mini sets. Study kits",
    "highlights": [
      "Pastel, dual-tip, mini sets",
      "Study kits",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_7_1",
        "sku": "SKU-0007",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_8",
    "slug": "colour-pencil-set",
    "name": "Colour pencil set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "12/24/36 colours; branded box",
    "description": "12/24/36 colours; branded box. Art kits, school gifts",
    "highlights": [
      "12/24/36 colours; branded box",
      "Art kits, school gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_8_1",
        "sku": "SKU-0008",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_9",
    "slug": "sketch-pen-marker-set",
    "name": "Sketch pen / marker set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Washable, brush-tip, dual-tip",
    "description": "Washable, brush-tip, dual-tip. Art kits",
    "highlights": [
      "Washable, brush-tip, dual-tip",
      "Art kits",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_9_1",
        "sku": "SKU-0009",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_10",
    "slug": "crayon-set",
    "name": "Crayon set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Wax, twistable, jumbo",
    "description": "Wax, twistable, jumbo. Kindergarten gifts",
    "highlights": [
      "Wax, twistable, jumbo",
      "Kindergarten gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_10_1",
        "sku": "SKU-0010",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_11",
    "slug": "eraser-collection",
    "name": "Eraser collection",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Shaped, puzzle, scented-style (non-food), dust-free",
    "description": "Shaped, puzzle, scented-style (non-food), dust-free. Kids' stationery kits",
    "highlights": [
      "Shaped, puzzle, scented-style (non-food), dust-free",
      "Kids' stationery kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_11_1",
        "sku": "SKU-0011",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_12",
    "slug": "correction-tape",
    "name": "Correction tape",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Mini, character-shaped",
    "description": "Mini, character-shaped. Student kits",
    "highlights": [
      "Mini, character-shaped",
      "Student kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_12_1",
        "sku": "SKU-0012",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_13",
    "slug": "sticky-notes-and-page-flags",
    "name": "Sticky notes and page flags",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Assorted shapes, pastel, custom cover",
    "description": "Assorted shapes, pastel, custom cover. Study kits",
    "highlights": [
      "Assorted shapes, pastel, custom cover",
      "Study kits",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_13_1",
        "sku": "SKU-0013",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_14",
    "slug": "notebook-diary",
    "name": "Notebook / diary",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "A5/A4, ruled, unruled, subject-wise; school logo/name",
    "description": "A5/A4, ruled, unruled, subject-wise; school logo/name. School reopening, student gifts",
    "highlights": [
      "A5/A4, ruled, unruled, subject-wise; school logo/name",
      "School reopening, student gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_14_1",
        "sku": "SKU-0014",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_15",
    "slug": "personalized-notebook",
    "name": "Personalized notebook",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Student name, photo, class, school logo",
    "description": "Student name, photo, class, school logo. Welcome kits, prizes",
    "highlights": [
      "Student name, photo, class, school logo",
      "Welcome kits, prizes",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_15_1",
        "sku": "SKU-0015",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_16",
    "slug": "geometry-box",
    "name": "Geometry box",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Basic, premium, compass set; branded sleeve",
    "description": "Basic, premium, compass set; branded sleeve. Middle/high school kits",
    "highlights": [
      "Basic, premium, compass set; branded sleeve",
      "Middle/high school kits",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_16_1",
        "sku": "SKU-0016",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_17",
    "slug": "ruler-and-stencil-set",
    "name": "Ruler and stencil set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Flexible, geometry, creative stencil",
    "description": "Flexible, geometry, creative stencil. Student kits",
    "highlights": [
      "Flexible, geometry, creative stencil",
      "Student kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_17_1",
        "sku": "SKU-0017",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_18",
    "slug": "mini-stapler-set",
    "name": "Mini stapler set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Stapler, remover, staples; compact case",
    "description": "Stapler, remover, staples; compact case. Desk stationery kits",
    "highlights": [
      "Stapler, remover, staples; compact case",
      "Desk stationery kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_18_1",
        "sku": "SKU-0018",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_19",
    "slug": "tape-dispenser",
    "name": "Tape dispenser",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Mini desktop or handheld",
    "description": "Mini desktop or handheld. Desk kits",
    "highlights": [
      "Mini desktop or handheld",
      "Desk kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_19_1",
        "sku": "SKU-0019",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_20",
    "slug": "scissors",
    "name": "Scissors",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Child-safe rounded-tip; assorted sizes",
    "description": "Child-safe rounded-tip; assorted sizes. Primary stationery kits",
    "highlights": [
      "Child-safe rounded-tip; assorted sizes",
      "Primary stationery kits",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_20_1",
        "sku": "SKU-0020",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_21",
    "slug": "pencil-grip-set",
    "name": "Pencil grip set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Ergonomic assorted colours",
    "description": "Ergonomic assorted colours. Early-learning kits",
    "highlights": [
      "Ergonomic assorted colours",
      "Early-learning kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_21_1",
        "sku": "SKU-0021",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_22",
    "slug": "bookmark",
    "name": "Bookmark",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Acrylic, magnetic, tassel, printed; name customization",
    "description": "Acrylic, magnetic, tassel, printed; name customization. Reading rewards",
    "highlights": [
      "Acrylic, magnetic, tassel, printed; name customization",
      "Reading rewards",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_22_1",
        "sku": "SKU-0022",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_23",
    "slug": "book-cover-and-label-set",
    "name": "Book cover and label set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Reusable covers, name labels, subject labels",
    "description": "Reusable covers, name labels, subject labels. School reopening",
    "highlights": [
      "Reusable covers, name labels, subject labels",
      "School reopening",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_23_1",
        "sku": "SKU-0023",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_24",
    "slug": "desk-calendar",
    "name": "Desk calendar",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Academic year, school events, custom branding",
    "description": "Academic year, school events, custom branding. Teacher/student desk gifts",
    "highlights": [
      "Academic year, school events, custom branding",
      "Teacher/student desk gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_24_1",
        "sku": "SKU-0024",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_25",
    "slug": "reading-ruler-page-guide",
    "name": "Reading ruler / page guide",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Colour overlay, magnifier ruler",
    "description": "Colour overlay, magnifier ruler. Reading support kits",
    "highlights": [
      "Colour overlay, magnifier ruler",
      "Reading support kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_25_1",
        "sku": "SKU-0025",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_26",
    "slug": "lcd-writing-tablet",
    "name": "LCD writing tablet",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "8.5/10/12-inch; lock function; custom sleeve",
    "description": "8.5/10/12-inch; lock function; custom sleeve. Creative student gifts",
    "highlights": [
      "8.5/10/12-inch; lock function; custom sleeve",
      "Creative student gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_26_1",
        "sku": "SKU-0026",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_27",
    "slug": "reusable-notebook",
    "name": "Reusable notebook",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Wipe-clean or erasable pages",
    "description": "Wipe-clean or erasable pages. Study and creative kits",
    "highlights": [
      "Wipe-clean or erasable pages",
      "Study and creative kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_27_1",
        "sku": "SKU-0027",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_28",
    "slug": "watercolour-kit",
    "name": "Watercolour kit",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Paint palette, brush, paper; beginner set",
    "description": "Paint palette, brush, paper; beginner set. Art competitions, student gifts",
    "highlights": [
      "Paint palette, brush, paper; beginner set",
      "Art competitions, student gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_28_1",
        "sku": "SKU-0028",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_29",
    "slug": "diy-craft-kit",
    "name": "DIY craft kit",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Paper craft, origami, clay, basic making kit",
    "description": "Paper craft, origami, clay, basic making kit. Activity gifts",
    "highlights": [
      "Paper craft, origami, clay, basic making kit",
      "Activity gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_29_1",
        "sku": "SKU-0029",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_30",
    "slug": "calligraphy-lettering-set",
    "name": "Calligraphy / lettering set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Brush pens, practice pad, guide",
    "description": "Brush pens, practice pad, guide. Creative learning kits",
    "highlights": [
      "Brush pens, practice pad, guide",
      "Creative learning kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_30_1",
        "sku": "SKU-0030",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_31",
    "slug": "desk-pen-holder",
    "name": "Desk pen holder",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Single or multi-compartment; custom name/logo",
    "description": "Single or multi-compartment; custom name/logo. Desk gift sets",
    "highlights": [
      "Single or multi-compartment; custom name/logo",
      "Desk gift sets",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_31_1",
        "sku": "SKU-0031",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_32",
    "slug": "rotating-pen-organizer",
    "name": "Rotating pen organizer",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "360-degree multi-section design",
    "description": "360-degree multi-section design. Premium desk gifts",
    "highlights": [
      "360-degree multi-section design",
      "Premium desk gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_32_1",
        "sku": "SKU-0032",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_33",
    "slug": "study-timer",
    "name": "Study timer",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Visual timer or digital Pomodoro timer",
    "description": "Visual timer or digital Pomodoro timer. Study-focused gifts",
    "highlights": [
      "Visual timer or digital Pomodoro timer",
      "Study-focused gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_33_1",
        "sku": "SKU-0033",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_34",
    "slug": "book-reading-light",
    "name": "Book reading light",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Clip-on rechargeable LED",
    "description": "Clip-on rechargeable LED. Reading kits",
    "highlights": [
      "Clip-on rechargeable LED",
      "Reading kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_34_1",
        "sku": "SKU-0034",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_35",
    "slug": "digital-desk-clock",
    "name": "Digital desk clock",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Clock, alarm, temperature display",
    "description": "Clock, alarm, temperature display. Premium student gifts",
    "highlights": [
      "Clock, alarm, temperature display",
      "Premium student gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_35_1",
        "sku": "SKU-0035",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_36",
    "slug": "calculator",
    "name": "Calculator",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Basic or scientific, age-appropriate",
    "description": "Basic or scientific, age-appropriate. School stationery kits",
    "highlights": [
      "Basic or scientific, age-appropriate",
      "School stationery kits",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_36_1",
        "sku": "SKU-0036",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_37",
    "slug": "school-bag-tag",
    "name": "School bag tag",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Acrylic, PVC, silicone; student name",
    "description": "Acrylic, PVC, silicone; student name. Welcome kits",
    "highlights": [
      "Acrylic, PVC, silicone; student name",
      "Welcome kits",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_37_1",
        "sku": "SKU-0037",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_38",
    "slug": "stationery-pouch",
    "name": "Stationery pouch",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Fabric, EVA, transparent; custom print",
    "description": "Fabric, EVA, transparent; custom print. Student kits",
    "highlights": [
      "Fabric, EVA, transparent; custom print",
      "Student kits",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_38_1",
        "sku": "SKU-0038",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_39",
    "slug": "mini-whiteboard-set",
    "name": "Mini whiteboard set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Board, marker, eraser; reusable",
    "description": "Board, marker, eraser; reusable. Early-learning kits",
    "highlights": [
      "Board, marker, eraser; reusable",
      "Early-learning kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_39_1",
        "sku": "SKU-0039",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_40",
    "slug": "flash-cards",
    "name": "Flash cards",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Alphabet, numbers, vocabulary, subject topics",
    "description": "Alphabet, numbers, vocabulary, subject topics. Learning kits",
    "highlights": [
      "Alphabet, numbers, vocabulary, subject topics",
      "Learning kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_40_1",
        "sku": "SKU-0040",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_41",
    "slug": "educational-puzzle-set",
    "name": "Educational puzzle set",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Jigsaw, tangram, brain teasers",
    "description": "Jigsaw, tangram, brain teasers. Activity gifts",
    "highlights": [
      "Jigsaw, tangram, brain teasers",
      "Activity gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_41_1",
        "sku": "SKU-0041",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_42",
    "slug": "mini-thermal-printer",
    "name": "Mini thermal printer",
    "categorySlug": "school",
    "subcategory": "Stationery",
    "shortDescription": "Bluetooth; compatible paper rolls; check app/support",
    "description": "Bluetooth; compatible paper rolls; check app/support. Premium student gifts",
    "highlights": [
      "Bluetooth; compatible paper rolls; check app/support",
      "Premium student gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_42_1",
        "sku": "SKU-0042",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_43",
    "slug": "personalized-water-bottle",
    "name": "Personalized water bottle",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Stainless steel, insulated, plastic; name/school logo",
    "description": "Stainless steel, insulated, plastic; name/school logo. Annual day, reopening, student gifts",
    "highlights": [
      "Stainless steel, insulated, plastic; name/school logo",
      "Annual day, reopening, student gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_43_1",
        "sku": "SKU-0043",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": true,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_44",
    "slug": "lunch-box",
    "name": "Lunch box",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Single/multi-compartment; insulated options",
    "description": "Single/multi-compartment; insulated options. School reopening, student gifts",
    "highlights": [
      "Single/multi-compartment; insulated options",
      "School reopening, student gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_44_1",
        "sku": "SKU-0044",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_45",
    "slug": "lunch-bag",
    "name": "Lunch bag",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Insulated fabric; school branding",
    "description": "Insulated fabric; school branding. Welcome kits",
    "highlights": [
      "Insulated fabric; school branding",
      "Welcome kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_45_1",
        "sku": "SKU-0045",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_46",
    "slug": "school-backpack",
    "name": "School backpack",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Multiple sizes; logo/name customization",
    "description": "Multiple sizes; logo/name customization. Student awards, reopening",
    "highlights": [
      "Multiple sizes; logo/name customization",
      "Student awards, reopening",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_46_1",
        "sku": "SKU-0046",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_47",
    "slug": "mini-bluetooth-speaker",
    "name": "Mini Bluetooth speaker",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Portable; branded sleeve; verify warranty",
    "description": "Portable; branded sleeve; verify warranty. Premium prizes",
    "highlights": [
      "Portable; branded sleeve; verify warranty",
      "Premium prizes",
      "Priority: Low"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_47_1",
        "sku": "SKU-0047",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_48",
    "slug": "mini-digital-camera",
    "name": "Mini digital camera",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Child-friendly; memory card and warranty checks",
    "description": "Child-friendly; memory card and warranty checks. Special achievement gifts",
    "highlights": [
      "Child-friendly; memory card and warranty checks",
      "Special achievement gifts",
      "Priority: Low"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_48_1",
        "sku": "SKU-0048",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_49",
    "slug": "rechargeable-mini-fan",
    "name": "Rechargeable mini fan",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Portable; safety and battery checks",
    "description": "Portable; safety and battery checks. Seasonal student gifts",
    "highlights": [
      "Portable; safety and battery checks",
      "Seasonal student gifts",
      "Priority: Low"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_49_1",
        "sku": "SKU-0049",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_50",
    "slug": "umbrella",
    "name": "Umbrella",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Foldable/kids' sizes; school logo",
    "description": "Foldable/kids' sizes; school logo. Monsoon gifts",
    "highlights": [
      "Foldable/kids' sizes; school logo",
      "Monsoon gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_50_1",
        "sku": "SKU-0050",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_51",
    "slug": "raincoat",
    "name": "Raincoat",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Kids' sizes; school branding",
    "description": "Kids' sizes; school branding. Monsoon welcome kits",
    "highlights": [
      "Kids' sizes; school branding",
      "Monsoon welcome kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_51_1",
        "sku": "SKU-0051",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_52",
    "slug": "t-shirt",
    "name": "T-shirt",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "House/team/school logo; size assortment",
    "description": "House/team/school logo; size assortment. Sports day, school events",
    "highlights": [
      "House/team/school logo; size assortment",
      "Sports day, school events",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_52_1",
        "sku": "SKU-0052",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_53",
    "slug": "cap",
    "name": "Cap",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "School logo, house colours",
    "description": "School logo, house colours. Sports day, outdoor events",
    "highlights": [
      "School logo, house colours",
      "Sports day, outdoor events",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_53_1",
        "sku": "SKU-0053",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_54",
    "slug": "drawstring-bag",
    "name": "Drawstring bag",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Printed school logo; lightweight",
    "description": "Printed school logo; lightweight. Event kits",
    "highlights": [
      "Printed school logo; lightweight",
      "Event kits",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_54_1",
        "sku": "SKU-0054",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_55",
    "slug": "personalized-keychain",
    "name": "Personalized keychain",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Acrylic, metal, wooden, photo insert",
    "description": "Acrylic, metal, wooden, photo insert. Student appreciation",
    "highlights": [
      "Acrylic, metal, wooden, photo insert",
      "Student appreciation",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_55_1",
        "sku": "SKU-0055",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_56",
    "slug": "name-engraved-medal",
    "name": "Name-engraved medal",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Metal/acrylic; event and student details",
    "description": "Metal/acrylic; event and student details. Competitions, achievements",
    "highlights": [
      "Metal/acrylic; event and student details",
      "Competitions, achievements",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_56_1",
        "sku": "SKU-0056",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_57",
    "slug": "trophy",
    "name": "Trophy",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Acrylic, resin, metal, wooden",
    "description": "Acrylic, resin, metal, wooden. Annual day, competitions",
    "highlights": [
      "Acrylic, resin, metal, wooden",
      "Annual day, competitions",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_57_1",
        "sku": "SKU-0057",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": true,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_58",
    "slug": "photo-frame",
    "name": "Photo frame",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "A3/A4/A5; school event or student photo",
    "description": "A3/A4/A5; school event or student photo. Farewell, annual day, achievements",
    "highlights": [
      "A3/A4/A5; school event or student photo",
      "Farewell, annual day, achievements",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_58_1",
        "sku": "SKU-0058",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_59",
    "slug": "photo-plaque",
    "name": "Photo plaque",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Acrylic, wooden, crystal-look; printed photo",
    "description": "Acrylic, wooden, crystal-look; printed photo. Recognition gifts",
    "highlights": [
      "Acrylic, wooden, crystal-look; printed photo",
      "Recognition gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_59_1",
        "sku": "SKU-0059",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_60",
    "slug": "customized-mug",
    "name": "Customized mug",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Ceramic, magic, inner-colour, travel mug",
    "description": "Ceramic, magic, inner-colour, travel mug. Teacher/student gifts",
    "highlights": [
      "Ceramic, magic, inner-colour, travel mug",
      "Teacher/student gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_60_1",
        "sku": "SKU-0060",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_61",
    "slug": "customized-cushion",
    "name": "Customized cushion",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Photo, quote, school identity",
    "description": "Photo, quote, school identity. Farewell, special occasions",
    "highlights": [
      "Photo, quote, school identity",
      "Farewell, special occasions",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_61_1",
        "sku": "SKU-0061",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_62",
    "slug": "personalized-diary-gift-set",
    "name": "Personalized diary gift set",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Diary, pen, name plate",
    "description": "Diary, pen, name plate. Teacher appreciation, achievers",
    "highlights": [
      "Diary, pen, name plate",
      "Teacher appreciation, achievers",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_62_1",
        "sku": "SKU-0062",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_63",
    "slug": "art-and-craft-gift-box",
    "name": "Art and craft gift box",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Drawing pad, colours, DIY activity",
    "description": "Drawing pad, colours, DIY activity. Primary student gifts",
    "highlights": [
      "Drawing pad, colours, DIY activity",
      "Primary student gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_63_1",
        "sku": "SKU-0063",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_64",
    "slug": "science-activity-kit",
    "name": "Science activity kit",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Age-appropriate experiments; safety-reviewed",
    "description": "Age-appropriate experiments; safety-reviewed. STEM events, prizes",
    "highlights": [
      "Age-appropriate experiments; safety-reviewed",
      "STEM events, prizes",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_64_1",
        "sku": "SKU-0064",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_65",
    "slug": "board-game",
    "name": "Board game",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Chess, ludo, strategy, educational games",
    "description": "Chess, ludo, strategy, educational games. Class prizes",
    "highlights": [
      "Chess, ludo, strategy, educational games",
      "Class prizes",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_65_1",
        "sku": "SKU-0065",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_66",
    "slug": "puzzle-cube-brain-teaser",
    "name": "Puzzle cube / brain teaser",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Cube, metal puzzle, tangram",
    "description": "Cube, metal puzzle, tangram. Competition prizes",
    "highlights": [
      "Cube, metal puzzle, tangram",
      "Competition prizes",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_66_1",
        "sku": "SKU-0066",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_67",
    "slug": "personalized-certificate-folder",
    "name": "Personalized certificate folder",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "School branding, student name",
    "description": "School branding, student name. Awards and graduation",
    "highlights": [
      "School branding, student name",
      "Awards and graduation",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_67_1",
        "sku": "SKU-0067",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_68",
    "slug": "graduation-farewell-keepsake",
    "name": "Graduation / farewell keepsake",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Sash, photo plaque, memory book",
    "description": "Sash, photo plaque, memory book. Graduation, farewell",
    "highlights": [
      "Sash, photo plaque, memory book",
      "Graduation, farewell",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_68_1",
        "sku": "SKU-0068",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_69",
    "slug": "teacher-appreciation-gift-set",
    "name": "Teacher appreciation gift set",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Mug, diary, pen, desk accessory",
    "description": "Mug, diary, pen, desk accessory. Teachers' Day, staff appreciation",
    "highlights": [
      "Mug, diary, pen, desk accessory",
      "Teachers' Day, staff appreciation",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_69_1",
        "sku": "SKU-0069",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_70",
    "slug": "student-welcome-kit",
    "name": "Student welcome kit",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Bottle, notebook, pen, tag, pouch",
    "description": "Bottle, notebook, pen, tag, pouch. New academic year",
    "highlights": [
      "Bottle, notebook, pen, tag, pouch",
      "New academic year",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_70_1",
        "sku": "SKU-0070",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_71",
    "slug": "premium-student-gift-hamper",
    "name": "Premium student gift hamper",
    "categorySlug": "school",
    "subcategory": "Gifts",
    "shortDescription": "Curated stationery, useful accessory, custom box",
    "description": "Curated stationery, useful accessory, custom box. Annual day, school celebrations",
    "highlights": [
      "Curated stationery, useful accessory, custom box",
      "Annual day, school celebrations",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_71_1",
        "sku": "SKU-0071",
        "name": "Standard",
        "attributes": {
          "category": "Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "gifts",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_72",
    "slug": "resin-coated-id-card",
    "name": "Resin-coated ID card",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Gloss, matte or custom finish; portrait/landscape",
    "description": "Gloss, matte or custom finish; portrait/landscape. Student and staff identity",
    "highlights": [
      "Gloss, matte or custom finish; portrait/landscape",
      "Student and staff identity",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_72_1",
        "sku": "SKU-0072",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_73",
    "slug": "standard-pvc-id-card",
    "name": "Standard PVC ID card",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "CR80 size; single/double-sided print",
    "description": "CR80 size; single/double-sided print. Student and staff identity",
    "highlights": [
      "CR80 size; single/double-sided print",
      "Student and staff identity",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_73_1",
        "sku": "SKU-0073",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_74",
    "slug": "premium-laminated-id-card",
    "name": "Premium laminated ID card",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Matte/gloss lamination; rounded corners",
    "description": "Matte/gloss lamination; rounded corners. Student/staff ID",
    "highlights": [
      "Matte/gloss lamination; rounded corners",
      "Student/staff ID",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_74_1",
        "sku": "SKU-0074",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_75",
    "slug": "smart-card-rfid-id-card",
    "name": "Smart card / RFID ID card",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "RFID/NFC chip options; system compatibility check",
    "description": "RFID/NFC chip options; system compatibility check. Access and attendance",
    "highlights": [
      "RFID/NFC chip options; system compatibility check",
      "Access and attendance",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_75_1",
        "sku": "SKU-0075",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_76",
    "slug": "id-card-with-lanyard",
    "name": "ID card with lanyard",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Printed, woven, satin or plain lanyard",
    "description": "Printed, woven, satin or plain lanyard. Student/staff ID",
    "highlights": [
      "Printed, woven, satin or plain lanyard",
      "Student/staff ID",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_76_1",
        "sku": "SKU-0076",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": true,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_77",
    "slug": "id-card-with-metal-clip",
    "name": "ID card with metal clip",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Clip, hook, reel or strap attachment",
    "description": "Clip, hook, reel or strap attachment. Staff identity",
    "highlights": [
      "Clip, hook, reel or strap attachment",
      "Staff identity",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_77_1",
        "sku": "SKU-0077",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_78",
    "slug": "custom-id-card-holder",
    "name": "Custom ID card holder",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Vertical/horizontal; clear or coloured",
    "description": "Vertical/horizontal; clear or coloured. Student/staff ID",
    "highlights": [
      "Vertical/horizontal; clear or coloured",
      "Student/staff ID",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_78_1",
        "sku": "SKU-0078",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_79",
    "slug": "retractable-badge-reel",
    "name": "Retractable badge reel",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Plain or printed; logo customization",
    "description": "Plain or printed; logo customization. Staff ID",
    "highlights": [
      "Plain or printed; logo customization",
      "Staff ID",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_79_1",
        "sku": "SKU-0079",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_80",
    "slug": "id-card-notch-slot-accessories",
    "name": "ID card notch / slot accessories",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Metal/plastic notch; attachment options",
    "description": "Metal/plastic notch; attachment options. ID card finishing",
    "highlights": [
      "Metal/plastic notch; attachment options",
      "ID card finishing",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_80_1",
        "sku": "SKU-0080",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_81",
    "slug": "id-card-replacement-service",
    "name": "ID card replacement service",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Single-card reprint; photo/data update",
    "description": "Single-card reprint; photo/data update. Lost/damaged cards",
    "highlights": [
      "Single-card reprint; photo/data update",
      "Lost/damaged cards",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_81_1",
        "sku": "SKU-0081",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_82",
    "slug": "id-card-design-and-data-processing",
    "name": "ID card design and data processing",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Template design, photo cleanup, data validation",
    "description": "Template design, photo cleanup, data validation. School ID projects",
    "highlights": [
      "Template design, photo cleanup, data validation",
      "School ID projects",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_82_1",
        "sku": "SKU-0082",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_83",
    "slug": "class-section-colour-coding",
    "name": "Class/section colour coding",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Colour-coded cards, lanyards or holders",
    "description": "Colour-coded cards, lanyards or holders. School identification systems",
    "highlights": [
      "Colour-coded cards, lanyards or holders",
      "School identification systems",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_83_1",
        "sku": "SKU-0083",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_84",
    "slug": "visitor-id-badge",
    "name": "Visitor ID badge",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Reusable visitor pass; numbered options",
    "description": "Reusable visitor pass; numbered options. School reception/security",
    "highlights": [
      "Reusable visitor pass; numbered options",
      "School reception/security",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_84_1",
        "sku": "SKU-0084",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_85",
    "slug": "staff-id-card",
    "name": "Staff ID card",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Designation, department, barcode/QR options",
    "description": "Designation, department, barcode/QR options. School staff identity",
    "highlights": [
      "Designation, department, barcode/QR options",
      "School staff identity",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_85_1",
        "sku": "SKU-0085",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_86",
    "slug": "bus-transport-id-card",
    "name": "Bus/transport ID card",
    "categorySlug": "school",
    "subcategory": "ID Cards",
    "shortDescription": "Route, bus number, emergency contact fields",
    "description": "Route, bus number, emergency contact fields. Transport identification",
    "highlights": [
      "Route, bus number, emergency contact fields",
      "Transport identification",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_86_1",
        "sku": "SKU-0086",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_87",
    "slug": "acrylic-memento",
    "name": "Acrylic memento",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Clear, coloured, layered; UV print/engraving",
    "description": "Clear, coloured, layered; UV print/engraving. Annual day, competitions",
    "highlights": [
      "Clear, coloured, layered; UV print/engraving",
      "Annual day, competitions",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_87_1",
        "sku": "SKU-0087",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_88",
    "slug": "resin-memento",
    "name": "Resin memento",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Custom shapes, embedded elements, printed plate",
    "description": "Custom shapes, embedded elements, printed plate. Annual day, recognition",
    "highlights": [
      "Custom shapes, embedded elements, printed plate",
      "Annual day, recognition",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_88_1",
        "sku": "SKU-0088",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_89",
    "slug": "wooden-memento",
    "name": "Wooden memento",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Laser engraved, printed, layered",
    "description": "Laser engraved, printed, layered. School celebrations",
    "highlights": [
      "Laser engraved, printed, layered",
      "School celebrations",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_89_1",
        "sku": "SKU-0089",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_90",
    "slug": "crystal-look-memento",
    "name": "Crystal-look memento",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Optical acrylic/crystal-style finish",
    "description": "Optical acrylic/crystal-style finish. Chief guest, dignitary gifts",
    "highlights": [
      "Optical acrylic/crystal-style finish",
      "Chief guest, dignitary gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_90_1",
        "sku": "SKU-0090",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_91",
    "slug": "metal-trophy",
    "name": "Metal trophy",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Custom engraving; multiple sizes",
    "description": "Custom engraving; multiple sizes. Sports and academic awards",
    "highlights": [
      "Custom engraving; multiple sizes",
      "Sports and academic awards",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_91_1",
        "sku": "SKU-0091",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_92",
    "slug": "acrylic-trophy",
    "name": "Acrylic trophy",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Custom shapes, school logo, event title",
    "description": "Custom shapes, school logo, event title. Competitions",
    "highlights": [
      "Custom shapes, school logo, event title",
      "Competitions",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_92_1",
        "sku": "SKU-0092",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_93",
    "slug": "medal",
    "name": "Medal",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Metal, acrylic, ribbon; event branding",
    "description": "Metal, acrylic, ribbon; event branding. Sports day, competitions",
    "highlights": [
      "Metal, acrylic, ribbon; event branding",
      "Sports day, competitions",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_93_1",
        "sku": "SKU-0093",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_94",
    "slug": "plaque",
    "name": "Plaque",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Wooden/acrylic base; printed or engraved plate",
    "description": "Wooden/acrylic base; printed or engraved plate. Recognition and appreciation",
    "highlights": [
      "Wooden/acrylic base; printed or engraved plate",
      "Recognition and appreciation",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_94_1",
        "sku": "SKU-0094",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_95",
    "slug": "appreciation-shield",
    "name": "Appreciation shield",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Acrylic, wooden, metal-look",
    "description": "Acrylic, wooden, metal-look. Teacher/staff recognition",
    "highlights": [
      "Acrylic, wooden, metal-look",
      "Teacher/staff recognition",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_95_1",
        "sku": "SKU-0095",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_96",
    "slug": "photo-memento",
    "name": "Photo memento",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Photo panel with event title and date",
    "description": "Photo panel with event title and date. Annual day, farewell",
    "highlights": [
      "Photo panel with event title and date",
      "Annual day, farewell",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_96_1",
        "sku": "SKU-0096",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_97",
    "slug": "best-student-award",
    "name": "Best student award",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Custom trophy, plaque or framed certificate",
    "description": "Custom trophy, plaque or framed certificate. Academic achievement",
    "highlights": [
      "Custom trophy, plaque or framed certificate",
      "Academic achievement",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_97_1",
        "sku": "SKU-0097",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_98",
    "slug": "sports-day-award-set",
    "name": "Sports day award set",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Medals, trophies, winner plaques",
    "description": "Medals, trophies, winner plaques. Sports day",
    "highlights": [
      "Medals, trophies, winner plaques",
      "Sports day",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_98_1",
        "sku": "SKU-0098",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_99",
    "slug": "farewell-keepsake",
    "name": "Farewell keepsake",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Photo frame, plaque, memory card",
    "description": "Photo frame, plaque, memory card. Graduation/farewell",
    "highlights": [
      "Photo frame, plaque, memory card",
      "Graduation/farewell",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_99_1",
        "sku": "SKU-0099",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_100",
    "slug": "chief-guest-souvenir",
    "name": "Chief guest souvenir",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Premium custom memento with school identity",
    "description": "Premium custom memento with school identity. Inauguration and functions",
    "highlights": [
      "Premium custom memento with school identity",
      "Inauguration and functions",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_100_1",
        "sku": "SKU-0100",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_101",
    "slug": "participation-token",
    "name": "Participation token",
    "categorySlug": "school",
    "subcategory": "Mementos",
    "shortDescription": "Budget acrylic/wooden token or medal",
    "description": "Budget acrylic/wooden token or medal. Competitions and school events",
    "highlights": [
      "Budget acrylic/wooden token or medal",
      "Competitions and school events",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_101_1",
        "sku": "SKU-0101",
        "name": "Standard",
        "attributes": {
          "category": "Mementos"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "mementos",
      "school"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-orange-100 via-amber-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_102",
    "slug": "executive-gift-hamper",
    "name": "Executive gift hamper",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Curated premium items; branded box",
    "description": "Curated premium items; branded box. Client/VIP gifting",
    "highlights": [
      "Curated premium items; branded box",
      "Client/VIP gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_102_1",
        "sku": "SKU-0102",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_103",
    "slug": "premium-pen",
    "name": "Premium pen",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Metal, rollerball, engraved logo/name",
    "description": "Metal, rollerball, engraved logo/name. Client and employee gifts",
    "highlights": [
      "Metal, rollerball, engraved logo/name",
      "Client and employee gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_103_1",
        "sku": "SKU-0103",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_104",
    "slug": "corporate-diary",
    "name": "Corporate diary",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "A5/A4; debossed/printed logo",
    "description": "A5/A4; debossed/printed logo. New year, conferences",
    "highlights": [
      "A5/A4; debossed/printed logo",
      "New year, conferences",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_104_1",
        "sku": "SKU-0104",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_105",
    "slug": "notebook-and-pen-set",
    "name": "Notebook and pen set",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Matching branded set",
    "description": "Matching branded set. Meetings, onboarding",
    "highlights": [
      "Matching branded set",
      "Meetings, onboarding",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_105_1",
        "sku": "SKU-0105",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_106",
    "slug": "customized-coffee-mug",
    "name": "Customized coffee mug",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Ceramic, travel, insulated; logo print",
    "description": "Ceramic, travel, insulated; logo print. Employee/client gifts",
    "highlights": [
      "Ceramic, travel, insulated; logo print",
      "Employee/client gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_106_1",
        "sku": "SKU-0106",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_107",
    "slug": "insulated-bottle-tumbler",
    "name": "Insulated bottle / tumbler",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Stainless steel; laser engraving",
    "description": "Stainless steel; laser engraving. Employee and client gifts",
    "highlights": [
      "Stainless steel; laser engraving",
      "Employee and client gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_107_1",
        "sku": "SKU-0107",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_108",
    "slug": "desk-organizer",
    "name": "Desk organizer",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Wood, metal, acrylic; logo plate",
    "description": "Wood, metal, acrylic; logo plate. Executive desk gifts",
    "highlights": [
      "Wood, metal, acrylic; logo plate",
      "Executive desk gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_108_1",
        "sku": "SKU-0108",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_109",
    "slug": "wireless-charging-pad",
    "name": "Wireless charging pad",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Device compatibility and certification checks",
    "description": "Device compatibility and certification checks. Premium client gifts",
    "highlights": [
      "Device compatibility and certification checks",
      "Premium client gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_109_1",
        "sku": "SKU-0109",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_110",
    "slug": "power-bank",
    "name": "Power bank",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Capacity/brand/warranty checks; logo print",
    "description": "Capacity/brand/warranty checks; logo print. Corporate events",
    "highlights": [
      "Capacity/brand/warranty checks; logo print",
      "Corporate events",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_110_1",
        "sku": "SKU-0110",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_111",
    "slug": "usb-drive",
    "name": "USB drive",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Capacity options; logo branding",
    "description": "Capacity options; logo branding. Conferences and onboarding",
    "highlights": [
      "Capacity options; logo branding",
      "Conferences and onboarding",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_111_1",
        "sku": "SKU-0111",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_112",
    "slug": "bluetooth-speaker",
    "name": "Bluetooth speaker",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Portable; warranty and brand verification",
    "description": "Portable; warranty and brand verification. Premium gifting",
    "highlights": [
      "Portable; warranty and brand verification",
      "Premium gifting",
      "Priority: Low"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_112_1",
        "sku": "SKU-0112",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_113",
    "slug": "laptop-sleeve",
    "name": "Laptop sleeve",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Multiple sizes; logo print",
    "description": "Multiple sizes; logo print. Employee onboarding",
    "highlights": [
      "Multiple sizes; logo print",
      "Employee onboarding",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_113_1",
        "sku": "SKU-0113",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_114",
    "slug": "backpack-laptop-bag",
    "name": "Backpack / laptop bag",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Corporate branding; multiple sizes",
    "description": "Corporate branding; multiple sizes. Employee onboarding",
    "highlights": [
      "Corporate branding; multiple sizes",
      "Employee onboarding",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_114_1",
        "sku": "SKU-0114",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_115",
    "slug": "travel-organizer-set",
    "name": "Travel organizer set",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Passport holder, luggage tag, pouch",
    "description": "Passport holder, luggage tag, pouch. Business travel gifts",
    "highlights": [
      "Passport holder, luggage tag, pouch",
      "Business travel gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_115_1",
        "sku": "SKU-0115",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_116",
    "slug": "luggage-tag",
    "name": "Luggage tag",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Leatherette, metal, acrylic; logo/name",
    "description": "Leatherette, metal, acrylic; logo/name. Travel and event gifts",
    "highlights": [
      "Leatherette, metal, acrylic; logo/name",
      "Travel and event gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_116_1",
        "sku": "SKU-0116",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_117",
    "slug": "keychain",
    "name": "Keychain",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Metal, leatherette, acrylic; logo engraving",
    "description": "Metal, leatherette, acrylic; logo engraving. Promotional gifting",
    "highlights": [
      "Metal, leatherette, acrylic; logo engraving",
      "Promotional gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_117_1",
        "sku": "SKU-0117",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_118",
    "slug": "desk-clock",
    "name": "Desk clock",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Executive digital or analog",
    "description": "Executive digital or analog. Milestone and VIP gifts",
    "highlights": [
      "Executive digital or analog",
      "Milestone and VIP gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_118_1",
        "sku": "SKU-0118",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_119",
    "slug": "tabletop-name-plate",
    "name": "Tabletop name plate",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Acrylic, wood, metal; name/designation",
    "description": "Acrylic, wood, metal; name/designation. Office desk branding",
    "highlights": [
      "Acrylic, wood, metal; name/designation",
      "Office desk branding",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_119_1",
        "sku": "SKU-0119",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_120",
    "slug": "award-trophy",
    "name": "Award trophy",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Crystal-look, acrylic, metal, wood",
    "description": "Crystal-look, acrylic, metal, wood. Employee recognition",
    "highlights": [
      "Crystal-look, acrylic, metal, wood",
      "Employee recognition",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_120_1",
        "sku": "SKU-0120",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_121",
    "slug": "appreciation-plaque",
    "name": "Appreciation plaque",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Custom message and logo",
    "description": "Custom message and logo. Service awards",
    "highlights": [
      "Custom message and logo",
      "Service awards",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_121_1",
        "sku": "SKU-0121",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_122",
    "slug": "branded-apparel",
    "name": "Branded apparel",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Polo T-shirt, jacket, cap; size range",
    "description": "Polo T-shirt, jacket, cap; size range. Team events",
    "highlights": [
      "Polo T-shirt, jacket, cap; size range",
      "Team events",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_122_1",
        "sku": "SKU-0122",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_123",
    "slug": "eco-friendly-gift-set",
    "name": "Eco-friendly gift set",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Bamboo stationery, recycled notebook, seed pencil",
    "description": "Bamboo stationery, recycled notebook, seed pencil. Sustainability campaigns",
    "highlights": [
      "Bamboo stationery, recycled notebook, seed pencil",
      "Sustainability campaigns",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_123_1",
        "sku": "SKU-0123",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_124",
    "slug": "desktop-plant-planter",
    "name": "Desktop plant / planter",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Branded pot; low-maintenance plant options",
    "description": "Branded pot; low-maintenance plant options. Office and client gifting",
    "highlights": [
      "Branded pot; low-maintenance plant options",
      "Office and client gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_124_1",
        "sku": "SKU-0124",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_125",
    "slug": "gift-card-voucher-holder",
    "name": "Gift card / voucher holder",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Custom printed sleeve or box",
    "description": "Custom printed sleeve or box. Employee rewards",
    "highlights": [
      "Custom printed sleeve or box",
      "Employee rewards",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_125_1",
        "sku": "SKU-0125",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_126",
    "slug": "festival-gift-box",
    "name": "Festival gift box",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Dry fruit/snack box, keepsakes, branded packaging",
    "description": "Dry fruit/snack box, keepsakes, branded packaging. Eid, Diwali, Christmas, Onam",
    "highlights": [
      "Dry fruit/snack box, keepsakes, branded packaging",
      "Eid, Diwali, Christmas, Onam",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_126_1",
        "sku": "SKU-0126",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_127",
    "slug": "welcome-onboarding-kit",
    "name": "Welcome / onboarding kit",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Bottle, notebook, pen, ID accessories, bag",
    "description": "Bottle, notebook, pen, ID accessories, bag. New employee onboarding",
    "highlights": [
      "Bottle, notebook, pen, ID accessories, bag",
      "New employee onboarding",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_127_1",
        "sku": "SKU-0127",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_128",
    "slug": "conference-delegate-kit",
    "name": "Conference delegate kit",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Folder, notebook, pen, bottle, badge",
    "description": "Folder, notebook, pen, bottle, badge. Seminars and conferences",
    "highlights": [
      "Folder, notebook, pen, bottle, badge",
      "Seminars and conferences",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_128_1",
        "sku": "SKU-0128",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_129",
    "slug": "custom-calendar",
    "name": "Custom calendar",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Desk/wall calendar; company branding",
    "description": "Desk/wall calendar; company branding. New year gifting",
    "highlights": [
      "Desk/wall calendar; company branding",
      "New year gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_129_1",
        "sku": "SKU-0129",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_130",
    "slug": "premium-photo-frame",
    "name": "Premium photo frame",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Company milestone/team photo",
    "description": "Company milestone/team photo. Retirement and milestones",
    "highlights": [
      "Company milestone/team photo",
      "Retirement and milestones",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_130_1",
        "sku": "SKU-0130",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_131",
    "slug": "customized-gift-box-packaging",
    "name": "Customized gift box packaging",
    "categorySlug": "corporate",
    "subcategory": "Corporate Gifts",
    "shortDescription": "Rigid box, magnetic box, sleeve, insert",
    "description": "Rigid box, magnetic box, sleeve, insert. All corporate gifting",
    "highlights": [
      "Rigid box, magnetic box, sleeve, insert",
      "All corporate gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_131_1",
        "sku": "SKU-0131",
        "name": "Standard",
        "attributes": {
          "category": "Corporate Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "corporate-gifts",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_132",
    "slug": "pvc-employee-id-card",
    "name": "PVC employee ID card",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Single/double-sided; barcode/QR",
    "description": "Single/double-sided; barcode/QR. Employee identity",
    "highlights": [
      "Single/double-sided; barcode/QR",
      "Employee identity",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_132_1",
        "sku": "SKU-0132",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_133",
    "slug": "premium-resin-coated-id-card",
    "name": "Premium resin-coated ID card",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Gloss/matte; custom corporate design",
    "description": "Gloss/matte; custom corporate design. Executive/staff identity",
    "highlights": [
      "Gloss/matte; custom corporate design",
      "Executive/staff identity",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_133_1",
        "sku": "SKU-0133",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_134",
    "slug": "rfid-nfc-access-card",
    "name": "RFID/NFC access card",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Chip type and access system compatibility",
    "description": "Chip type and access system compatibility. Access control",
    "highlights": [
      "Chip type and access system compatibility",
      "Access control",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_134_1",
        "sku": "SKU-0134",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_135",
    "slug": "proximity-card",
    "name": "Proximity card",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "System-compatible proximity technology",
    "description": "System-compatible proximity technology. Office access",
    "highlights": [
      "System-compatible proximity technology",
      "Office access",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_135_1",
        "sku": "SKU-0135",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_136",
    "slug": "visitor-badge",
    "name": "Visitor badge",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Reusable/temporary; visitor details",
    "description": "Reusable/temporary; visitor details. Reception and security",
    "highlights": [
      "Reusable/temporary; visitor details",
      "Reception and security",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_136_1",
        "sku": "SKU-0136",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_137",
    "slug": "contractor-vendor-id-card",
    "name": "Contractor/vendor ID card",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Validity, company and access details",
    "description": "Validity, company and access details. Site/vendor access",
    "highlights": [
      "Validity, company and access details",
      "Site/vendor access",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_137_1",
        "sku": "SKU-0137",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_138",
    "slug": "employee-id-card-holder",
    "name": "Employee ID card holder",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Vertical/horizontal; clear/coloured",
    "description": "Vertical/horizontal; clear/coloured. Employee identity",
    "highlights": [
      "Vertical/horizontal; clear/coloured",
      "Employee identity",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_138_1",
        "sku": "SKU-0138",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_139",
    "slug": "branded-lanyard",
    "name": "Branded lanyard",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Woven, printed, satin, tubular",
    "description": "Woven, printed, satin, tubular. Employee and event identity",
    "highlights": [
      "Woven, printed, satin, tubular",
      "Employee and event identity",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_139_1",
        "sku": "SKU-0139",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_140",
    "slug": "retractable-badge-reel-2",
    "name": "Retractable badge reel",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Logo printed; clip options",
    "description": "Logo printed; clip options. Office ID accessories",
    "highlights": [
      "Logo printed; clip options",
      "Office ID accessories",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_140_1",
        "sku": "SKU-0140",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_141",
    "slug": "metal-id-card",
    "name": "Metal ID card",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Engraved metal; premium finish",
    "description": "Engraved metal; premium finish. Executive identity",
    "highlights": [
      "Engraved metal; premium finish",
      "Executive identity",
      "Priority: Low"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_141_1",
        "sku": "SKU-0141",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_142",
    "slug": "id-card-with-qr-code",
    "name": "ID card with QR code",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "QR-based profile or verification link",
    "description": "QR-based profile or verification link. Modern employee ID",
    "highlights": [
      "QR-based profile or verification link",
      "Modern employee ID",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_142_1",
        "sku": "SKU-0142",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_143",
    "slug": "id-card-printing-and-personalization",
    "name": "ID card printing and personalization",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Bulk data merge, photo processing, reprints",
    "description": "Bulk data merge, photo processing, reprints. Employee onboarding",
    "highlights": [
      "Bulk data merge, photo processing, reprints",
      "Employee onboarding",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_143_1",
        "sku": "SKU-0143",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_144",
    "slug": "access-card-printing-encoding",
    "name": "Access card printing/encoding",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Encoding subject to compatible access system",
    "description": "Encoding subject to compatible access system. Access control",
    "highlights": [
      "Encoding subject to compatible access system",
      "Access control",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_144_1",
        "sku": "SKU-0144",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_145",
    "slug": "event-staff-id-badge",
    "name": "Event staff ID badge",
    "categorySlug": "corporate",
    "subcategory": "ID Cards",
    "shortDescription": "Role/department colour coding",
    "description": "Role/department colour coding. Corporate events",
    "highlights": [
      "Role/department colour coding",
      "Corporate events",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_145_1",
        "sku": "SKU-0145",
        "name": "Standard",
        "attributes": {
          "category": "ID Cards"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "id-cards",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "card"
  },
  {
    "id": "p_146",
    "slug": "branded-notebook",
    "name": "Branded notebook",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "A5/A4, hard/soft cover, logo print",
    "description": "A5/A4, hard/soft cover, logo print. Office stationery",
    "highlights": [
      "A5/A4, hard/soft cover, logo print",
      "Office stationery",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_146_1",
        "sku": "SKU-0146",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_147",
    "slug": "executive-diary",
    "name": "Executive diary",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Dated/undated; premium cover",
    "description": "Dated/undated; premium cover. New year and office use",
    "highlights": [
      "Dated/undated; premium cover",
      "New year and office use",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_147_1",
        "sku": "SKU-0147",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_148",
    "slug": "branded-pen",
    "name": "Branded pen",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Plastic, metal, eco-friendly; logo print",
    "description": "Plastic, metal, eco-friendly; logo print. Promotional stationery",
    "highlights": [
      "Plastic, metal, eco-friendly; logo print",
      "Promotional stationery",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_148_1",
        "sku": "SKU-0148",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_149",
    "slug": "premium-pen-set",
    "name": "Premium pen set",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Engraved metal pen with gift box",
    "description": "Engraved metal pen with gift box. Executive gifts",
    "highlights": [
      "Engraved metal pen with gift box",
      "Executive gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_149_1",
        "sku": "SKU-0149",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_150",
    "slug": "letterhead",
    "name": "Letterhead",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Corporate identity and print specifications",
    "description": "Corporate identity and print specifications. Office stationery",
    "highlights": [
      "Corporate identity and print specifications",
      "Office stationery",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_150_1",
        "sku": "SKU-0150",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_151",
    "slug": "business-card",
    "name": "Business card",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Matte, textured, foil, spot UV",
    "description": "Matte, textured, foil, spot UV. Networking",
    "highlights": [
      "Matte, textured, foil, spot UV",
      "Networking",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_151_1",
        "sku": "SKU-0151",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_152",
    "slug": "envelope",
    "name": "Envelope",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "DL/C5/C4; branded",
    "description": "DL/C5/C4; branded. Office stationery",
    "highlights": [
      "DL/C5/C4; branded",
      "Office stationery",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_152_1",
        "sku": "SKU-0152",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_153",
    "slug": "presentation-folder",
    "name": "Presentation folder",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Pocket folder, document holder; logo print",
    "description": "Pocket folder, document holder; logo print. Meetings and proposals",
    "highlights": [
      "Pocket folder, document holder; logo print",
      "Meetings and proposals",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_153_1",
        "sku": "SKU-0153",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_154",
    "slug": "document-file",
    "name": "Document file",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "L-shaped, button file, expanding file",
    "description": "L-shaped, button file, expanding file. Office stationery",
    "highlights": [
      "L-shaped, button file, expanding file",
      "Office stationery",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_154_1",
        "sku": "SKU-0154",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_155",
    "slug": "desk-calendar-2",
    "name": "Desk calendar",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Branded monthly/annual formats",
    "description": "Branded monthly/annual formats. Office desk use",
    "highlights": [
      "Branded monthly/annual formats",
      "Office desk use",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_155_1",
        "sku": "SKU-0155",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_156",
    "slug": "wall-calendar",
    "name": "Wall calendar",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Single-sheet, multi-page, custom imagery",
    "description": "Single-sheet, multi-page, custom imagery. New year",
    "highlights": [
      "Single-sheet, multi-page, custom imagery",
      "New year",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_156_1",
        "sku": "SKU-0156",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_157",
    "slug": "sticky-notes",
    "name": "Sticky notes",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Custom printed pads and page flags",
    "description": "Custom printed pads and page flags. Office stationery",
    "highlights": [
      "Custom printed pads and page flags",
      "Office stationery",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_157_1",
        "sku": "SKU-0157",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_158",
    "slug": "memo-pad",
    "name": "Memo pad",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Branded tear-off pad",
    "description": "Branded tear-off pad. Office stationery",
    "highlights": [
      "Branded tear-off pad",
      "Office stationery",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_158_1",
        "sku": "SKU-0158",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_159",
    "slug": "mouse-pad",
    "name": "Mouse pad",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Printed, stitched-edge, ergonomic",
    "description": "Printed, stitched-edge, ergonomic. Employee desk kits",
    "highlights": [
      "Printed, stitched-edge, ergonomic",
      "Employee desk kits",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_159_1",
        "sku": "SKU-0159",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_160",
    "slug": "desk-mat",
    "name": "Desk mat",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Large-format branded desk pad",
    "description": "Large-format branded desk pad. Executive desk setup",
    "highlights": [
      "Large-format branded desk pad",
      "Executive desk setup",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_160_1",
        "sku": "SKU-0160",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_161",
    "slug": "pen-stand",
    "name": "Pen stand",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Acrylic, wood, metal; logo plate",
    "description": "Acrylic, wood, metal; logo plate. Office desk use",
    "highlights": [
      "Acrylic, wood, metal; logo plate",
      "Office desk use",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_161_1",
        "sku": "SKU-0161",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_162",
    "slug": "stapler-and-desk-set",
    "name": "Stapler and desk set",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Stapler, tape dispenser, clips, holder",
    "description": "Stapler, tape dispenser, clips, holder. Office stationery",
    "highlights": [
      "Stapler, tape dispenser, clips, holder",
      "Office stationery",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_162_1",
        "sku": "SKU-0162",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_163",
    "slug": "rubber-stamp",
    "name": "Rubber stamp",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Company seal, address, date, self-inking",
    "description": "Company seal, address, date, self-inking. Office operations",
    "highlights": [
      "Company seal, address, date, self-inking",
      "Office operations",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_163_1",
        "sku": "SKU-0163",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_164",
    "slug": "id-card-stationery-accessories",
    "name": "ID card stationery accessories",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Lanyards, holders, clips, reels",
    "description": "Lanyards, holders, clips, reels. ID programme support",
    "highlights": [
      "Lanyards, holders, clips, reels",
      "ID programme support",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_164_1",
        "sku": "SKU-0164",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_165",
    "slug": "branded-paper-bags",
    "name": "Branded paper bags",
    "categorySlug": "corporate",
    "subcategory": "Stationery",
    "shortDescription": "Kraft, art paper, fabric; logo print",
    "description": "Kraft, art paper, fabric; logo print. Packaging and events",
    "highlights": [
      "Kraft, art paper, fabric; logo print",
      "Packaging and events",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_165_1",
        "sku": "SKU-0165",
        "name": "Standard",
        "attributes": {
          "category": "Stationery"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "stationery",
      "corporate"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-sky-100 via-blue-50 to-white",
    "icon": "pouch"
  },
  {
    "id": "p_166",
    "slug": "personalized-photo-mug",
    "name": "Personalized photo mug",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Photo, name, age, theme",
    "description": "Photo, name, age, theme. Birthday return/personal gift",
    "highlights": [
      "Photo, name, age, theme",
      "Birthday return/personal gift",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_166_1",
        "sku": "SKU-0166",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_167",
    "slug": "magic-mug",
    "name": "Magic mug",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Heat-reveal photo/message",
    "description": "Heat-reveal photo/message. Birthday gifting",
    "highlights": [
      "Heat-reveal photo/message",
      "Birthday gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_167_1",
        "sku": "SKU-0167",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_168",
    "slug": "photo-frame-2",
    "name": "Photo frame",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "A5/A4/A3; themed design",
    "description": "A5/A4/A3; themed design. Birthday keepsake",
    "highlights": [
      "A5/A4/A3; themed design",
      "Birthday keepsake",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_168_1",
        "sku": "SKU-0168",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_169",
    "slug": "personalized-photo-plaque",
    "name": "Personalized photo plaque",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Acrylic/wood; name and date",
    "description": "Acrylic/wood; name and date. Milestone birthdays",
    "highlights": [
      "Acrylic/wood; name and date",
      "Milestone birthdays",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_169_1",
        "sku": "SKU-0169",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_170",
    "slug": "name-printed-water-bottle",
    "name": "Name-printed water bottle",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Stainless steel/plastic",
    "description": "Stainless steel/plastic. Kids and adult birthdays",
    "highlights": [
      "Stainless steel/plastic",
      "Kids and adult birthdays",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_170_1",
        "sku": "SKU-0170",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_171",
    "slug": "customized-cushion-2",
    "name": "Customized cushion",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Photo, name, quote, character theme",
    "description": "Photo, name, quote, character theme. Birthday gifting",
    "highlights": [
      "Photo, name, quote, character theme",
      "Birthday gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_171_1",
        "sku": "SKU-0171",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_172",
    "slug": "personalized-led-photo-lamp",
    "name": "Personalized LED photo lamp",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Acrylic/photo engraving; USB powered",
    "description": "Acrylic/photo engraving; USB powered. Milestone birthdays",
    "highlights": [
      "Acrylic/photo engraving; USB powered",
      "Milestone birthdays",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_172_1",
        "sku": "SKU-0172",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_173",
    "slug": "birthday-scrapbook-memory-book",
    "name": "Birthday scrapbook / memory book",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Photo slots, messages, custom cover",
    "description": "Photo slots, messages, custom cover. Milestone birthdays",
    "highlights": [
      "Photo slots, messages, custom cover",
      "Milestone birthdays",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_173_1",
        "sku": "SKU-0173",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_174",
    "slug": "personalized-keychain-2",
    "name": "Personalized keychain",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Photo, name, initials, theme",
    "description": "Photo, name, initials, theme. Return gifts",
    "highlights": [
      "Photo, name, initials, theme",
      "Return gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_174_1",
        "sku": "SKU-0174",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_175",
    "slug": "name-printed-notebook",
    "name": "Name-printed notebook",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Custom cover and message",
    "description": "Custom cover and message. Kids/teen birthdays",
    "highlights": [
      "Custom cover and message",
      "Kids/teen birthdays",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_175_1",
        "sku": "SKU-0175",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_176",
    "slug": "birthday-gift-hamper",
    "name": "Birthday gift hamper",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Curated stationery, mug, keepsakes",
    "description": "Curated stationery, mug, keepsakes. All ages",
    "highlights": [
      "Curated stationery, mug, keepsakes",
      "All ages",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_176_1",
        "sku": "SKU-0176",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_177",
    "slug": "kids-stationery-return-gift-set",
    "name": "Kids' stationery return-gift set",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Pencil, sharpener, eraser, notebook, pouch",
    "description": "Pencil, sharpener, eraser, notebook, pouch. Children's birthdays",
    "highlights": [
      "Pencil, sharpener, eraser, notebook, pouch",
      "Children's birthdays",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_177_1",
        "sku": "SKU-0177",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_178",
    "slug": "mini-desk-organizer",
    "name": "Mini desk organizer",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Name/theme customization",
    "description": "Name/theme customization. Kids/teen birthdays",
    "highlights": [
      "Name/theme customization",
      "Kids/teen birthdays",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_178_1",
        "sku": "SKU-0178",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_179",
    "slug": "personalized-t-shirt",
    "name": "Personalized T-shirt",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Name, age, photo or theme",
    "description": "Name, age, photo or theme. Birthday parties",
    "highlights": [
      "Name, age, photo or theme",
      "Birthday parties",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_179_1",
        "sku": "SKU-0179",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_180",
    "slug": "party-favour-bag",
    "name": "Party favour bag",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Custom name/theme; filled or empty",
    "description": "Custom name/theme; filled or empty. Return gifts",
    "highlights": [
      "Custom name/theme; filled or empty",
      "Return gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_180_1",
        "sku": "SKU-0180",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_181",
    "slug": "custom-birthday-invitation",
    "name": "Custom birthday invitation",
    "categorySlug": "special-event",
    "subcategory": "Birthday Gifts",
    "shortDescription": "Printed or digital",
    "description": "Printed or digital. Birthday parties",
    "highlights": [
      "Printed or digital",
      "Birthday parties",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_181_1",
        "sku": "SKU-0181",
        "name": "Standard",
        "attributes": {
          "category": "Birthday Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "birthday-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_182",
    "slug": "couple-photo-frame",
    "name": "Couple photo frame",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Names, date, photo",
    "description": "Names, date, photo. Wedding anniversary",
    "highlights": [
      "Names, date, photo",
      "Wedding anniversary",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_182_1",
        "sku": "SKU-0182",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_183",
    "slug": "personalized-photo-plaque-2",
    "name": "Personalized photo plaque",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Acrylic/wood; couple photo and message",
    "description": "Acrylic/wood; couple photo and message. Anniversary",
    "highlights": [
      "Acrylic/wood; couple photo and message",
      "Anniversary",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_183_1",
        "sku": "SKU-0183",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_184",
    "slug": "customized-couple-mug-set",
    "name": "Customized couple mug set",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Names, date, matching designs",
    "description": "Names, date, matching designs. Anniversary",
    "highlights": [
      "Names, date, matching designs",
      "Anniversary",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_184_1",
        "sku": "SKU-0184",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_185",
    "slug": "led-photo-lamp",
    "name": "LED photo lamp",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Couple photo and engraved message",
    "description": "Couple photo and engraved message. Milestone anniversary",
    "highlights": [
      "Couple photo and engraved message",
      "Milestone anniversary",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_185_1",
        "sku": "SKU-0185",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_186",
    "slug": "personalized-cushion-pair",
    "name": "Personalized cushion pair",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Names, photos, quote",
    "description": "Names, photos, quote. Anniversary",
    "highlights": [
      "Names, photos, quote",
      "Anniversary",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_186_1",
        "sku": "SKU-0186",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_187",
    "slug": "memory-scrapbook",
    "name": "Memory scrapbook",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Photos, milestones, messages",
    "description": "Photos, milestones, messages. Milestone anniversary",
    "highlights": [
      "Photos, milestones, messages",
      "Milestone anniversary",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_187_1",
        "sku": "SKU-0187",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_188",
    "slug": "engraved-wooden-keepsake",
    "name": "Engraved wooden keepsake",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Names and anniversary date",
    "description": "Names and anniversary date. Anniversary",
    "highlights": [
      "Names and anniversary date",
      "Anniversary",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_188_1",
        "sku": "SKU-0188",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_189",
    "slug": "premium-couple-gift-hamper",
    "name": "Premium couple gift hamper",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Mugs, frame, keepsake, packaging",
    "description": "Mugs, frame, keepsake, packaging. Anniversary",
    "highlights": [
      "Mugs, frame, keepsake, packaging",
      "Anniversary",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_189_1",
        "sku": "SKU-0189",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_190",
    "slug": "customized-calendar",
    "name": "Customized calendar",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Couple photos and important dates",
    "description": "Couple photos and important dates. Anniversary/new year",
    "highlights": [
      "Couple photos and important dates",
      "Anniversary/new year",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_190_1",
        "sku": "SKU-0190",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_191",
    "slug": "personalized-keychain-pair",
    "name": "Personalized keychain pair",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Initials, date, matching design",
    "description": "Initials, date, matching design. Anniversary",
    "highlights": [
      "Initials, date, matching design",
      "Anniversary",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_191_1",
        "sku": "SKU-0191",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_192",
    "slug": "wedding-anniversary-memento",
    "name": "Wedding anniversary memento",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Acrylic/resin/wooden custom design",
    "description": "Acrylic/resin/wooden custom design. Family celebration",
    "highlights": [
      "Acrylic/resin/wooden custom design",
      "Family celebration",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_192_1",
        "sku": "SKU-0192",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_193",
    "slug": "gift-box-with-message-card",
    "name": "Gift box with message card",
    "categorySlug": "special-event",
    "subcategory": "Anniversary Gifts",
    "shortDescription": "Rigid box, insert, custom note",
    "description": "Rigid box, insert, custom note. All anniversary gifting",
    "highlights": [
      "Rigid box, insert, custom note",
      "All anniversary gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_193_1",
        "sku": "SKU-0193",
        "name": "Standard",
        "attributes": {
          "category": "Anniversary Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "anniversary-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_194",
    "slug": "personalized-christmas-mug",
    "name": "Personalized Christmas mug",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Name, festive artwork",
    "description": "Name, festive artwork. Christmas gifting",
    "highlights": [
      "Name, festive artwork",
      "Christmas gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_194_1",
        "sku": "SKU-0194",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_195",
    "slug": "christmas-photo-frame",
    "name": "Christmas photo frame",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Festive design, family photo",
    "description": "Festive design, family photo. Family gifts",
    "highlights": [
      "Festive design, family photo",
      "Family gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_195_1",
        "sku": "SKU-0195",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_196",
    "slug": "christmas-ornament",
    "name": "Christmas ornament",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Acrylic/wood/metal; name/date",
    "description": "Acrylic/wood/metal; name/date. Tree decoration",
    "highlights": [
      "Acrylic/wood/metal; name/date",
      "Tree decoration",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_196_1",
        "sku": "SKU-0196",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_197",
    "slug": "personalized-stocking",
    "name": "Personalized stocking",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Name embroidery/print",
    "description": "Name embroidery/print. Kids' gifts",
    "highlights": [
      "Name embroidery/print",
      "Kids' gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_197_1",
        "sku": "SKU-0197",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_198",
    "slug": "christmas-gift-hamper",
    "name": "Christmas gift hamper",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Stationery, mug, treats, keepsake",
    "description": "Stationery, mug, treats, keepsake. Corporate/family gifting",
    "highlights": [
      "Stationery, mug, treats, keepsake",
      "Corporate/family gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_198_1",
        "sku": "SKU-0198",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_199",
    "slug": "santa-themed-stationery-kit",
    "name": "Santa-themed stationery kit",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Pencil, eraser, notebook, pouch",
    "description": "Pencil, eraser, notebook, pouch. Kids' gifts",
    "highlights": [
      "Pencil, eraser, notebook, pouch",
      "Kids' gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_199_1",
        "sku": "SKU-0199",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_200",
    "slug": "personalized-notebook-diary",
    "name": "Personalized notebook/diary",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Festive cover and name",
    "description": "Festive cover and name. Seasonal gifts",
    "highlights": [
      "Festive cover and name",
      "Seasonal gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_200_1",
        "sku": "SKU-0200",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_201",
    "slug": "acrylic-christmas-led-d-cor",
    "name": "Acrylic Christmas LED d\u00e9cor",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Festive silhouette or message",
    "description": "Festive silhouette or message. Home/office d\u00e9cor",
    "highlights": [
      "Festive silhouette or message",
      "Home/office d\u00e9cor",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_201_1",
        "sku": "SKU-0201",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_202",
    "slug": "custom-greeting-card",
    "name": "Custom greeting card",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Printed message and branding",
    "description": "Printed message and branding. Personal/corporate greetings",
    "highlights": [
      "Printed message and branding",
      "Personal/corporate greetings",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_202_1",
        "sku": "SKU-0202",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_203",
    "slug": "christmas-gift-tags-and-stickers",
    "name": "Christmas gift tags and stickers",
    "categorySlug": "special-event",
    "subcategory": "Christmas Gifts",
    "shortDescription": "Custom name/brand",
    "description": "Custom name/brand. Gift packaging",
    "highlights": [
      "Custom name/brand",
      "Gift packaging",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_203_1",
        "sku": "SKU-0203",
        "name": "Standard",
        "attributes": {
          "category": "Christmas Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "christmas-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_204",
    "slug": "diwali-corporate-gift-hamper",
    "name": "Diwali corporate gift hamper",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Curated dry-fruit/snack box and keepsake",
    "description": "Curated dry-fruit/snack box and keepsake. Corporate/family gifting",
    "highlights": [
      "Curated dry-fruit/snack box and keepsake",
      "Corporate/family gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_204_1",
        "sku": "SKU-0204",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_205",
    "slug": "personalized-diwali-mug",
    "name": "Personalized Diwali mug",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Festive print and name",
    "description": "Festive print and name. Personal gifting",
    "highlights": [
      "Festive print and name",
      "Personal gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_205_1",
        "sku": "SKU-0205",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_206",
    "slug": "diwali-photo-frame",
    "name": "Diwali photo frame",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Festive family design",
    "description": "Festive family design. Family gifting",
    "highlights": [
      "Festive family design",
      "Family gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_206_1",
        "sku": "SKU-0206",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_207",
    "slug": "acrylic-festive-led-lamp",
    "name": "Acrylic festive LED lamp",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Decorative message/design",
    "description": "Decorative message/design. Home d\u00e9cor",
    "highlights": [
      "Decorative message/design",
      "Home d\u00e9cor",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_207_1",
        "sku": "SKU-0207",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_208",
    "slug": "personalized-diary-and-pen-set",
    "name": "Personalized diary and pen set",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Festive sleeve and logo/name",
    "description": "Festive sleeve and logo/name. Corporate gifting",
    "highlights": [
      "Festive sleeve and logo/name",
      "Corporate gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_208_1",
        "sku": "SKU-0208",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_209",
    "slug": "custom-dry-fruit-box",
    "name": "Custom dry-fruit box",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Compartment box; branded sleeve",
    "description": "Compartment box; branded sleeve. Corporate/family gifting",
    "highlights": [
      "Compartment box; branded sleeve",
      "Corporate/family gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_209_1",
        "sku": "SKU-0209",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_210",
    "slug": "decorative-gift-tray",
    "name": "Decorative gift tray",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Wood/acrylic; name/logo",
    "description": "Wood/acrylic; name/logo. Premium gifting",
    "highlights": [
      "Wood/acrylic; name/logo",
      "Premium gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_210_1",
        "sku": "SKU-0210",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_211",
    "slug": "diwali-greeting-card",
    "name": "Diwali greeting card",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Printed or customized",
    "description": "Printed or customized. Personal/corporate greetings",
    "highlights": [
      "Printed or customized",
      "Personal/corporate greetings",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_211_1",
        "sku": "SKU-0211",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_212",
    "slug": "gift-bags-and-tags",
    "name": "Gift bags and tags",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Festive artwork; custom branding",
    "description": "Festive artwork; custom branding. Packaging",
    "highlights": [
      "Festive artwork; custom branding",
      "Packaging",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_212_1",
        "sku": "SKU-0212",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_213",
    "slug": "employee-festive-gift-box",
    "name": "Employee festive gift box",
    "categorySlug": "special-event",
    "subcategory": "Diwali Gifts",
    "shortDescription": "Useful gift, sweets/snacks, greeting card",
    "description": "Useful gift, sweets/snacks, greeting card. Employee gifting",
    "highlights": [
      "Useful gift, sweets/snacks, greeting card",
      "Employee gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_213_1",
        "sku": "SKU-0213",
        "name": "Standard",
        "attributes": {
          "category": "Diwali Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "diwali-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_214",
    "slug": "personalized-eid-mug",
    "name": "Personalized Eid mug",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Eid artwork, name, greeting",
    "description": "Eid artwork, name, greeting. Family/friend gifting",
    "highlights": [
      "Eid artwork, name, greeting",
      "Family/friend gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_214_1",
        "sku": "SKU-0214",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_215",
    "slug": "eid-gift-hamper",
    "name": "Eid gift hamper",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Curated dates, dry fruits, mug or keepsake",
    "description": "Curated dates, dry fruits, mug or keepsake. Family/corporate gifting",
    "highlights": [
      "Curated dates, dry fruits, mug or keepsake",
      "Family/corporate gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_215_1",
        "sku": "SKU-0215",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_216",
    "slug": "personalized-prayer-mat-bag",
    "name": "Personalized prayer mat bag",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Name embroidery/print",
    "description": "Name embroidery/print. Personal gifting",
    "highlights": [
      "Name embroidery/print",
      "Personal gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_216_1",
        "sku": "SKU-0216",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_217",
    "slug": "customized-tasbeeh-box",
    "name": "Customized tasbeeh box",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Name and Eid message",
    "description": "Name and Eid message. Personal gifting",
    "highlights": [
      "Name and Eid message",
      "Personal gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_217_1",
        "sku": "SKU-0217",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_218",
    "slug": "eid-photo-frame",
    "name": "Eid photo frame",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Family photo and greeting",
    "description": "Family photo and greeting. Family gifting",
    "highlights": [
      "Family photo and greeting",
      "Family gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_218_1",
        "sku": "SKU-0218",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_219",
    "slug": "acrylic-eid-d-cor-table-sign",
    "name": "Acrylic Eid d\u00e9cor / table sign",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Crescent, mosque silhouette, greeting",
    "description": "Crescent, mosque silhouette, greeting. Home d\u00e9cor",
    "highlights": [
      "Crescent, mosque silhouette, greeting",
      "Home d\u00e9cor",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_219_1",
        "sku": "SKU-0219",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_220",
    "slug": "personalized-water-bottle-2",
    "name": "Personalized water bottle",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Name and Eid design",
    "description": "Name and Eid design. Kids' gifts",
    "highlights": [
      "Name and Eid design",
      "Kids' gifts",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_220_1",
        "sku": "SKU-0220",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": true,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_221",
    "slug": "kids-eid-activity-kit",
    "name": "Kids' Eid activity kit",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Colouring, puzzles, stationery",
    "description": "Colouring, puzzles, stationery. Children's gifting",
    "highlights": [
      "Colouring, puzzles, stationery",
      "Children's gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_221_1",
        "sku": "SKU-0221",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_222",
    "slug": "eidi-money-envelope",
    "name": "Eidi money envelope",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Custom printed; name/message",
    "description": "Custom printed; name/message. Eidi presentation",
    "highlights": [
      "Custom printed; name/message",
      "Eidi presentation",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_222_1",
        "sku": "SKU-0222",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_223",
    "slug": "eid-greeting-card",
    "name": "Eid greeting card",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Personalized message and design",
    "description": "Personalized message and design. Personal/corporate greetings",
    "highlights": [
      "Personalized message and design",
      "Personal/corporate greetings",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_223_1",
        "sku": "SKU-0223",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_224",
    "slug": "eid-gift-box-packaging",
    "name": "Eid gift box packaging",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Rigid box, sleeve, insert, ribbon",
    "description": "Rigid box, sleeve, insert, ribbon. Premium gifting",
    "highlights": [
      "Rigid box, sleeve, insert, ribbon",
      "Premium gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_224_1",
        "sku": "SKU-0224",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_225",
    "slug": "customized-dates-box",
    "name": "Customized dates box",
    "categorySlug": "special-event",
    "subcategory": "Eid Gifts",
    "shortDescription": "Food-safe insert; branding",
    "description": "Food-safe insert; branding. Ramadan/Eid gifting",
    "highlights": [
      "Food-safe insert; branding",
      "Ramadan/Eid gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_225_1",
        "sku": "SKU-0225",
        "name": "Standard",
        "attributes": {
          "category": "Eid Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "eid-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_226",
    "slug": "ramadan-planner",
    "name": "Ramadan planner",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Daily goals, calendar, habit tracker",
    "description": "Daily goals, calendar, habit tracker. Ramadan preparation",
    "highlights": [
      "Daily goals, calendar, habit tracker",
      "Ramadan preparation",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_226_1",
        "sku": "SKU-0226",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_227",
    "slug": "personalized-ramadan-journal",
    "name": "Personalized Ramadan journal",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Name, reflection prompts, custom cover",
    "description": "Name, reflection prompts, custom cover. Personal gifting",
    "highlights": [
      "Name, reflection prompts, custom cover",
      "Personal gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_227_1",
        "sku": "SKU-0227",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_228",
    "slug": "ramadan-kids-activity-kit",
    "name": "Ramadan kids' activity kit",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Activity sheets, stickers, colouring",
    "description": "Activity sheets, stickers, colouring. Children's Ramadan gifts",
    "highlights": [
      "Activity sheets, stickers, colouring",
      "Children's Ramadan gifts",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_228_1",
        "sku": "SKU-0228",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_229",
    "slug": "ramadan-calendar",
    "name": "Ramadan calendar",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Countdown or daily good-deed calendar",
    "description": "Countdown or daily good-deed calendar. Family/children",
    "highlights": [
      "Countdown or daily good-deed calendar",
      "Family/children",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_229_1",
        "sku": "SKU-0229",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_230",
    "slug": "personalized-quran-stand",
    "name": "Personalized Quran stand",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Wood/acrylic; name engraving",
    "description": "Wood/acrylic; name engraving. Personal gifting",
    "highlights": [
      "Wood/acrylic; name engraving",
      "Personal gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_230_1",
        "sku": "SKU-0230",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_231",
    "slug": "ramadan-eid-greeting-card-set",
    "name": "Ramadan/Eid greeting card set",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Custom message and artwork",
    "description": "Custom message and artwork. Family/corporate greetings",
    "highlights": [
      "Custom message and artwork",
      "Family/corporate greetings",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_231_1",
        "sku": "SKU-0231",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_232",
    "slug": "dates-gift-box",
    "name": "Dates gift box",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Food-safe compartments; custom sleeve",
    "description": "Food-safe compartments; custom sleeve. Iftar and corporate gifting",
    "highlights": [
      "Food-safe compartments; custom sleeve",
      "Iftar and corporate gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_232_1",
        "sku": "SKU-0232",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_233",
    "slug": "iftar-table-gift-set",
    "name": "Iftar table gift set",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Dates box, bottle, napkin/keepsake",
    "description": "Dates box, bottle, napkin/keepsake. Family gifting",
    "highlights": [
      "Dates box, bottle, napkin/keepsake",
      "Family gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_233_1",
        "sku": "SKU-0233",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_234",
    "slug": "ramadan-charity-donation-box",
    "name": "Ramadan charity / donation box",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Custom branded collection box",
    "description": "Custom branded collection box. Community initiatives",
    "highlights": [
      "Custom branded collection box",
      "Community initiatives",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_234_1",
        "sku": "SKU-0234",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_235",
    "slug": "ramadan-lantern-d-cor",
    "name": "Ramadan lantern d\u00e9cor",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "LED lantern; safe battery-powered option",
    "description": "LED lantern; safe battery-powered option. Home d\u00e9cor",
    "highlights": [
      "LED lantern; safe battery-powered option",
      "Home d\u00e9cor",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_235_1",
        "sku": "SKU-0235",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_236",
    "slug": "ramadan-gift-hamper",
    "name": "Ramadan gift hamper",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Planner, dates, mug, keepsake",
    "description": "Planner, dates, mug, keepsake. Premium gifting",
    "highlights": [
      "Planner, dates, mug, keepsake",
      "Premium gifting",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_236_1",
        "sku": "SKU-0236",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_237",
    "slug": "personalized-dua-reminder-cards",
    "name": "Personalized dua / reminder cards",
    "categorySlug": "special-event",
    "subcategory": "Ramadan Gifts",
    "shortDescription": "Printed card deck and holder",
    "description": "Printed card deck and holder. Personal gifting",
    "highlights": [
      "Printed card deck and holder",
      "Personal gifting",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_237_1",
        "sku": "SKU-0237",
        "name": "Standard",
        "attributes": {
          "category": "Ramadan Gifts"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "ramadan-gifts",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_238",
    "slug": "onam-gift-hamper",
    "name": "Onam gift hamper",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Festive gifts, stationery, branded packaging",
    "description": "Festive gifts, stationery, branded packaging. Onam",
    "highlights": [
      "Festive gifts, stationery, branded packaging",
      "Onam",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_238_1",
        "sku": "SKU-0238",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_239",
    "slug": "onam-greeting-card",
    "name": "Onam greeting card",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Custom printed greetings",
    "description": "Custom printed greetings. Onam",
    "highlights": [
      "Custom printed greetings",
      "Onam",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_239_1",
        "sku": "SKU-0239",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_240",
    "slug": "new-year-diary-and-calendar-set",
    "name": "New Year diary and calendar set",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Branded/personalized diary, calendar, pen",
    "description": "Branded/personalized diary, calendar, pen. New Year",
    "highlights": [
      "Branded/personalized diary, calendar, pen",
      "New Year",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_240_1",
        "sku": "SKU-0240",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_241",
    "slug": "teachers-day-gift-set",
    "name": "Teachers' Day gift set",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Mug, pen, diary, appreciation card",
    "description": "Mug, pen, diary, appreciation card. Teachers' Day",
    "highlights": [
      "Mug, pen, diary, appreciation card",
      "Teachers' Day",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_241_1",
        "sku": "SKU-0241",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_242",
    "slug": "mother-s-day-photo-gift",
    "name": "Mother's Day photo gift",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Frame, mug, plaque, cushion",
    "description": "Frame, mug, plaque, cushion. Mother's Day",
    "highlights": [
      "Frame, mug, plaque, cushion",
      "Mother's Day",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_242_1",
        "sku": "SKU-0242",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_243",
    "slug": "father-s-day-personalized-gift",
    "name": "Father's Day personalized gift",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Mug, keychain, desk accessory",
    "description": "Mug, keychain, desk accessory. Father's Day",
    "highlights": [
      "Mug, keychain, desk accessory",
      "Father's Day",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_243_1",
        "sku": "SKU-0243",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_244",
    "slug": "women-s-day-gift-set",
    "name": "Women's Day gift set",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Diary, bottle, keepsake, gift box",
    "description": "Diary, bottle, keepsake, gift box. Women's Day",
    "highlights": [
      "Diary, bottle, keepsake, gift box",
      "Women's Day",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_244_1",
        "sku": "SKU-0244",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_245",
    "slug": "graduation-farewell-gift",
    "name": "Graduation / farewell gift",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Photo frame, plaque, diary, medal",
    "description": "Photo frame, plaque, diary, medal. Graduation/farewell",
    "highlights": [
      "Photo frame, plaque, diary, medal",
      "Graduation/farewell",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_245_1",
        "sku": "SKU-0245",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_246",
    "slug": "wedding-return-gift",
    "name": "Wedding return gift",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Personalized keepsake, mug, box",
    "description": "Personalized keepsake, mug, box. Weddings",
    "highlights": [
      "Personalized keepsake, mug, box",
      "Weddings",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_246_1",
        "sku": "SKU-0246",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_247",
    "slug": "housewarming-gift",
    "name": "Housewarming gift",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Name plate, photo frame, d\u00e9cor",
    "description": "Name plate, photo frame, d\u00e9cor. Housewarming",
    "highlights": [
      "Name plate, photo frame, d\u00e9cor",
      "Housewarming",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_247_1",
        "sku": "SKU-0247",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_248",
    "slug": "baby-welcome-gift",
    "name": "Baby welcome gift",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Photo frame, name plaque, keepsake",
    "description": "Photo frame, name plaque, keepsake. New baby celebrations",
    "highlights": [
      "Photo frame, name plaque, keepsake",
      "New baby celebrations",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_248_1",
        "sku": "SKU-0248",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_249",
    "slug": "valentine-s-day-photo-gift",
    "name": "Valentine's Day photo gift",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Couple mug, frame, LED lamp",
    "description": "Couple mug, frame, LED lamp. Valentine's Day",
    "highlights": [
      "Couple mug, frame, LED lamp",
      "Valentine's Day",
      "Priority: Medium"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_249_1",
        "sku": "SKU-0249",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_250",
    "slug": "easter-gift-set",
    "name": "Easter gift set",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Personalized mug, activity kit, greeting",
    "description": "Personalized mug, activity kit, greeting. Easter",
    "highlights": [
      "Personalized mug, activity kit, greeting",
      "Easter",
      "Priority: Low"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_250_1",
        "sku": "SKU-0250",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  },
  {
    "id": "p_251",
    "slug": "event-invitation-and-favour-set",
    "name": "Event invitation and favour set",
    "categorySlug": "special-event",
    "subcategory": "Other Seasonal & Life Events",
    "shortDescription": "Invitation, thank-you card, favour packaging",
    "description": "Invitation, thank-you card, favour packaging. Private events",
    "highlights": [
      "Invitation, thank-you card, favour packaging",
      "Private events",
      "Priority: High"
    ],
    "baseUnit": "piece",
    "variants": [
      {
        "id": "v_251_1",
        "sku": "SKU-0251",
        "name": "Standard",
        "attributes": {
          "category": "Other Seasonal & Life Events"
        },
        "pricingMode": "enquiry_only",
        "isDefault": true
      }
    ],
    "priceNote": "Price will be updated. Send enquiry for quote.",
    "tags": [
      "other-seasonal-life-events",
      "special-events"
    ],
    "status": "published",
    "isFeatured": false,
    "isDemo": true,
    "accent": "from-rose-100 via-pink-50 to-white",
    "icon": "gift"
  }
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
export function getProductsBySubcategory(categorySlug: string, subcategory: string): ShopProduct[] {
  return getProductsByCategory(categorySlug).filter((product) => product.subcategory === subcategory);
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
export function formatPaise(paise?: number): string {
  if (paise === undefined) return 'Price on enquiry';
  return `₹${(paise / 100).toLocaleString('en-IN', {
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}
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
