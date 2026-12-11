import type { MetadataRoute } from 'next';
import { getAllProducts } from '@/lib/catalog';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/id-cards',
    '/shop',
    '/enquiry',
    '/templates',
    '/studio',
    '/how-it-works',
    '/about',
    '/contact',
    '/terms',
    '/privacy',
    '/refund',
    '/shipping',
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.7,
  }));

  const productRoutes = getAllProducts().map((product) => ({
    url: `${siteUrl}/shop/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes];
}
