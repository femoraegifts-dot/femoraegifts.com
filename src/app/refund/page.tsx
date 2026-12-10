import type { Metadata } from 'next';
import { LegalDraft } from '@/components/LegalDraft';

export const metadata: Metadata = {
  title: 'Refund policy (draft) — Femorae',
  description: 'Draft refund and reprint policy for Femorae. Pending owner and legal review.',
};

export default function RefundPage() {
  return (
    <LegalDraft
      title="Refund policy"
      summary="This draft sets out how advances, reprints and cancellations are expected to be handled. Every rule below needs the owner's sign-off because it commits real money."
      sections={[
        {
          heading: '1. Before production',
          paragraphs: [
            'Orders cancelled before printing begins should be refunded in full, less any payment-gateway charges actually incurred. The exact treatment must be confirmed by the owner.',
          ],
        },
        {
          heading: '2. After production starts',
          paragraphs: [
            'Because ID cards are personalised, orders cancelled after printing begins are normally non-refundable. Any partial refund is at the owner\'s discretion and must be stated on the quote.',
          ],
        },
        {
          heading: '3. Defects and reprints',
          paragraphs: [
            'Where cards arrive damaged, misprinted or materially different from the approved design, the remedy is a reprint of the affected quantity. The reporting window, evidence required and whether returns are needed must be defined here.',
          ],
        },
        {
          heading: '4. Customer-supplied errors',
          paragraphs: [
            'Errors present in an approved design, such as a misspelled name supplied by the customer, are not treated as defects. Reprints in that case are chargeable at the quoted rate.',
          ],
        },
        {
          heading: '5. Timing',
          paragraphs: [
            'Refund processing times depend on the payment provider. The expected window must be confirmed and written here before launch.',
          ],
        },
      ]}
    />
  );
}
