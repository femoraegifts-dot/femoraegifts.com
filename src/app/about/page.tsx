import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Building2, Layers, Users } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { getCategory } from '@/lib/catalog';
import { claim } from '@/config/copy';

export const metadata: Metadata = {
  title: 'About Femorae — Femorae',
  description:
    'Femorae prints school and organisation ID cards, lanyards and essentials to order, with design approval before production.',
};

const values = [
  {
    icon: BadgeCheck,
    title: claim('proofShort'),
    body: `${claim('proofBeforePrint')} Mistakes caught at design stage cost nothing; mistakes caught after printing cost a full reprint.`,
  },
  {
    icon: Layers,
    title: 'One supplier for the set',
    body: 'Cards, lanyards, holders and pouches are quoted together, so widths and colours match instead of arriving from three different vendors.',
  },
  {
    icon: Users,
    title: 'Built for school terms',
    body: claim('schoolTerms'),
  },
  {
    icon: Building2,
    title: 'Schools and organisations',
    body: 'The same process serves schools, colleges, offices and events. Bulk quantities are quoted individually either way.',
  },
];

export default function AboutPage() {
  const categories = ['id-cards', 'lanyards', 'holders', 'pouches', 'gifts']
    .map((slug) => getCategory(slug))
    .filter((category): category is NonNullable<typeof category> => Boolean(category));

  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <section className="border-b border-gray-100 bg-gradient-to-br from-primary-50 via-white to-primary-50 px-4 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-700">
              About us
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-brand-green sm:text-5xl">
              ID cards are a small product with a long list of things that can go wrong.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              Wrong lanyard width, a name spelled differently on the card than in the
              register, a pouch that cracks by October. Femorae exists to remove those
              problems: one supplier, one approval, one delivery.
            </p>
          </div>
        </section>

        <section className="px-4 py-14">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold tracking-tight text-brand-green">
                What we actually do
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed text-gray-600">
                <p>
                  We print ID cards to order for schools, colleges and organisations, and
                  supply the things that go with them: lanyards in three widths, metal and
                  silicon holders, PVC and milky pouches, and branded gifts for staff and
                  events.
                </p>
                <p>
                  Standard ID card orders are configured and priced live on this site, up
                  to 999 cards. Anything above that, and every other product, is quoted by
                  the team so quantity and material choices are priced properly rather
                  than guessed at.
                </p>
                <p>
                  Every order follows the same rule: a written quote, then production once
                  you approve the design. {claim('advanceTerms')}
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-primary-200 bg-primary-50 p-5 text-sm leading-relaxed text-brand-green">
                <p className="font-semibold">Placeholder copy</p>
                <p className="mt-1">
                  This page is placeholder content written to match the current product
                  range. Years in business, client names and production stats must be
                  supplied and approved by the owner before launch.
                </p>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <h2 className="text-sm font-semibold text-brand-green">What we supply</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  {categories.map((category) => (
                    <li key={category.slug} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-500" />
                      {category.name}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <h2 className="text-sm font-semibold text-brand-green">How pricing works</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Prices fall as quantity rises. Only ID cards show a price on this site;
                  everything else is quoted because material and print choices change the
                  cost.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="border-t border-gray-100 bg-white px-4 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold tracking-tight text-brand-green">
              How we work
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value.title} className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary-700 shadow-sm">
                    <value.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-brand-green">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{value.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-14">
          <div className="mx-auto max-w-6xl rounded-3xl bg-primary-600 px-6 py-10 sm:px-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Start with a quote</h2>
                <p className="mt-2 max-w-xl text-primary-50">
                  Tell us the product and quantity. {claim('replyWindow')} There is no
                  obligation and no payment taken.
                </p>
              </div>
              <Link
                href="/enquiry"
                className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-700 hover:bg-primary-50"
              >
                Request a quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
