import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Info } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductCard } from '@/components/ProductCard';
import { CategoryIcon } from '@/components/CatalogVisuals';
import {
  getCategories,
  getAllProducts,
  getCategory,
  getFeaturedProducts,
  getProductsByCategory,
  getProductsBySubcategory,
} from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Shop — Femorae',
  description: 'School, Corporate and Special Event products. Browse catalogue and request a quote.',
};

interface ShopPageProps {
  searchParams: { category?: string | string[]; sub?: string | string[] };
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  const categories = getCategories();
  const requestedCategory = typeof searchParams.category === 'string' ? searchParams.category : undefined;
  const requestedSub = typeof searchParams.sub === 'string' ? searchParams.sub : undefined;
  const activeCategory = requestedCategory ? getCategory(requestedCategory) : undefined;
  const activeSub = activeCategory && requestedSub && activeCategory.subcategories.includes(requestedSub) ? requestedSub : undefined;

  const visibleProducts = activeCategory
    ? (activeSub ? getProductsBySubcategory(activeCategory.slug, activeSub) : getProductsByCategory(activeCategory.slug))
    : getAllProducts();
  const featuredProducts = activeCategory ? [] : getFeaturedProducts().slice(0, 6);

  const grouped = activeCategory && !activeSub
    ? activeCategory.subcategories.map((sub) => ({
        sub,
        items: getProductsBySubcategory(activeCategory.slug, sub),
      })).filter((g) => g.items.length > 0)
    : null;

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-gray-100 bg-gradient-to-br from-primary-50 via-white to-primary-50 px-4 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-700">The Femorae shop</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-brand-green sm:text-5xl">
              Products for Schools, Corporates & Special Events.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              Browse by category and subcategory. Prices will be updated — send an enquiry for a quote.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/id-cards" className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700">
                Configure ID cards <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/enquiry" className="inline-flex items-center gap-2 rounded-xl border border-primary-200 bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50">
                Request a quote
              </Link>
            </div>
          </div>
        </section>

        {/* Main categories */}
        <section className="px-4 pt-10">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Category</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href="/shop" className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeCategory ? 'border border-gray-200 bg-white text-gray-600 hover:border-primary-300 hover:text-primary-700' : 'bg-primary-600 text-white'}`}>
                All products
              </Link>
              {categories.map((category) => (
                <Link key={category.slug} href={`/shop?category=${category.slug}`} className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeCategory?.slug === category.slug ? 'bg-primary-600 text-white' : 'border border-gray-200 bg-white text-gray-600 hover:border-primary-300 hover:text-primary-700'}`}>
                  {category.name}
                </Link>
              ))}
            </div>

            {activeCategory && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Sub category</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href={`/shop?category=${activeCategory.slug}`} className={`rounded-full px-3 py-1.5 text-sm transition-colors ${!activeSub ? 'bg-primary-100 text-primary-800 font-medium' : 'border border-gray-200 bg-white text-gray-600 hover:border-primary-300'}`}>
                    All {activeCategory.name}
                  </Link>
                  {activeCategory.subcategories.map((sub) => (
                    <Link key={sub} href={`/shop?category=${activeCategory.slug}&sub=${encodeURIComponent(sub)}`} className={`rounded-full px-3 py-1.5 text-sm transition-colors ${activeSub === sub ? 'bg-primary-100 text-primary-800 font-medium' : 'border border-gray-200 bg-white text-gray-600 hover:border-primary-300'}`}>
                      {sub}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {featuredProducts.length > 0 && !activeCategory && (
          <section className="px-4 pt-10">
            <div className="mx-auto max-w-6xl">
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <h2 className="text-xl font-semibold text-brand-green">Featured</h2>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            </div>
          </section>
        )}

        <section className="px-4 py-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-xl font-semibold text-brand-green">
                {activeCategory ? (activeSub ? `${activeCategory.name} · ${activeSub}` : activeCategory.name) : 'All products'}
              </h2>
              <p className="text-sm text-gray-500">{visibleProducts.length} product{visibleProducts.length === 1 ? '' : 's'}</p>
            </div>

            {grouped ? (
              <div className="space-y-10">
                {grouped.map((group) => (
                  <div key={group.sub}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold text-brand-green">{group.sub}</h3>
                      <Link href={`/shop?category=${activeCategory!.slug}&sub=${encodeURIComponent(group.sub)}`} className="text-sm font-medium text-primary-700 hover:text-primary-800">View all</Link>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.slice(0, 6).map((product) => <ProductCard key={product.id} product={product} />)}
                    </div>
                    {group.items.length > 6 && (
                      <p className="mt-3 text-sm text-gray-500">+ {group.items.length - 6} more in {group.sub}. <Link className="text-primary-700 font-medium" href={`/shop?category=${activeCategory!.slug}&sub=${encodeURIComponent(group.sub)}`}>View all</Link></p>
                    )}
                  </div>
                ))}
              </div>
            ) : visibleProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
                <h3 className="text-lg font-semibold text-brand-green">Nothing here yet</h3>
                <p className="mt-2 text-sm text-gray-500">This category is being prepared.</p>
                <Link href="/enquiry" className="mt-4 inline-flex rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700">Request a quote</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            )}
          </div>
        </section>

        <section className="border-t border-gray-100 bg-white px-4 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold tracking-tight text-brand-green">Browse by category</h2>
            <p className="mt-2 max-w-2xl text-gray-600">School, Corporate and Special Events — with subcategories for easy selection.</p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <Link key={category.slug} href={category.href} className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700"><CategoryIcon icon={category.icon} /></span>
                  <h3 className="mt-4 text-lg font-semibold text-brand-green group-hover:text-primary-700">{category.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-500">{category.description}</p>
                  <p className="mt-3 text-xs text-gray-400">{category.subcategories.join(' · ')}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700">Browse <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-14">
          <div className="mx-auto max-w-6xl rounded-3xl bg-brand-green px-6 py-10 sm:px-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Need bulk pricing?</h2>
                <p className="mt-2 max-w-xl text-gray-300">Send product, quantity and notes. We’ll confirm the quote and delivery.</p>
              </div>
              <Link href="/enquiry" className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-green transition-colors hover:bg-primary-50">
                Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
