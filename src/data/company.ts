/**
 * Company contact details, used by the footer and Contact page.
 *
 * TEMPORARY: the phone, address and identifiers below are placeholders.
 * Replace them with real values, then set CONTACT_IS_PLACEHOLDER to false.
 * Do not publish to production while it is true.
 */
export const CONTACT_IS_PLACEHOLDER = true;

export const COMPANY = {
  name: 'Shivrudh International',
  email: 'info@shivrudhinternational.com',
  phone: '+91 00000 00000',
  address: 'Street address, City - 000000, Tamil Nadu, India',
  identifiers: [
    { label: 'IEC', value: 'XXXXXXXXXX' },
    { label: 'GSTIN', value: 'XXXXXXXXXXXXXXX' },
  ],
};

if (CONTACT_IS_PLACEHOLDER) {
  console.warn(
    '[shivrudh] src/data/company.ts still has placeholder contact details. Replace them before going live.',
  );
}
