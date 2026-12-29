export type SectionMap = Record<string, Record<string, string>>

export interface StaticPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  category: string
  tags: string
  published: boolean
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

// Published journal posts preserved statically from the original seed data.
const STATIC_POSTS: StaticPost[] = [
  {
    id: 'post-welcome-to-indigo-maenam',
    title: 'Welcome to Indigo Maenam — Eight Villas, One Hill',
    slug: 'welcome-to-indigo-maenam',
    excerpt:
      "A first look at Koh Samui's newest boutique collection of eight 3-bedroom pool villas in Maenam Soi 7.",
    content: `Indigo Maenam is an exclusive collection of eight three-bedroom pool villas perched in the quiet, scenic hills of Maenam Soi 7 on the north coast of Koh Samui, Thailand.

Inspired by the tranquility of the color indigo and guided by nature, the villas blend crisp, clean architecture with lush, green surroundings to meet the needs of family, holiday, retirement, or investment home buyers.

Each villa features three ensuite bedrooms, a private 26 sqm saltwater swimming pool, a 36 sqm shaded terrace, high vaulted ceilings, and a covered double carport — priced from THB 15.99M.

In this blog we'll share progress from the site, design notes from our architects, ownership guidance for international buyers, and stories from life on the island.`,
    coverImage: '/wp-content/uploads/2026/09/Indigo-4-8.jpg',
    category: 'News',
    tags: 'launch, maenam, koh samui',
    published: true,
    featured: true,
    createdAt: new Date('2026-10-01T09:00:00Z'),
    updatedAt: new Date('2026-12-10T09:00:00Z'),
  },
  {
    id: 'post-foreign-ownership-freehold-vs-leasehold',
    title: 'Foreign Ownership of Pool Villas in Thailand — Freehold vs Leasehold',
    slug: 'foreign-ownership-thailand-freehold-vs-leasehold',
    excerpt:
      'A practical, plain-English overview of the two legal pathways international buyers use to purchase a villa at Indigo Maenam.',
    content: `Yes — foreign and international buyers can purchase villas at Indigo Maenam. There are two fully compliant pathways under Thai property legislation.

**1. Freehold via a registered Thai company structure**

The villa and land are owned by a Thai-registered company in which the foreign buyer holds shares. This is the most common route for non-Thai buyers seeking outright ownership of land-and-villa packages. Our legal partners handle the entire company formation and share-transfer process.

**2. Registered 30-year renewable leasehold**

The buyer signs a registered 30-year lease on the land, with two renewable 30-year terms written into the contract. The villa itself is owned outright by the foreign buyer as a structure distinct from the land. Leasehold is simpler, cheaper to set up, and provides robust protection for the lease term.

**Which one is right for you?**

Freehold is preferable for buyers who plan to hold the asset long-term, pass it to heirs, or sell it on the open market at full freehold value. Leasehold is preferred by buyers who want lower setup costs, simpler annual compliance, and shorter commitment.

Our bilingual Samui sales team walks every buyer through the comparative costs, taxes, and inheritance implications of each option before a deposit is paid.`,
    coverImage: '/wp-content/uploads/2026/10/Photographer-Nikonorov-52.jpg',
    category: 'Ownership',
    tags: 'legal, ownership, freehold, leasehold',
    published: true,
    featured: false,
    createdAt: new Date('2026-10-08T09:00:00Z'),
    updatedAt: new Date('2026-12-10T09:00:00Z'),
  },
  {
    id: 'post-inside-the-showhouse',
    title: 'Inside the Showhouse — A Photographic Walkthrough',
    slug: 'inside-the-showhouse-photographic-walkthrough',
    excerpt:
      'Step inside our completed showcase villa in Maenam Soi 7 through 53 photographs by Nikonorov.',
    content: `The completed showhouse villa at Indigo Maenam is now open for private viewings. To celebrate, our architectural photographer Nikonorov spent two days capturing every corner of the residence in 53 high-resolution frames.

**The living heart**

A spacious open-plan living and dining area rises to a vaulted ceiling with exposed black-steel clerestory trusses. Floor-to-ceiling powder-coated aluminum glass doors retract fully to merge the interior pavilion with the 36 sqm shaded terrace and the 26 sqm private saltwater pool.

**The 26 sqm master suite**

Positioned in a quiet wing overlooking the pool, the master suite wakes to water reflections through corner floor-to-ceiling glass doors. A walk-through dressing threshold leads into a private twin-vanity marble ensuite with frameless glass walk-in rain shower.

**Three ensuites and considered finishes**

Every bedroom enjoys its own ensuite bathroom. Warm wood-grain porcelain, sculpted wave tiles, floating marble-veined counters, polished chrome mixers — every surface has been chosen for tactile quality and longevity.

To tour the villa in person, book a private viewing via the enquiry form. To preview the showhouse from anywhere in the world, scroll to Scene 03 on this site and use the 60fps 3D virtual video walkthrough engine.`,
    coverImage: '/wp-content/uploads/2026/10/Photographer-Nikonorov-8.jpg',
    category: 'Showhouse',
    tags: 'showhouse, photography, interior',
    published: true,
    featured: false,
    createdAt: new Date('2026-10-15T09:00:00Z'),
    updatedAt: new Date('2026-12-10T09:00:00Z'),
  },
  {
    id: 'post-maenam-north-coast',
    title: 'Maenam — The Quieter North Coast of Koh Samui',
    slug: 'maenam-the-quieter-north-coast-of-koh-samui',
    excerpt:
      'Why Maenam Soi 7 strikes the right balance between privacy and connection for villa buyers.',
    content: `Koh Samui has three broad residential zones: the busy east coast (Chaweng, Lamai), the tourist-developed northeast (Bo Phut, Fisherman's Village), and the quieter, palm-lined north coast where Indigo Maenam sits.

**Maenam Soi 7 — quietly removed, perfectly connected**

Indigo Maenam is approximately 2 minutes to Santiburi Samui Country Club (Koh Samui's championship 18-hole golf course), Pizzeria Via 7, and 7-Eleven, with Maenam Fresh Market right at the entrance of Soi 7, roughly 3 minutes to Maenam Beach, 10–15 minutes to Fisherman's Village, and 15–25 minutes to Koh Samui International Airport (USM).

**The setting**

The villas nestle among lush hills, coconut forests, and mature trees on Maenam Soi 7 with cool mountain breezes year-round. The site orientation is engineered for natural cross-ventilation — every room faces the private pool and garden, and the high vaulted clerestory draws soft northern light deep into the interior.

**For buyers**

The north coast offers peaceful tropical living and strong rental appeal to families, golfers, and long-stay visitors who prefer tranquility over nightlife. Indigo Maenam is positioned for buyers who value privacy, lasting value, and a connection to the island's quieter rhythms.`,
    coverImage: '/wp-content/uploads/2026/09/Gemini_Generated_Image_s2t0ygs2t0ygs2t0.jpeg',
    category: 'Location',
    tags: 'maenam, koh samui, location, north coast',
    published: true,
    featured: false,
    createdAt: new Date('2026-10-22T09:00:00Z'),
    updatedAt: new Date('2026-12-10T09:00:00Z'),
  },
]

export async function getPageSections(_page: string): Promise<SectionMap> {
  void _page
  return {}
}

export async function getSection(
  _page: string,
  _section: string,
  _key: string,
  fallback = ''
): Promise<string> {
  void _page; void _section; void _key
  return fallback
}

export async function getPublishedPosts(limit = 50): Promise<StaticPost[]> {
  return STATIC_POSTS.filter((p) => p.published).slice(0, limit)
}

export async function getPostBySlug(slug: string): Promise<StaticPost | null> {
  return STATIC_POSTS.find((p) => p.slug === slug) ?? null
}

export async function getSetting(_key: string, fallback = ''): Promise<string> {
  void _key
  return fallback
}

export async function getMediaOverrides(): Promise<{ originalUrl: string; newUrl: string }[]> {
  return []
}

export async function getTextOverrides(): Promise<
  { target: string; originalText: string; newText: string }[]
> {
  return []
}
