import Link from 'next/link';
import { CreditCard, Gift, Layers, Package, Ribbon, ShoppingBag } from 'lucide-react';
import type { ShopCategory, ShopProduct } from '@/lib/catalog';
import { getWhatsAppHref } from '@/config/site';

const iconMap = {
  card: CreditCard,
  ribbon: Ribbon,
  holder: Layers,
  pouch: ShoppingBag,
  gift: Gift,
} as const;

export function CategoryIcon({
  icon,
  className = 'h-6 w-6',
}: {
  icon: ShopCategory['icon'];
  className?: string;
}) {
  const Icon = iconMap[icon] ?? Package;
  return <Icon className={className} aria-hidden="true" />;
}

/**
 * Placeholder artwork until the owner supplies real photography (Slice 9).
 * Uses an accessible label instead of pretending to be a product photo.
 */
export function ProductVisual({
  product,
  className = 'aspect-[4/3]',
}: {
  product: ShopProduct;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-t-2xl bg-gradient-to-br ${product.accent} ${className}`}
      role="img"
      aria-label={`${product.name} placeholder image`}
    >
      <div className="flex flex-col items-center gap-2 text-primary-700/70">
        <CategoryIcon icon={product.icon} className="h-10 w-10" />
        <span className="text-xs font-medium uppercase tracking-wide">Femorae</span>
      </div>
      {product.isDemo && (
        <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-primary-700">
          Placeholder image
        </span>
      )}
    </div>
  );
}

export function DemoPriceBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-800">
      Demo prices
    </span>
  );
}

export function EnquiryActions({
  product,
  quantity,
}: {
  product?: ShopProduct;
  quantity?: number;
}) {
  const params = new URLSearchParams();
  if (product) {
    params.set('product', product.slug);
    params.set('productName', product.name);
  }
  if (quantity && quantity > 0) params.set('quantity', String(quantity));
  const query = params.toString();
  const href = `/enquiry${query ? `?${query}` : ''}`;

  const whatsappText = product
    ? `Hello Femorae, I would like a quote for ${product.name}.`
    : 'Hello Femorae, I would like a quote for ID cards.';
  const whatsappHref = getWhatsAppHref(whatsappText);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Link
        href={href}
        className="inline-flex flex-1 items-center justify-center rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
      >
        Request a quote
      </Link>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex flex-1 items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-primary-300 hover:text-primary-700"
      >
        WhatsApp us
      </a>
    </div>
  );
}
