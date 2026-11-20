import { SITE } from '@/lib/site';

/** Structured data so search engines understand who the company is and where it operates. */
export default function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/images/logo.png`,
        email: SITE.email,
        foundingDate: SITE.founded,
        founder: { '@type': 'Person', name: 'Sandeep Kumar' },
        slogan: SITE.tagline,
        contactPoint: SITE.phones.map((p) => ({
          '@type': 'ContactPoint',
          contactType: 'sales',
          name: p.label,
          telephone: p.tel,
          email: SITE.email,
          areaServed: ['IN', 'TH'],
          availableLanguage: ['English', 'Hindi'],
        })),
      },
      {
        '@type': 'GeneralContractor',
        '@id': `${SITE.url}/#business`,
        name: SITE.name,
        url: SITE.url,
        image: `${SITE.url}/opengraph-image.jpg`,
        email: SITE.email,
        telephone: SITE.phones[0].tel,
        parentOrganization: { '@id': `${SITE.url}/#organization` },
        description:
          'Engineering, infrastructure and EPC contractor: power substations, electrical installations, telecom and fibre networks, mechanical works, and civil and geotechnical engineering.',
        areaServed: [{ '@type': 'Country', name: 'India' }, { '@type': 'Country', name: 'Thailand' }],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '973/25, Chinyot Colony',
          addressLocality: 'Rohtak',
          addressRegion: 'Haryana',
          postalCode: '124001',
          addressCountry: 'IN',
        },
        location: [
          {
            '@type': 'Place',
            name: 'Branch office, Lucknow',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '603, 6th Floor, Summit Building, Vibhuti Khand, Gomti Nagar',
              addressLocality: 'Lucknow',
              addressRegion: 'Uttar Pradesh',
              postalCode: '226010',
              addressCountry: 'IN',
            },
          },
          {
            '@type': 'Place',
            name: 'Aadi Shakti Global Co. Ltd, Thailand',
            address: { '@type': 'PostalAddress', addressRegion: 'Pathum Thani', addressCountry: 'TH' },
          },
        ],
      },
      { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { '@id': `${SITE.url}/#organization` } },
    ],
  };
  // "<" is escaped so the JSON can never close the script tag
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
