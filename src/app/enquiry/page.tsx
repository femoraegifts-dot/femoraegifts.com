import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { EnquiryForm, EnquirySidebar } from './enquiry-form';
import { claim } from '@/config/copy';

export const metadata: Metadata = {
  title: 'Request a quote — Femorae',
  description: `Request a quote for 1000+ ID cards, printed lanyards, holders, pouches or corporate gifts. ${claim('replyWindow')}`,
};

export default function EnquiryPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" className="px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-700">
              Special pricing
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-green sm:text-5xl">
              Tell us what you need. We&apos;ll quote it.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Use this form for 1000+ ID cards, mixed orders, printed lanyards or any
              gift item. The team replies with a written quote — no payment is taken
              here.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-500 shadow-sm">
                    Loading the enquiry form…
                  </div>
                }
              >
                <EnquiryForm />
              </Suspense>
            </div>
            <EnquirySidebar />
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
