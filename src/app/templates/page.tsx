import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Info } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Templates gallery — Femorae',
  description:
    'Starting points for school and staff ID cards: vertical, horizontal, house-colour and visitor layouts. Every template is adapted to your colours and details.',
};

interface TemplatePreview {
  id: string;
  name: string;
  audience: string;
  orientation: 'vertical' | 'horizontal';
  accent: string;
  zones: string[];
}

const templates: TemplatePreview[] = [
  {
    id: 'student-vertical',
    name: 'Student · vertical',
    audience: 'Schools, classes 1–12',
    orientation: 'vertical',
    accent: 'from-primary-100 to-[#e7f0c8]',
    zones: ['Photo', 'Name', 'Class & roll no.', 'Blood group'],
  },
  {
    id: 'student-horizontal',
    name: 'Student · horizontal',
    audience: 'Schools with wider cards',
    orientation: 'horizontal',
    accent: 'from-sky-200 to-blue-100',
    zones: ['Photo', 'Name', 'Class', 'Bus route'],
  },
  {
    id: 'staff-vertical',
    name: 'Staff · vertical',
    audience: 'Teachers and office staff',
    orientation: 'vertical',
    accent: 'from-emerald-200 to-teal-100',
    zones: ['Photo', 'Name', 'Designation', 'Staff code'],
  },
  {
    id: 'house-colour',
    name: 'House colour',
    audience: 'Schools with house systems',
    orientation: 'vertical',
    accent: 'from-rose-200 to-pink-100',
    zones: ['Photo', 'Name', 'House', 'Class'],
  },
  {
    id: 'visitor-pass',
    name: 'Visitor pass',
    audience: 'Reception and events',
    orientation: 'horizontal',
    accent: 'from-violet-200 to-purple-100',
    zones: ['Photo (optional)', 'Name', 'Host', 'Valid until'],
  },
  {
    id: 'corporate',
    name: 'Corporate staff',
    audience: 'Offices and organisations',
    orientation: 'horizontal',
    accent: 'from-slate-300 to-gray-200',
    zones: ['Photo', 'Name', 'Role', 'Access level'],
  },
];

function TemplateCard({ template }: { template: TemplatePreview }) {
  const vertical = template.orientation === 'vertical';

  return (
    <article className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex h-64 items-center justify-center">
        <div
          className={`relative flex w-full overflow-hidden rounded-xl bg-gradient-to-br ${template.accent} ${
            vertical ? 'aspect-[2/3] max-w-[170px]' : 'aspect-[3/2] max-w-[260px]'
          }`}
          role="img"
          aria-label={`${template.name} placeholder layout`}
        >
          <div className="absolute inset-x-3 top-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wide text-gray-700/70">
            <span>Femorae</span>
            <span>Preview</span>
          </div>
          <div className="m-auto flex items-center gap-3 px-4">
            <div className="h-10 w-8 flex-shrink-0 rounded bg-white/70" aria-hidden="true" />
            <div className="w-full space-y-1.5">
              <div className="h-2 w-4/5 rounded bg-white/80" aria-hidden="true" />
              <div className="h-2 w-3/5 rounded bg-white/60" aria-hidden="true" />
              <div className="h-2 w-2/3 rounded bg-white/50" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <h2 className="mt-4 text-lg font-semibold text-brand-green">{template.name}</h2>
      <p className="mt-1 text-sm text-gray-500">{template.audience}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {template.zones.map((zone) => (
          <li
            key={zone}
            className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-600"
          >
            {zone}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center gap-4 pt-4">
        <Link href="/studio" className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800">
          Customize in Studio <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href={`/enquiry?product=custom-id-card&model=${encodeURIComponent('Resin ID Card')}`} className="text-sm font-medium text-gray-500 hover:text-gray-700">
          Quote
        </Link>
      </div>
    </article>
  );
}

export default function TemplatesPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <section className="border-b border-gray-100 bg-gradient-to-br from-primary-50 via-white to-primary-50 px-4 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-700">
              Templates
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-brand-green sm:text-5xl">
              Start from a layout, then make it yours.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              These are starting points, not fixed products. Colours, logos, fields and
              photo rules are adapted per school or organisation during the proof stage.
            </p>

            <p className="mt-6 flex max-w-2xl items-start gap-2 rounded-2xl border border-primary-200 bg-primary-50 px-4 py-3 text-sm text-brand-green">
              <Info className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
              Placeholder layouts: real template artwork and approved sample cards must be
              supplied by the owner before launch.
            </p>
          </div>
        </section>

        <section className="px-4 py-14">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {templates.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 text-sm leading-relaxed text-gray-600">
              <h2 className="text-lg font-semibold text-brand-green">What changes per client</h2>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <li>Background colour or house palette</li>
                <li>Logo placement and size</li>
                <li>Which fields appear, and their order</li>
                <li>Photo crop rules and background</li>
                <li>Vertical or horizontal orientation</li>
                <li>Notch and lanyard width pairing</li>
              </ul>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
              >
                Request a quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/id-cards"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700"
              >
                Configure a card
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
