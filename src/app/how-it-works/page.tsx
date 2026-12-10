import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CreditCard, FileCheck2, MessageSquare, Package, Palette, Truck } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { claim } from '@/config/copy';

export const metadata: Metadata = {
  title: 'How it works — Femorae',
  description:
    'From configuring ID cards to design approval and delivery: the four steps for standard orders, and how bulk and 1000+ orders are quoted.',
};

const idCardSteps = [
  {
    icon: CreditCard,
    title: 'Configure',
    body: 'Pick a model, lanyard and notch, then choose a quantity. The price per card updates as you go, and quantities of 1000 or more switch to an enquiry instead of checkout.',
  },
  {
    icon: FileCheck2,
    title: 'Confirm and advance',
    body: `Review the summary and pay the advance. ${claim('advanceTerms')}`,
  },
  {
    icon: Palette,
    title: 'Approve the design',
    body: `Send student or staff details and any artwork notes. ${claim('proofBeforePrint')}`,
  },
  {
    icon: Truck,
    title: 'Delivery',
    body: `Cards are printed, checked and packed. ${claim('deliveryCharge')}`,
  },
];

const bulkSteps = [
  {
    icon: MessageSquare,
    title: 'Send the enquiry',
    body: `Share the product, quantity, model preferences and any deadline. ${claim('enquiryFormTime')}`,
  },
  {
    icon: FileCheck2,
    title: 'Get a written quote',
    body: `${claim('replyWindow')} The reply is a written quote covering the product and delivery.`,
  },
  {
    icon: Package,
    title: 'Approve and schedule',
    body: 'Once you approve the quote, the order is created and production is scheduled.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <section className="border-b border-gray-100 bg-gradient-to-br from-primary-50 via-white to-primary-50 px-4 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-700">
              How it works
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-brand-green sm:text-5xl">
              Two paths: configured orders and quoted bulk orders.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              ID cards up to 999 are configured and priced live. Everything else, and
              every order of 1000 or more, goes to the team for a written quote. There is
              no cart and no payment taken from an enquiry.
            </p>
          </div>
        </section>

        <section className="px-4 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold tracking-tight text-brand-green">
              Configured ID card orders (1–999 cards)
            </h2>
            <p className="mt-2 max-w-2xl text-gray-600">
              Four steps from choosing options to receiving the cards.
            </p>

            <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {idCardSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-brand-green">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <Link
                href="/id-cards"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
              >
                Configure ID cards
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-gray-100 bg-white px-4 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold tracking-tight text-brand-green">
              Bulk, mixed and 1000+ orders
            </h2>
            <p className="mt-2 max-w-2xl text-gray-600">
              Lanyards, holders, pouches, gifts and any order of 1000 cards or more are
              quoted individually, because price depends on quantity and materials.
            </p>

            <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {bulkSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-gray-100 bg-gray-50 p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary-700 shadow-sm">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-brand-green">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
              >
                Request a quote
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700"
              >
                Browse the shop
              </Link>
            </div>
          </div>
        </section>

        <section className="px-4 py-14">
          <div className="mx-auto max-w-6xl rounded-3xl bg-brand-green px-6 py-10 sm:px-10">
            <h2 className="text-2xl font-bold text-white">Still deciding?</h2>
            <p className="mt-2 max-w-xl text-gray-300">
              Send the quantity and what you have in mind. The team will tell you which
              path fits, and what the product total would be before delivery charges.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-green hover:bg-primary-50"
            >
              Talk to the team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
