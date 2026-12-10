import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Configure ID Cards — Femorae',
  description:
    'Configure ID card model, lanyard, notch and quantity with live pricing. Pay a 50% advance and manage the rest in the Femorae ID App.',
};

export default function IDCardsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
