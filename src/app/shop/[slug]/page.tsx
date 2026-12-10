import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Info, Package } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductCard } from '@/components/ProductCard';
import { DemoPriceBadge, EnquiryActions, ProductVisual } from '@/components/CatalogVisuals';
import {
  formatPaise,
  getAllProducts,
  getCategory,
  getProduct,
  getRelatedProducts,
} from '@/lib/catalog';

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: 'Product not found — Femorae' };
  return {
    title: `${product.name} — Femorae`,
    description: product.shortDescription,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const related = getRelatedProducts(product);

  return (
    <>
      <SiteHeader />

      <main id="main-content" className="px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-gray-500">
            <Link href="/shop" className="hover:text-primary-700">Shop</Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            {category && (
              <>
                <Link href={`/shop?category=${category.slug}`} className="hover:text-primary-700">
                  {category.name}
                </Link>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
            <span className="font-medium text-brand-green">{product.name}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
            {/* Visual */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <ProductVisual product={product} className="aspect-square" />
            </div>

            {/* Details */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-700">
                    {category.name}
                  </span>
                )}
                {product.isDemo && <DemoPriceBadge />}
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-brand-green sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-gray-600">
                {product.shortDescription}
              </p>

              <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                  Options
                </h2>
                {product.variants.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {product.variants.map((variant) => (
                      <li
                        key={variant.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-gray-50 px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-brand-green">{variant.name}</p>
                          <p className="text-xs text-gray-500">
                            {Object.entries(variant.attributes)
                              .map(([key, value]) => `${key}: ${value}`)
                              .join(' · ')}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-brand-green">
                          {product.categorySlug !== 'id-cards' ||
                          variant.pricingMode === 'enquiry_only'
                            ? 'Price on enquiry'
                            : `${formatPaise(variant.priceFromPaise)} / ${product.baseUnit}`}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-gray-500">Options confirmed with the team.</p>
                )}

                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-gray-500">
                  <Info className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  {product.priceNote}
                </p>
              </div>

              <div className="mt-6">
                <EnquiryActions product={product} />
                <p className="mt-3 text-center text-xs text-gray-500 sm:text-left">
                  No online payment for this product. Delivery is charged separately by
                  location and weight.
                </p>
              </div>

              {product.highlights.length > 0 && (
                <ul className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm text-gray-600">
                      <Package className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Description */}
          <section className="mt-14 max-w-3xl">
            <h2 className="text-xl font-semibold text-brand-green">About this product</h2>
            <p className="mt-3 leading-relaxed text-gray-600">{product.description}</p>
            {product.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-500"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* Related */}
          {related.length > 0 && (
            <section className="mt-16">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-xl font-semibold text-brand-green">You may also need</h2>
                <Link href="/shop" className="text-sm font-semibold text-primary-700 hover:text-primary-800">
                  View all
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
