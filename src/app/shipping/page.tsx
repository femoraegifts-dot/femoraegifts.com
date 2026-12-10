import type { Metadata } from 'next';
import { LegalDraft } from '@/components/LegalDraft';
import { claim } from '@/config/copy';

export const metadata: Metadata = {
  title: 'Shipping policy (draft) — Femorae',
  description: 'Draft shipping and delivery policy for Femorae. Pending owner and legal review.',
};

export default function ShippingPage() {
  return (
    <LegalDraft
      title="Shipping policy"
      summary="This draft describes how orders are packed, charged and delivered. Delivery rates and timelines are placeholders until the owner confirms them."
      sections={[
        {
          heading: '1. Delivery charges',
          paragraphs: [
            `${claim('deliveryCharge')} The charge is shown on the quote before the order is created.`,
          ],
        },
        {
          heading: '2. Timelines',
          paragraphs: [
            `Production begins after the design is approved. ${claim('turnaround')} No fixed promise should be published until the owner sets one.`,
          ],
        },
        {
          heading: '3. Packaging',
          paragraphs: [
            'Cards are packed in bundles by class or department where requested, with lanyards and holders packed separately to avoid scratching.',
          ],
        },
        {
          heading: '4. Delivery issues',
          paragraphs: [
            'Shortages, transit damage and lost parcels must be reported with photographs. The process for claiming against the courier, and who bears the cost, must be defined by the owner.',
          ],
        },
        {
          heading: '5. Serviceable areas',
          paragraphs: [
            'The list of serviceable pincodes or regions, and any remote-area surcharges, must be supplied before launch.',
          ],
        },
      ]}
    />
  );
}
