import type { Metadata } from 'next';
import { LegalDraft } from '@/components/LegalDraft';

export const metadata: Metadata = {
  title: 'Privacy policy (draft) — Femorae',
  description: 'Draft privacy policy for Femorae. Pending owner and legal review.',
};

export default function PrivacyPage() {
  return (
    <LegalDraft
      title="Privacy policy"
      summary="This draft explains what data the site and the ordering process are expected to collect, why, and how it should be handled. It is a scaffold, not an approved policy."
      sections={[
        {
          heading: '1. What we collect',
          paragraphs: [
            'Enquiry forms collect a contact name, email address, phone number and optionally an organisation, city, pincode and artwork notes. ID card orders also require student or staff details and photographs supplied by the customer.',
            'Payment details are handled by the payment provider. This site should never store card numbers.',
          ],
        },
        {
          heading: '2. Why we collect it',
          paragraphs: [
            'Contact details are used to reply to the enquiry, issue the quote and manage the order. Student and staff data is used only to produce the cards and is not used for marketing.',
          ],
        },
        {
          heading: '3. Who we share it with',
          paragraphs: [
            'Data is shared only with service providers needed to run the order, such as the payment provider and the delivery partner. The specific processors, their locations and any cross-border transfer details must be listed by the owner before launch.',
          ],
        },
        {
          heading: '4. Retention and deletion',
          paragraphs: [
            'Retention periods, deletion requests and the process for removing student photographs after production must be defined. This section is intentionally incomplete.',
          ],
        },
        {
          heading: '5. Cookies and analytics',
          paragraphs: [
            'If analytics, advertising or session cookies are added, this policy must list them and provide the consent mechanism required by applicable law.',
          ],
        },
      ]}
    />
  );
}
