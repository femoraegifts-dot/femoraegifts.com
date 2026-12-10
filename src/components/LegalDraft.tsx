import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { getSiteConfig } from '@/config/site';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

/**
 * Shared shell for policy pages.
 *
 * The copy is intentionally a scaffold, not legal advice: every page renders a
 * visible DRAFT notice so nothing here can be mistaken for approved terms.
 */
export function LegalDraft({
  title,
  summary,
  sections,
  updated = 'November 2026',
}: {
  title: string;
  summary: string;
  sections: LegalSection[];
  updated?: string;
}) {
  const { contact, usesPlaceholderValues } = getSiteConfig();

  return (
    <>
      <SiteHeader />

      <main className="px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-700">
            Draft policy
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-green">{title}</h1>

          <div
            role="note"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-primary-300 bg-primary-50 p-4 text-sm text-brand-green"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">DRAFT, needs owner or legal review.</p>
              <p className="mt-1">
                This page is a placeholder scaffold. It is not legal advice and must be
                reviewed and approved by the business owner and a qualified adviser
                before launch.
              </p>
            </div>
          </div>

          <p className="mt-6 text-lg leading-relaxed text-gray-600">{summary}</p>

          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold text-brand-green">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 leading-relaxed text-gray-600">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <section className="mt-10 rounded-2xl border border-gray-100 bg-white p-6">
            <h2 className="text-lg font-semibold text-brand-green">Questions</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Write to {contact.email} or call {contact.phone} during {contact.hours}.
              {usesPlaceholderValues
                ? ' These details are placeholders until the owner confirms them.'
                : ''}
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
            >
              Contact the team
            </Link>
          </section>

          <p className="mt-8 text-xs text-gray-400">Last updated: {updated}</p>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
