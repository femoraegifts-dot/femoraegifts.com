import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { claim } from '@/config/copy';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Femorae - Premium ID Cards for Schools & Organisations',
    template: '%s | Femorae',
  },
  description: `Order premium ID cards with custom lanyards and notches. ${claim('advanceTerms')}`,
  openGraph: {
    type: 'website',
    siteName: 'Femorae',
    title: 'Femorae - Premium ID Cards for Schools & Organisations',
    description: `Order premium ID cards with custom lanyards and notches. ${claim('advanceTerms')}`,
  },
  robots: {
    index: process.env.NODE_ENV === 'production' && process.env.ALLOW_DEMO_BUILD !== 'true',
    follow: process.env.NODE_ENV === 'production' && process.env.ALLOW_DEMO_BUILD !== 'true',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-700 focus:shadow-lg"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}