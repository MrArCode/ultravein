import { COMPANY } from './company';
import { StructuredData } from './page-meta-service';
import { fileUrl, siteOrigin } from './site-origin';

/** Tells search engines the name, logo and profiles of the company; for the home page only. */
export const COMPANY_STRUCTURED_DATA: StructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      '@id': `${siteOrigin}/#firma`,
      name: 'UltraVein',
      url: `${siteOrigin}/`,
      legalName: COMPANY.name,
      logo: fileUrl('apple-touch-icon.png'),
      email: COMPANY.email,
      telephone: COMPANY.phoneHref.replace('tel:', ''),
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.street,
        postalCode: COMPANY.city.slice(0, 6),
        addressLocality: COMPANY.city.slice(7),
        addressCountry: 'PL',
      },
      sameAs: [COMPANY.facebookUrl, COMPANY.instagramUrl],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteOrigin}/#strona`,
      name: 'UltraVein',
      url: `${siteOrigin}/`,
      inLanguage: 'pl',
      publisher: { '@id': `${siteOrigin}/#firma` },
    },
  ],
};
