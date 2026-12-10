/**
 * Public site configuration — PLACEHOLDER VALUES.
 *
 * The backend has no public settings endpoint yet, so the owner's real contact
 * details cannot be loaded at runtime. Every value below is a placeholder and
 * `PLACEHOLDER_CONTACTS_UNSET` stays `true` until the owner supplies real ones.
 * While it is true, `website/next.config.js` refuses to run a production build.
 *
 * Swap point: `getSiteConfig()` is the only function the UI calls. When the
 * backend adds a public settings endpoint, fetch it there (or hydrate this
 * module server-side) and set `usesPlaceholderValues` from the response.
 * Nothing else in the app needs to change. Logged in FOLLOWUPS.md as
 * "public settings endpoint needed".
 */

import { businessClaims } from './copy';

export interface SiteContact {
  email: string;
  phone: string;
  /** Digits only, for wa.me links. */
  whatsapp: string;
  hours: string;
}

export interface SiteConfig {
  contact: SiteContact;
  /** True while any owner-supplied value is still a placeholder. */
  usesPlaceholderValues: boolean;
}

/**
 * Sentinel read by the production-build guard in next.config.js.
 * Flip to `false` only when every value below is real and owner-approved.
 */
export const PLACEHOLDER_CONTACTS_UNSET = true;

const config: SiteConfig = {
  contact: {
    email: 'support@example.com',
    phone: '+91-XXXXXXXXXX',
    whatsapp: '919999999999',
    hours: businessClaims.businessHours.text,
  },
  usesPlaceholderValues: PLACEHOLDER_CONTACTS_UNSET,
};

/** Single read point for site-wide contact details. */
export function getSiteConfig(): SiteConfig {
  return config;
}

/** Builds a `wa.me` link with a prefilled message. */
export function getWhatsAppHref(message: string): string {
  return `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
