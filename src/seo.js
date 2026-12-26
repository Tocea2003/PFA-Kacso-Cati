// Partea din <head> care depinde de limba: titlu, descriere, canonical,
// hreflang, Open Graph si datele structurate. Se genereaza la build pentru
// fiecare limba si inlocuieste marcajul <!--seo--> din index.html.
import { texte, limbi, caleLimba, contact, LIMBA_IMPLICITA } from './data/content.js'

const DOMENIU = 'https://controlcalitatesibiu.ro/'
const adresa = (cod) => `${DOMENIU}${caleLimba(cod)}`

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Datele structurate: ii spun lui Google ca este o afacere locala din Cisnadie.
// `@id` e acelasi in toate limbile, pentru ca e vorba de aceeasi afacere.
function afacere(limba) {
  const t = texte[limba]
  const oras = (name) => ({ '@type': 'City', name })
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${DOMENIU}#afacere`,
    name: 'Kacso Cati PFA',
    alternateName: t.seo.titluSocial,
    description: t.seo.descriereAfacere,
    url: DOMENIU,
    mainEntityOfPage: adresa(limba),
    image: `${DOMENIU}images/og-${limba}.jpg`,
    hasMap:
      'https://www.google.com/maps/search/?api=1&query=Str.+Stejarului+nr.+16,+Cisn%C4%83die,+jud.+Sibiu',
    vatID: contact.cui,
    naics: '8299',
    currenciesAccepted: 'RON',
    telephone: `+${contact.telefonWhatsApp}`,
    email: contact.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Str. Stejarului nr. 16',
      addressLocality: 'Cisnădie',
      addressRegion: 'Sibiu',
      postalCode: '555300',
      addressCountry: 'RO',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 45.7146, longitude: 24.15 },
    areaServed: [
      ...['Sibiu', 'Cisnădie', 'Șelimbăr', 'Cristian', 'Ocna Sibiului', 'Avrig', 'Mediaș'].map(oras),
      { '@type': 'AdministrativeArea', name: t.seo.judet },
    ],
    serviceArea: {
      '@type': 'GeoCircle',
      geoMidpoint: { '@type': 'GeoCoordinates', latitude: 45.7146, longitude: 24.15 },
      geoRadius: 60000,
    },
    founder: { '@type': 'Person', name: contact.nume },
    knowsLanguage: ['ro', 'de'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.seo.catalog,
      itemListElement: t.servicii.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.titlu },
      })),
    },
  }
}

// FAQPage, construit din acelasi `intrebari` care randeaza sectiunea. Google
// cere ca raspunsul din JSON sa existe identic in pagina; generandu-le din
// aceeasi sursa, nu au cum sa se desincronizeze.
function intrebariStructurate(limba) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${adresa(limba)}#intrebari`,
    inLanguage: limba,
    mainEntity: texte[limba].intrebari.map((item) => ({
      '@type': 'Question',
      name: item.intrebare,
      acceptedAnswer: { '@type': 'Answer', text: item.raspuns },
    })),
  }
}

export function genereazaHead(limba) {
  const { seo } = texte[limba]
  const poza = `${DOMENIU}images/og-${limba}.jpg`
  const meta = (atribut, nume, continut) =>
    `<meta ${atribut}="${nume}" content="${escapeHtml(continut)}" />`
  const jsonLd = (date) => `<script type="application/ld+json">${JSON.stringify(date)}</script>`

  return [
    `<title>${escapeHtml(seo.titlu)}</title>`,
    meta('name', 'description', seo.descriere),
    `<link rel="canonical" href="${adresa(limba)}" />`,
    ...limbi.map(
      (l) => `<link rel="alternate" hreflang="${l.cod}" href="${adresa(l.cod)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${adresa(LIMBA_IMPLICITA)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', seo.locale),
    ...limbi
      .filter((l) => l.cod !== limba)
      .map((l) => meta('property', 'og:locale:alternate', texte[l.cod].seo.locale)),
    meta('property', 'og:site_name', 'Kacso Cati PFA'),
    meta('property', 'og:url', adresa(limba)),
    meta('property', 'og:title', seo.titluSocial),
    meta('property', 'og:description', seo.descriereSocial),
    meta('property', 'og:image', poza),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.titluSocial),
    meta('name', 'twitter:description', seo.descriereSocial),
    meta('name', 'twitter:image', poza),
    jsonLd(afacere(limba)),
    jsonLd(intrebariStructurate(limba)),
  ].join('\n    ')
}
