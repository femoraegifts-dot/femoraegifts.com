import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ShopProduct } from '@/lib/catalog';
import { getCategory, getPriceRange } from '@/lib/catalog';
import { ProductVisual } from '@/components/CatalogVisuals';

export function ProductCard({ product }: { product: ShopProduct }) {
  const category = getCategory(product.categorySlug);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/shop/${product.slug}`} aria-label={product.name} className="block">
        <ProductVisual product={product} />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-primary-700">
            {category?.name ?? 'Shop'}{product.subcategory ? ` · ${product.subcategory}` : ''}
          </span>
          {product.isDemo && (
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-500">
              Demo
            </span>
          )}
        </div>

        <h3 className="mt-2 text-lg font-semibold text-brand-green">
          <Link href={`/shop/${product.slug}`} className="hover:text-primary-700">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-500">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-brand-green">
            {getPriceRange(product)}
          </span>
          <Link
            href={`/shop/${product.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800"
          >
            View
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
