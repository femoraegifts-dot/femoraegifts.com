import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { getSiteConfig, getWhatsAppHref } from '@/config/site';
import { claim } from '@/config/copy';

export const metadata: Metadata = {
  title: 'Contact — Femorae',
  description: `Contact Femorae about ID cards, lanyards, holders, pouches and gifts. ${claim('replyWindow')}`,
};

export default function ContactPage() {
  const { contact, usesPlaceholderValues } = getSiteConfig();
  const whatsappHref = getWhatsAppHref(
    'Hello Femorae, I would like to ask about an order.'
  );

  return (
    <>
      <SiteHeader />

      <main id="main-content" className="px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-700">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-brand-green sm:text-5xl">
            Talk to the team.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
            For a price, use the quote form — it captures the product, quantity and any
            artwork notes in one go. For anything else, call, message or email.
          </p>

          {usesPlaceholderValues && (
            <p
              role="note"
              className="mt-6 max-w-2xl rounded-2xl border border-primary-200 bg-primary-50 px-4 py-3 text-sm text-brand-green"
            >
              These contact details are placeholders. The owner must supply the real
              phone, email and WhatsApp number before launch.
            </p>
          )}

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
              <h2 className="text-lg font-semibold text-brand-green">Fastest route: the quote form</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                The form asks for the product, quantity, model and delivery city, then
                gives you an enquiry number. {claim('replyWindow')} No account, no cart,
                no payment.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
                >
                  Request a quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-brand-green">Direct contact</h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" aria-hidden="true" />
                  <div>
                    <dt className="text-gray-500">Phone</dt>
                    <dd className="font-medium text-brand-green">{contact.phone}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" aria-hidden="true" />
                  <div>
                    <dt className="text-gray-500">Email</dt>
                    <dd className="font-medium text-brand-green">{contact.email}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" aria-hidden="true" />
                  <div>
                    <dt className="text-gray-500">Hours</dt>
                    <dd className="font-medium text-brand-green">{contact.hours}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" aria-hidden="true" />
                  <div>
                    <dt className="text-gray-500">Workshop</dt>
                    <dd className="font-medium text-brand-green">Femorae, India</dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          <section className="mt-12 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-brand-green">Before you write</h2>
            <ul className="mt-3 grid grid-cols-1 gap-3 text-sm text-gray-600 sm:grid-cols-2">
              <li>Include the quantity — price depends on it more than anything else.</li>
              <li>Name the model or tier if you already have a preference.</li>
              <li>Mention the deadline, especially for admission season orders.</li>
              <li>Attach artwork references to the reply rather than the first message.</li>
            </ul>
            <p className="mt-4 text-sm text-gray-500">
              Order status lives in the app, not here. Use the enquiry number from your
              confirmation when you follow up.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
