import { SITE, SERVICES } from './site.js'

// Datos estructurados (schema.org) para que Google entienda que es un estudio de abogados en Lima.
// Deben coincidir EXACTAMENTE con la ficha de Google Business Profile (nombre, dirección, teléfono).
export function localBusinessSchema(baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${baseUrl}/#estudio`,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    image: `${baseUrl}/og-image.jpg`,
    telephone: `+${SITE.phoneRaw}`,
    email: SITE.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Carlos Izaguirre 154, 3er piso, Of. 301',
      addressLocality: 'Independencia',
      addressRegion: 'Lima',
      addressCountry: 'PE',
    },
    areaServed: [{ '@type': 'City', name: 'Lima' }, { '@type': 'City', name: 'Callao' }],
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30', closes: '19:00',
    }],
    knowsAbout: SERVICES.map(s => s.title),
    // Cuando existan, agregar aquí las URLs de Facebook, Instagram, TikTok y la ficha de Google Maps:
    sameAs: [],
  }
}

export const breadcrumbSchema = (baseUrl, items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${baseUrl}${path}` })),
})

export const faqSchema = faqs => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})
