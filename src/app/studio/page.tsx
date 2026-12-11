import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { IdCardStudio } from '@/components/studio/IdCardStudio';

export const metadata: Metadata = {
  title: 'ID Card Studio — Femorae',
  description: 'Customize a school ID card template, upload student data, assign photos, and generate print-ready PDFs.',
};

export default function StudioPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="min-h-screen bg-[#F6F7F2]">
        <IdCardStudio />
      </main>
      <SiteFooter />
    </>
  );
}
