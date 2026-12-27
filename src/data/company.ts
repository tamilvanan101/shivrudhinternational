/**
 * Company contact details, used by the footer and Contact page.
 *
 * TEMPORARY: the phone, address and identifiers below are placeholders.
 * Replace them with real values, then set CONTACT_IS_PLACEHOLDER to false.
 * Do not publish to production while it is true.
 */
export const CONTACT_IS_PLACEHOLDER = true;

/**
 * YouTube video ID for the About page (the 11 characters after `v=` in the
 * link). Leave empty to hide the video section.
 */
export const ABOUT_VIDEO_ID = '';

// Fill these in with real values, then set CONTACT_IS_PLACEHOLDER to false.
const DETAILS = {
  phone: '+91 00000 00000',
  address: 'Street address, City - 000000, Tamil Nadu, India',
  identifiers: [
    { label: 'IEC', value: 'XXXXXXXXXX' },
    { label: 'GSTIN', value: 'XXXXXXXXXXXXXXX' },
  ],
};

/**
 * What the site actually shows. While the details above are placeholders, the
 * phone, full address and identifiers are hidden so nothing fake is published.
 */
export const COMPANY = {
  name: 'Shivrudh International',
  email: 'info@shivrudhinternational.com',
  phone: CONTACT_IS_PLACEHOLDER ? null : DETAILS.phone,
  address: CONTACT_IS_PLACEHOLDER ? 'Tamil Nadu, India' : DETAILS.address,
  identifiers: CONTACT_IS_PLACEHOLDER ? [] : DETAILS.identifiers,
};

if (CONTACT_IS_PLACEHOLDER) {
  console.warn(
    '[shivrudh] Contact details are placeholders. Phone, address and identifiers are hidden until real values are set in src/data/company.ts.',
  );
}
