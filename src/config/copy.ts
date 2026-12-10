/**
 * Business claims and approved wording — SINGLE SOURCE OF TRUTH.
 *
 * The owner has confirmed almost none of the promises the marketing pages make.
 * Every such sentence lives here with an explicit status:
 *
 *   - 'CONFIRMED'          owner-approved wording; safe to publish.
 *   - 'UNCONFIRMED_CLAIM'  drafted wording, NOT approved by the owner.
 *
 * `website/next.config.js` refuses a production build while any
 * 'UNCONFIRMED_CLAIM' remains in this file, exactly like the placeholder
 * contact guard. Nothing else in the app may hardcode these sentences.
 */

export type ClaimStatus = 'CONFIRMED' | 'UNCONFIRMED_CLAIM';

export interface BusinessClaim {
  id: string;
  text: string;
  status: ClaimStatus;
  /** Why it is unconfirmed and who must approve it. */
  note?: string;
}

/** Owner-approved delivery wording. Use this exact sentence everywhere. */
export const DELIVERY_CHARGE_NOTICE =
  'Delivery charge will be separate, as per the location and final packing weight.';

export const businessClaims = {
  deliveryCharge: {
    id: 'delivery-charge',
    text: DELIVERY_CHARGE_NOTICE,
    status: 'CONFIRMED',
  },
  replyWindow: {
    id: 'reply-window',
    text: 'We reply within 24 hours on working days.',
    status: 'UNCONFIRMED_CLAIM',
    note: 'Owner must confirm the reply SLA and whether working days exclude holidays.',
  },
  proofBeforePrint: {
    id: 'proof-before-print',
    text: 'Nothing is printed until you approve the design.',
    status: 'UNCONFIRMED_CLAIM',
    note: 'The agreed flow has parents approving in the app and the owner has not confirmed the word "proof".',
  },
  advanceTerms: {
    id: 'advance-terms',
    text: '50% advance, balance after design approval.',
    status: 'UNCONFIRMED_CLAIM',
    note: 'Claude Code must confirm the advance percentage and the balance trigger.',
  },
  turnaround: {
    id: 'turnaround',
    text: 'Production and delivery windows depend on quantity and season.',
    status: 'UNCONFIRMED_CLAIM',
    note: 'No delivery window has been approved; do not publish dates until the owner sets them.',
  },
  enquiryFormTime: {
    id: 'enquiry-form-time',
    text: 'The enquiry form takes about two minutes and needs no account.',
    status: 'UNCONFIRMED_CLAIM',
    note: 'Time estimate is invented; drop the number if the owner disagrees.',
  },
  schoolTerms: {
    id: 'school-terms',
    text: 'Orders are scheduled around admission season and term starts, with replacement cards available for mid-year joiners.',
    status: 'UNCONFIRMED_CLAIM',
    note: 'Scheduling and replacement-card promises are not confirmed operations.',
  },
  advanceShort: {
    id: 'advance-short',
    text: '50% advance only',
    status: 'UNCONFIRMED_CLAIM',
    note: 'Short badge form of the advance claim.',
  },
  proofShort: {
    id: 'proof-short',
    text: 'Proof before print',
    status: 'UNCONFIRMED_CLAIM',
    note: 'Short badge form of the proof claim; the owner has not confirmed the word "proof".',
  },
  businessHours: {
    id: 'business-hours',
    text: 'Mon–Sat, 10:00–18:00 IST',
    status: 'UNCONFIRMED_CLAIM',
    note: 'Invented. The real hours live in config/site.ts and are already blocked by the placeholder guard.',
  },
} satisfies Record<string, BusinessClaim>;

export type ClaimKey = keyof typeof businessClaims;

export const unconfirmedClaims = Object.values(businessClaims).filter(
  (claim) => claim.status === 'UNCONFIRMED_CLAIM'
);

/** Reads confirmed or unconfirmed wording, so pages never hardcode a claim. */
export function claim(key: ClaimKey): string {
  return businessClaims[key].text;
}
