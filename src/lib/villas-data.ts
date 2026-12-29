export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.indigomaenam.com'
).replace(/\/+$/, '')

export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '66822458798'
).replace(/\D/g, '')

export const WHATSAPP_DISPLAY = '+66 82 245 8798'
export const GOOGLE_ADS_ACCOUNT_ID = (
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ACCOUNT_ID || '853-649-8370'
).trim()

export const SECTION_SLUGS = [
  'interior',
  'showhouse',
  'exterior',
  'masterplan',
  'gallery',
  'specifications',
  'location',
  'ownership',
  'investment',
  'international-buyers',
  'enquire',
] as const

export function buildWhatsAppUrl(plotName?: string, purpose?: string): string {
  let msg = 'Sawasdee, I would like to enquire about Indigo Maenam Pool Villas in Koh Samui.'
  if (plotName && purpose) {
    msg = `Sawasdee, I would like to enquire about ${plotName} at Indigo Maenam Pool Villas in Koh Samui (${purpose}).`
  } else if (plotName) {
    msg = `Sawasdee, I would like to enquire about ${plotName} at Indigo Maenam Pool Villas in Koh Samui.`
  } else if (purpose) {
    msg = `Sawasdee, I would like to enquire about Indigo Maenam Pool Villas in Koh Samui (${purpose}).`
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}

export interface VillaPlot {
  slug: string
  num: number
  name: string
  title: string
  landSqm: number
  sqWah: string
  builtSqm: number
  outdoorSqm: string
  bedrooms: number
  bathrooms: string
  poolSqm: number
  terraceSqm: number
  kitchen: boolean
  isShowhouse: boolean
  status: string
  priceLabel: string
  tagline: string
  summary: string
  floorplanImage: string
  heroImage: string
  galleryImages: Array<{ src: string; alt: string }>
  roomSchedule: string[]
  highlights: string[]
  adjacentSlugs: string[]
}

const STANDARD_ROOMS = [
  'Entrance Foyer',
  'Open-Plan Living Area',
  'Dining & Pantry',
  'Master Bedroom (26 sqm)',
  'Guest Bedroom 2',
  'Guest Bedroom 3',
  'Master Ensuite Bathroom (Twin Vanity)',
  'Guest Ensuite Bathroom 2',
  'Guest Ensuite Bathroom 3',
  'Guest Powder Room',
  'Laundry & Storage',
  'Covered Double Carport',
  'Entrance Porch',
  'Shaded Pool Terrace (36 sqm)',
  'Private Saltwater Swimming Pool (26 sqm)',
  'Service & Pump Room',
]

export const VILLA_PLOTS: VillaPlot[] = [
  {
    slug: 'plot-1',
    num: 1,
    name: 'Plot 1',
    title: 'Plot 1 · 3-Bedroom Pool Villa (456 sqm Land · 235 sqm Built)',
    landSqm: 456,
    sqWah: '114',
    builtSqm: 235,
    outdoorSqm: '40–50',
    bedrooms: 3,
    bathrooms: '3 Ensuite + 1 Powder Room',
    poolSqm: 26,
    terraceSqm: 36,
    kitchen: false,
    isShowhouse: false,
    status: 'Available',
    priceLabel: 'Starting from THB 15.99M',
    tagline: 'The intimate anchor of the collection — full tropical immersion on 456 sqm.',
    summary:
      'Plot 1 occupies a serene corner plot of 456 sqm (114 sq.wah) with 235 sqm of refined single-level tropical living, three ensuite bedrooms, a 26 sqm saltwater swimming pool, a 36 sqm shaded terrace, and covered double parking.',
    floorplanImage: '/wp-content/uploads/2026/12/plans/plot-1-floorplan.png',
    heroImage: '/wp-content/uploads/2026/09/Indigo-4-8.jpg',
    galleryImages: [
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-1.jpg', alt: 'Plot 1 style vaulted living pavilion with clerestory windows' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-6.jpg', alt: 'Indoor-outdoor flow to 26 sqm saltwater swimming pool' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-8.jpg', alt: '26 sqm poolside master suite with retractable glazing' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-11.jpg', alt: 'Master ensuite double marble vanity and rain shower' },
    ],
    roomSchedule: STANDARD_ROOMS,
    highlights: [
      'Entry-level investment price point starting from THB 15.99M',
      'Corner orientation preserving mature tropical trees along the boundary',
      'Zero Common Area Maintenance (CAM) fees with private deep-well water',
      'Full Chanote land title — Freehold or 30-year renewable Leasehold available',
    ],
    adjacentSlugs: ['plot-2', 'plot-4', 'plot-7'],
  },
  {
    slug: 'plot-2',
    num: 2,
    name: 'Plot 2',
    title: 'Plot 2 · 3-Bedroom Pool Villa (514 sqm Land · 245 sqm Built)',
    landSqm: 514,
    sqWah: '128.5',
    builtSqm: 245,
    outdoorSqm: '40–50',
    bedrooms: 3,
    bathrooms: '3 Ensuite + 1 Powder Room',
    poolSqm: 26,
    terraceSqm: 36,
    kitchen: false,
    isShowhouse: false,
    status: 'Available',
    priceLabel: 'THB 15.99M – 18.5M',
    tagline: 'Harmonious 514 sqm proportions with seamless indoor–outdoor pool courtyard flow.',
    summary:
      'Set on 514 sqm (128.5 sq.wah) of Chanote-titled land with 245 sqm built area, Plot 2 balances generous garden breathing room around the 26 sqm saltwater pool with an elevated single-level floorplan.',
    floorplanImage: '/wp-content/uploads/2026/12/plans/plot-2-floorplan.png',
    heroImage: '/wp-content/uploads/2026/10/Photographer-Nikonorov-52.jpg',
    galleryImages: [
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-2.jpg', alt: 'Retractable glass doors opening directly to pool terrace' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-3.jpg', alt: 'Open-plan living and dining perspective' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-9.jpg', alt: 'Spacious master bedroom suite with garden light' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-7.jpg', alt: 'Wood-grain feature bathroom with floating marble vanity' },
    ],
    roomSchedule: STANDARD_ROOMS,
    highlights: [
      '245 sqm built area on a generous 514 sqm north-row Chanote plot',
      '36 sqm shaded poolside terrace ideal for year-round alfresco dining',
      'Red-brick masonry and double-layer roof insulation for passive cooling',
      'Ideal layout for both holiday rental yield and long-term residence',
    ],
    adjacentSlugs: ['plot-1', 'plot-3', 'plot-5'],
  },
  {
    slug: 'plot-3',
    num: 3,
    name: 'Plot 3',
    title: 'Plot 3 · 3-Bedroom Pool Villa (678 sqm Land · 235 sqm Built)',
    landSqm: 678,
    sqWah: '169.5',
    builtSqm: 235,
    outdoorSqm: '40–50',
    bedrooms: 3,
    bathrooms: '3 Ensuite + 1 Powder Room',
    poolSqm: 26,
    terraceSqm: 36,
    kitchen: true,
    isShowhouse: false,
    status: 'Available',
    priceLabel: 'THB 15.99M – 18.5M',
    tagline: 'The largest land estate in Indigo Maenam — 678 sqm framed by mature trees.',
    summary:
      'Spanning 678 sqm (169.5 sq.wah), Plot 3 is the most expansive land parcel in the eight-villa enclave, featuring a dedicated enclosed kitchen layout alongside 235 sqm of indoor living and expansive landscaped gardens.',
    floorplanImage: '/wp-content/uploads/2026/12/plans/plot-3-floorplan.png',
    heroImage: '/wp-content/uploads/2026/09/Indigo-1-10-scaled.jpeg',
    galleryImages: [
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-4.jpg', alt: 'Panoramic pool and lush Maenam garden framing' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-16.jpg', alt: 'Vaulted ceiling trusses and seamless outdoor horizon' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-14.jpg', alt: 'Private ensuite guest bedroom overlooking greenery' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-48.jpg', alt: 'Poolside threshold looking into the 26 sqm master suite' },
    ],
    roomSchedule: [
      ...STANDARD_ROOMS.slice(0, 11),
      'Dedicated Western Kitchen',
      ...STANDARD_ROOMS.slice(11),
    ],
    highlights: [
      'Largest estate plot in the project at 678 sqm (169.5 sq.wah)',
      'Dedicated enclosed kitchen configuration in addition to dining & pantry',
      'Expansive wraparound garden border overlooking mature coconut palms',
      'Strongest land-value scarcity for long-term capital appreciation',
    ],
    adjacentSlugs: ['plot-2', 'plot-5', 'plot-8'],
  },
  {
    slug: 'plot-4',
    num: 4,
    name: 'Plot 4 (Showhouse)',
    title: 'Plot 4 · Completed & Furnished Showhouse (574 sqm Land · 235 sqm Built)',
    landSqm: 574,
    sqWah: '143.5',
    builtSqm: 235,
    outdoorSqm: '40–50',
    bedrooms: 3,
    bathrooms: '3 Ensuite + 1 Powder Room',
    poolSqm: 26,
    terraceSqm: 36,
    kitchen: false,
    isShowhouse: true,
    status: 'Completed Showhouse',
    priceLabel: 'THB 15.99M – 18.5M',
    tagline: 'Our completed, furnished Showhouse in Maenam Soi 7 — inspect the exact finish quality today.',
    summary:
      'Plot 4 is Indigo Maenam’s completed showcase residence on a 574 sqm (143.5 sq.wah) plot with 235 sqm built area, separate laundry and storage rooms, full interior furnishings, and immediate private viewing availability.',
    floorplanImage: '/wp-content/uploads/2026/12/plans/plot-4-floorplan.png',
    heroImage: '/wp-content/uploads/2026/10/Photographer-Nikonorov-120.jpg',
    galleryImages: [
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-6.jpg', alt: 'Completed Plot 4 Showhouse living pavilion and pool' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-23.jpg', alt: 'Plot 4 Showhouse stainless fixtures and porcelain stonework' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-28.jpg', alt: 'Plot 4 sculpted wave ceramic wall detail in master ensuite' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-53.jpg', alt: 'Plot 4 covered double carport and stone arrival court' },
    ],
    roomSchedule: [
      'Entrance Foyer',
      'Open-Plan Living Area',
      'Dining & Pantry',
      'Master Bedroom (26 sqm)',
      'Guest Bedroom 2',
      'Guest Bedroom 3',
      'Master Ensuite Bathroom',
      'Guest Ensuite Bathroom 2',
      'Guest Ensuite Bathroom 3',
      'Guest Powder Room',
      'Separate Laundry Room',
      'Dedicated Storage Room',
      'Covered Double Carport',
      'Entrance Porch',
      'Shaded Pool Terrace (36 sqm)',
      'Private Saltwater Pool (26 sqm)',
      'Service & Pump Room',
    ],
    highlights: [
      'Completed & furnished Showhouse — walk through in person or via live 1-on-1 video tour',
      'Unique dedicated separate Laundry and Storage rooms on a 574 sqm land parcel',
      'Built to full specification: red-brick walls, steel roof trusses, inverter AC throughout',
      'Verify every finish, tile texture, and acoustic detail firsthand before reserving',
    ],
    adjacentSlugs: ['plot-1', 'plot-5', 'plot-6'],
  },
  {
    slug: 'plot-5',
    num: 5,
    name: 'Plot 5',
    title: 'Plot 5 · 3-Bedroom Pool Villa (593 sqm Land · 245 sqm Built)',
    landSqm: 593,
    sqWah: '148.25',
    builtSqm: 245,
    outdoorSqm: '40–50',
    bedrooms: 3,
    bathrooms: '3 Ensuite + 1 Powder Room',
    poolSqm: 26,
    terraceSqm: 36,
    kitchen: false,
    isShowhouse: false,
    status: 'Available',
    priceLabel: 'THB 15.99M – 18.5M',
    tagline: 'Generous 593 sqm grounds along the tranquil eastern green corridor.',
    summary:
      'Set on 593 sqm (148.25 sq.wah) bordering the natural stream and mature tree line on the eastern side of the estate, Plot 5 pairs 245 sqm of bright built space with privacy and cooling mountain breezes.',
    floorplanImage: '/wp-content/uploads/2026/12/plans/plot-5-floorplan.png',
    heroImage: '/wp-content/uploads/2026/09/Indigo-4-3-1024x576.jpg',
    galleryImages: [
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-5.jpg', alt: 'Vaulted ceiling and natural cross-ventilation clerestory' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-12.jpg', alt: 'Double vanity basins set in marble-veined countertop' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-15.jpg', alt: 'Guest bedroom suite with full-height garden glazing' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-40.jpg', alt: 'Solid timber double entrance doors opening to living pavilion' },
    ],
    roomSchedule: STANDARD_ROOMS,
    highlights: [
      'Bordered by mature tropical trees along the tranquil eastern boundary',
      '245 sqm built floorplate on a 593 sqm (148.25 sq.wah) Chanote plot',
      'Split-wing bedroom zoning separating Master Suite from Guest Suites 2 & 3',
      'Private deep-well water supply and direct government electricity tariff',
    ],
    adjacentSlugs: ['plot-3', 'plot-4', 'plot-8'],
  },
  {
    slug: 'plot-6',
    num: 6,
    name: 'Plot 6',
    title: 'Plot 6 · 3-Bedroom Pool Villa (606 sqm Land · 235 sqm Built)',
    landSqm: 606,
    sqWah: '151.5',
    builtSqm: 235,
    outdoorSqm: '40–50',
    bedrooms: 3,
    bathrooms: '3 Ensuite + 1 Powder Room',
    poolSqm: 26,
    terraceSqm: 36,
    kitchen: true,
    isShowhouse: false,
    status: 'Available',
    priceLabel: 'THB 15.99M – 18.5M',
    tagline: 'A 606 sqm south-west residence featuring a dedicated enclosed kitchen.',
    summary:
      'Plot 6 combines a 606 sqm (151.5 sq.wah) corner parcel with 235 sqm of carefully zoned indoor living, including a dedicated kitchen space, 36 sqm covered pool terrace, and lush southwest garden frontage.',
    floorplanImage: '/wp-content/uploads/2026/12/plans/plot-6-floorplan.png',
    heroImage: '/wp-content/uploads/2026/09/indigo-5-9-1.jpg',
    galleryImages: [
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-1.jpg', alt: 'Sunlit open-plan pavilion and entrance foyer' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-10.jpg', alt: 'Master suite walk-through dressing and ensuite threshold' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-13.jpg', alt: 'Guest ensuite bathroom with stone-grey porcelain tiles' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-49.jpg', alt: 'Curved privacy entry wall and timber porch soffit' },
    ],
    roomSchedule: [
      ...STANDARD_ROOMS.slice(0, 11),
      'Dedicated Western Kitchen',
      ...STANDARD_ROOMS.slice(11),
    ],
    highlights: [
      'Expansive 606 sqm (151.5 sq.wah) southwest corner plot',
      'Dedicated kitchen layout separating culinary prep from formal dining',
      'High-privacy boundary landscaping with preserved original island trees',
      'Only 3 minutes from Maenam Beach and 5 minutes from Santiburi Golf',
    ],
    adjacentSlugs: ['plot-4', 'plot-7', 'plot-8'],
  },
  {
    slug: 'plot-7',
    num: 7,
    name: 'Plot 7',
    title: 'Plot 7 · 3-Bedroom Pool Villa (486 sqm Land · 245 sqm Built)',
    landSqm: 486,
    sqWah: '121.5',
    builtSqm: 245,
    outdoorSqm: '40–50',
    bedrooms: 3,
    bathrooms: '3 Ensuite + 1 Powder Room',
    poolSqm: 26,
    terraceSqm: 36,
    kitchen: false,
    isShowhouse: false,
    status: 'Available',
    priceLabel: 'THB 15.99M – 18.5M',
    tagline: 'A curated 486 sqm retreat with 245 sqm of refined single-level elegance.',
    summary:
      'Positioned along the quiet southern row at 486 sqm (121.5 sq.wah) with 245 sqm of built living space, Plot 7 maximizes interior pavilion volume while keeping garden upkeep effortless for seasonal or rental owners.',
    floorplanImage: '/wp-content/uploads/2026/12/plans/plot-7-floorplan.png',
    heroImage: '/wp-content/uploads/2026/09/Indigo-1-1-scaled.jpeg',
    galleryImages: [
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-2.jpg', alt: 'Living lounge opening seamlessly to saltwater pool' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-8.jpg', alt: '26 sqm Master Suite overlooking the private pool' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-31.jpg', alt: 'Floating vanity with clerestory bathroom window' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-51.jpg', alt: 'Architectural powder-coated steel driveway gate' },
    ],
    roomSchedule: STANDARD_ROOMS,
    highlights: [
      'Generous 245 sqm built floorplate on an easy-care 486 sqm plot',
      'Full 26 sqm saltwater pool and 36 sqm shaded entertaining terrace',
      'Strong gross rental yield appeal (6–10% targeted) with Zero CAM fees',
      'Covered double carport with stone-paved arrival forecourt',
    ],
    adjacentSlugs: ['plot-6', 'plot-8', 'plot-4'],
  },
  {
    slug: 'plot-8',
    num: 8,
    name: 'Plot 8',
    title: 'Plot 8 · 3-Bedroom Pool Villa (622 sqm Land · 245 sqm Built)',
    landSqm: 622,
    sqWah: '155.5',
    builtSqm: 245,
    outdoorSqm: '40–50',
    bedrooms: 3,
    bathrooms: '3 Ensuite + 1 Powder Room',
    poolSqm: 26,
    terraceSqm: 36,
    kitchen: true,
    isShowhouse: false,
    status: 'Available',
    priceLabel: 'THB 15.99M – 18.5M',
    tagline: 'Private 622 sqm sanctuary bordered by tropical trees and a natural stream.',
    summary:
      'Set on a prime 622 sqm (155.5 sq.wah) corner parcel along the quiet eastern green corridor, Plot 8 pairs 245 sqm of indoor space and a dedicated kitchen with unmatched tropical seclusion.',
    floorplanImage: '/wp-content/uploads/2026/12/plans/plot-8-floorplan.png',
    heroImage: '/wp-content/uploads/2026/09/Indigo-1-7-1-scaled.jpeg',
    galleryImages: [
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-6.jpg', alt: 'Open-plan living room and terrace view' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-26.jpg', alt: 'Walk-in rain shower and recessed tiled niche' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-44.jpg', alt: 'Aerial perspective showing lush Maenam coconut grove setting' },
      { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-52.jpg', alt: 'Evening illuminated villa facade and carport' },
    ],
    roomSchedule: [
      ...STANDARD_ROOMS.slice(0, 11),
      'Dedicated Western Kitchen',
      ...STANDARD_ROOMS.slice(11),
    ],
    highlights: [
      'Second-largest plot at 622 sqm (155.5 sq.wah) with east-side stream buffer',
      '245 sqm built space featuring a dedicated Western kitchen wing',
      'Zero CAM fees, private deep-well water, and direct PEA electricity',
      'Ideal flagship residence for full-time family relocation or luxury rental',
    ],
    adjacentSlugs: ['plot-3', 'plot-5', 'plot-7'],
  },
]

export function getVillaBySlug(slug: string): VillaPlot | undefined {
  return VILLA_PLOTS.find((p) => p.slug === slug)
}
