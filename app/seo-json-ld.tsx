import { email, socialLinks, studios, tattooPriceRange } from './studio';
import { absoluteUrl, siteName } from './seo';

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': absoluteUrl('/#organization'),
      name: siteName,
      url: absoluteUrl('/'),
      logo: absoluteUrl('/logo.webp'),
      email,
      sameAs: socialLinks.map((item) => item.href),
      description:
        'A tattoo and piercing studio established in 2010, with locations in Hikkaduwa and Kadawatha, Sri Lanka.',
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      url: absoluteUrl('/'),
      name: siteName,
      publisher: { '@id': absoluteUrl('/#organization') },
      inLanguage: 'en',
    },
    ...studios.map((studio) => ({
      '@type': 'TattooParlor',
      '@id': absoluteUrl('/#studio-' + studio.name.toLowerCase()),
      name: siteName + ' - ' + studio.name,
      url: absoluteUrl('/studio#' + studio.name.toLowerCase()),
      image: absoluteUrl(studio.name==='Hikkaduwa'?'/studio/hikkaduwa-entrance.webp':'/studio/kadawatha-building-hd.webp'),
      telephone: '+' + studio.number,
      email,
      hasMap: studio.map,
      priceRange: tattooPriceRange,
      address: {
        '@type': 'PostalAddress',
        streetAddress: studio.address[0]+(studio.name==='Hikkaduwa'?', Pannamgoda':''),
        addressLocality: studio.name === 'Hikkaduwa' ? 'Hikkaduwa' : 'Kadawatha',
        addressRegion: studio.name === 'Hikkaduwa' ? 'Southern Province' : 'Western Province',
        postalCode: studio.postalCode,
        addressCountry: 'LK',
      },
      parentOrganization: { '@id': absoluteUrl('/#organization') },
      areaServed: { '@type': 'City', name: studio.name },
      description: 'Custom tattoos and body piercing in '+studio.name+', Sri Lanka.',
    })),
  ],
};

export function SeoJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}
