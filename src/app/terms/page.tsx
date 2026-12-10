import type { Metadata } from 'next';
import { LegalDraft } from '@/components/LegalDraft';
import { claim } from '@/config/copy';

export const metadata: Metadata = {
  title: 'Terms of service (draft) — Femorae',
  description: 'Draft terms of service for Femorae orders. Pending owner and legal review.',
};

export default function TermsPage() {
  return (
    <LegalDraft
      title="Terms of service"
      summary="These draft terms describe how orders, quotes, payments and delivery are intended to work on this site. They are a scaffold for the owner and a legal adviser to review before launch."
      sections={[
        {
          heading: '1. Quotes and orders',
          paragraphs: [
            'A quote describes the product, quantity, price and any agreed delivery charge, and stays valid for the period stated on it. An order is created only after the quote is approved and the advance payment is received.',
            'Configured ID card orders between 1 and 999 cards are priced on the site. Orders of 1000 cards or more, and every non-ID-card product, are quoted by the team instead.',
          ],
        },
        {
          heading: '2. Payment',
          paragraphs: [
            `Standard orders follow the payment terms. ${claim('advanceTerms')} The balance is due before dispatch.`,
            'All prices are shown in Indian rupees. Taxes, if applicable, must be stated clearly on the quote.',
          ],
        },
        {
          heading: '3. Artwork and approvals',
          paragraphs: [
            `The customer supplies names, photos and artwork, and confirms they have permission to use them. ${claim('proofBeforePrint')}`,
            'Once the design is approved, changes to names, photos or layout may require a reprint and can be chargeable.',
          ],
        },
        {
          heading: '4. Delivery',
          paragraphs: [
            `${claim('deliveryCharge')} ${claim('turnaround')}`,
          ],
        },
        {
          heading: '5. Cancellations and issues',
          paragraphs: [
            'Cancellation terms, defect reporting windows and reprint conditions must be defined by the owner and cross-checked against the refund policy.',
            'This clause is intentionally incomplete. It must not be published as final terms.',
          ],
        },
      ]}
    />
  );
}
