import { site } from './site';

/* Title, description, canonical address and sharing preview for one page */
export function pageMeta({ path, title, description }) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website', locale: 'en_IN', siteName: site.name, url: path, title, description,
      images: [{ url: '/share.jpg', width: 1200, height: 630, alt: 'Hair4you Clinic: a doctor marking a patient’s new hairline' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/share.jpg'] },
  };
}

/* "Home > Results" for Google */
export const crumbs = (name, path) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name, item: site.url + path },
  ],
});

/* Who the business is, on every page. No star rating here: Google allows only ratings that can be proven. */
export const business = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.png`,
      image: `${site.url}/share.jpg`,
      description: 'Books free hair consultations with partner hair doctors and clinics in major cities across India.',
      telephone: site.phone,
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hazipur, Sector 104',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201304',
        addressCountry: 'IN',
      },
      areaServed: { '@type': 'Country', name: 'India' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: site.phone, areaServed: 'IN' },
      sameAs: [site.instagram, site.facebook, site.youtube].filter(Boolean),
    },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, inLanguage: 'en-IN', publisher: { '@id': `${site.url}/#organization` } },
  ],
};
