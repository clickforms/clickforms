// Business details used by the Privacy Policy and Terms of Use (/privacy, /terms).
//
// BEFORE GOING LIVE: replace every value marked [placeholder] below with the real details, then
// set LEGAL_DETAILS_COMPLETE to true. While it is false, both pages show a visible "draft"
// notice and highlight the missing values so they can't be missed. Have the final wording
// reviewed by a lawyer.

export const LEGAL_DETAILS_COMPLETE = false;

export const LEGAL = {
  /** Registered business or company name, e.g. "Clickforms Pty Ltd". */
  entityName: '[Legal entity name]',
  /** Australian Business Number. */
  abn: '[ABN]',
  /** Inbox that handles privacy requests and complaints. */
  privacyEmail: '[privacy@your-domain]',
  /** Postal address for formal notices. */
  postalAddress: '[Postal address]',
  /** State or territory whose courts and law govern the Terms. */
  governingState: '[State or territory]',
} as const;

/** Shown as "Last updated" on both documents. Change it whenever the wording changes. */
export const PRIVACY_POLICY_UPDATED = '30 November 2026';
export const TERMS_UPDATED = '30 November 2026';

/** True for a value that still needs filling in. */
export function isPlaceholder(value: string): boolean {
  return value.startsWith('[') && value.endsWith(']');
}
