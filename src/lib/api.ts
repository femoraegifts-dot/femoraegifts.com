import axios from 'axios';
import { claim } from '@/config/copy';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://femorae-id-backend-rahman.onrender.com';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Variant {
  id: string;
  name: string;
  sku: string;
  description?: string;
  imageUrl?: string;
  category: string;
  categorySlug: string;
  priceSlabs: PriceSlab[];
}

export interface PriceSlab {
  minQuantity: number;
  maxQuantity: number;
  basePrice: number;
  isDemo: boolean;
}

export interface LanyardAddon {
  id: string;
  name: string;
  sizeMm: number;
  priceAdjust: number;
  isDefault: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface NotchAddon {
  id: string;
  name: string;
  priceAdjust: number;
  isDefault: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface PriceQuote {
  variantId: string;
  variantName: string;
  quantity: number;
  basePrice: number;
  lanyardAdjustment: number;
  notchAdjustment: number;
  unitPrice: number;
  totalAmount: number;
  advanceAmount: number;
  balanceAmount: number;
  advancePercentage: number;
  gstRate: number;
  gstInclusive: boolean;
  deliveryNote: string;
  isEnquiryRequired: boolean;
  enquiryMessage?: string;
}

export interface CreateOrderRequest {
  variantId: string;
  quantity: number;
  lanyardAddonId: string;
  notchAddonId: string;
  customerName: string;
  contactPerson: string;
  phone: string;
  email: string;
  confirmEmail: string;
  addressCity: string;
  addressPincode: string;
  addressFull?: string;
}

export interface CreateOrderResponse {
  order: {
    id: string;
    orderNumber: string;
    status: string;
    totalAmount: number;
    advanceAmount: number;
    balanceAmount: number;
    customerName: string;
    contactPerson: string;
    email: string;
    phone: string;
  };
  razorpayOrder: {
    id: string;
    amount: number;
    currency: string;
    keyId: string;
  };
}

/**
 * PROTOTYPE routes (`/api/shop/*`).
 *
 * These are served by the prototype `/api` app and are kept only so the
 * existing configurator keeps working while the port finishes. The contract
 * with the system of record is in docs/api-contract.md and uses
 * `/api/pricing/*` and `/api/orders/*`.
 *
 * TODO(slice-8): move the configurator to `pricingApi` + `ordersApi` below.
 */
export const shopApi = {
  getVariants: () => api.get<{ variants: Variant[] }>('/api/shop/variants'),
  getLanyards: () => api.get<{ lanyards: LanyardAddon[] }>('/api/shop/lanyards'),
  getNotches: () => api.get<{ notches: NotchAddon[] }>('/api/shop/notches'),
  getPriceQuote: (data: { variantId: string; quantity: number; lanyardAddonId?: string; notchAddonId?: string }) =>
    api.post<{ quote: PriceQuote }>('/api/shop/price-quote', data),
  createOrder: (data: CreateOrderRequest) => api.post<CreateOrderResponse>('/api/shop/orders', data),
};

// ---------------------------------------------------------------------------
// femorae-backend contract client (docs/api-contract.md)
// ---------------------------------------------------------------------------

/**
 * Mock mode keeps the site usable with no backend running.
 * Set NEXT_PUBLIC_USE_MOCK_DATA=false to call the real backend.
 * Default is real-backend mode when a non-local API URL is configured.
 */
export const isMockMode = process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true';

export interface EnquiryRequest {
  /** ID card model id, once the catalog API exposes variant ids. */
  variantId?: string;
  /** Shop product context (generic products are quoted by the team). */
  productSlug?: string;
  productName?: string;
  /** Free-text model/tier for ID card quotes. */
  idCardModel?: string;
  quantity: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress?: string;
  artworkNotes?: string;
  /** Honeypot: must always be empty. */
  website?: string;
}

export interface EnquiryResponse {
  enquiryNumber: string;
  message: string;
}

export interface PriceQuoteContractRequest {
  variantId: string;
  quantity: number;
  lanyardId?: string;
  notchId?: string;
}

function mockEnquiryNumber(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const suffix = String(Math.floor(100000 + Math.random() * 900000));
  return `ENQ-${yy}${mm}-${suffix}`;
}

export const enquiryApi = {
  submit: async (payload: EnquiryRequest): Promise<EnquiryResponse> => {
    if (isMockMode) {
      await new Promise((resolve) => setTimeout(resolve, 700));
      return {
        enquiryNumber: mockEnquiryNumber(),
        message: claim('replyWindow'),
      };
    }

    const response = await api.post('/api/pricing/enquiry', payload);
    const data = response.data?.data ?? response.data;
    return {
      enquiryNumber: data.enquiryNumber,
      message: data.message ?? claim('replyWindow'),
    };
  },
};

export const pricingApi = {
  getVariants: () => api.get('/api/pricing/variants'),
  getLanyards: () => api.get('/api/pricing/lanyards'),
  getNotches: () => api.get('/api/pricing/notches'),
  getPriceQuote: (data: PriceQuoteContractRequest) =>
    api.post('/api/pricing/quote', data),
};

export const ordersApi = {
  create: (payload: unknown) => api.post('/api/orders/create', payload),
  getStatus: (orderNumber: string) => api.get(`/api/orders/${orderNumber}`),
};

export const formatPrice = (paise: number): string => {
  return `₹${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatPriceShort = (paise: number): string => {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
};