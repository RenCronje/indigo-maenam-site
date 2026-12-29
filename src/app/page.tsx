import CinematicSite from '@/components/cinematic/CinematicSite'
import { getMediaOverrides, getTextOverrides } from '@/lib/content'

// The cinematic template CSS is scoped to THIS route only. It contains a
// universal `* { margin: 0; padding: 0 }` reset and `html, body { overflow:
// hidden }` rules that would otherwise override every Tailwind utility and
// freeze scrolling on the blog/admin/agent pages.
import './indigo.css'
import './indigo-fixes.css'

export const dynamic = 'force-static'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['RealEstateListing', 'SingleFamilyResidence'],
      '@id': 'https://www.indigomaenam.com/#residence',
      name: 'Indigo Maenam — Luxury 3-Bedroom Private Pool Villas',
      description:
        'Exclusive boutique collection of eight 3-bedroom private pool villas in the peaceful hills of Maenam Soi 7, Koh Samui, Thailand. Minimalist tropical architecture with 26 sqm saltwater swimming pool, 36 sqm shaded terrace, high vaulted ceilings, and covered double carport.',
      url: 'https://www.indigomaenam.com/',
      image: [
        'https://www.indigomaenam.com/wp-content/uploads/2026/09/Indigo-4-8.jpg',
        'https://www.indigomaenam.com/wp-content/uploads/2026/10/Photographer-Nikonorov-1.jpg',
        'https://www.indigomaenam.com/wp-content/uploads/2026/10/Photographer-Nikonorov-52.jpg',
      ],
      numberOfRooms: 6,
      numberOfBedrooms: 3,
      numberOfBathroomsTotal: 4,
      floorSize: { '@type': 'QuantitativeValue', value: 260, minValue: 240, maxValue: 260, unitCode: 'MTK', unitText: 'sqm' },
      lotSize: { '@type': 'QuantitativeValue', value: 560, minValue: 456, maxValue: 678, unitCode: 'MTK', unitText: 'sqm' },
      occupancy: { '@type': 'QuantitativeValue', minValue: 6, maxValue: 8 },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Private Saltwater Swimming Pool (26 sqm)', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Shaded Entertaining Terrace (36 sqm)', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Covered Double Carport & Stone Driveway', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Master Suite with Walk-in Dressing & Ensuite (26 sqm)', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Energy-Efficient Inverter Split Air Conditioning', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Retractable Floor-to-Ceiling Aluminum Glass Doors', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Landscaped Tropical Rock Gardens with Mature Trees', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'High Vaulted Ceilings for Natural Cross-Ventilation', value: true },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Maenam Soi 7',
        addressLocality: 'Maenam, Koh Samui',
        addressRegion: 'Surat Thani',
        postalCode: '84330',
        addressCountry: 'TH',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 9.5694, longitude: 99.9962 },
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'THB',
        lowPrice: '15990000',
        highPrice: '18500000',
        offerCount: '8',
        availability: 'https://schema.org/InStock',
        priceValidUntil: '2027-12-31',
        description:
          'Starting from THB 15.99M. Suitable for own stay, holiday home, retirement, or rental income investment.',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.indigomaenam.com/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the price range of villas at Indigo Maenam?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Villas at Indigo Maenam start from THB 15.99M. Pricing depends on land plot size (114 to 169.5 sq.wah / 456 to 678 sqm).',
          },
        },
        {
          '@type': 'Question',
          name: 'How many villas and bedrooms are in the Indigo Maenam development?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Indigo Maenam is an exclusive, low-density boutique project of only eight private pool villas. Each villa features three spacious ensuite bedrooms, an additional guest powder room, an open-plan vaulted living and dining pavilion, a 26 sqm private saltwater swimming pool, a 36 sqm shaded terrace, and a covered double carport.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can foreign buyers purchase a villa at Indigo Maenam?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, foreign and international buyers can purchase villas at Indigo Maenam via Freehold ownership through a registered Thai company structure, or via registered 30-year renewable Leasehold agreements. Both legal pathways are fully compliant with Thai property legislation.',
          },
        },
      ],
    },
  ],
}

export default async function Home() {
  const [mediaOverrides, textOverrides] = await Promise.all([
    getMediaOverrides(),
    getTextOverrides(),
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <CinematicSite
        initialMediaOverrides={mediaOverrides}
        initialTextOverrides={textOverrides}
      />
    </>
  )
}
