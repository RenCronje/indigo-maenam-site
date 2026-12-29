import {
  SECTION_SLUGS,
  VILLA_PLOTS,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  type VillaPlot,
} from '@/lib/villas-data'

export interface GlobalSiteConfig {
  siteName: string
  whatsappNumber: string
  whatsappDisplay: string
  contactEmail: string
  priceStarting: string
}

export const SITE_SETTING_KEYS = {
  siteName: 'site_name',
  whatsappNumber: 'site_whatsapp_number',
  whatsappDisplay: 'site_whatsapp_display',
  contactEmail: 'site_contact_email',
  priceStarting: 'site_price_starting',
} as const

export const DEFAULT_SITE_CONFIG: GlobalSiteConfig = {
  siteName: 'Indigo Maenam',
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: WHATSAPP_DISPLAY,
  contactEmail: 'info@indigomaenam.com',
  priceStarting: 'Starting from THB 15.99M',
}

export function buildSiteWhatsAppUrl(
  whatsappNumber: string,
  plotName?: string,
  purpose?: string
): string {
  const digits = (whatsappNumber || WHATSAPP_NUMBER).replace(/\D/g, '') || WHATSAPP_NUMBER
  let msg = 'Sawasdee, I would like to enquire about Indigo Maenam Pool Villas in Koh Samui.'
  if (plotName && purpose) {
    msg = `Sawasdee, I would like to enquire about ${plotName} at Indigo Maenam Pool Villas in Koh Samui (${purpose}).`
  } else if (plotName) {
    msg = `Sawasdee, I would like to enquire about ${plotName} at Indigo Maenam Pool Villas in Koh Samui.`
  } else if (purpose) {
    msg = `Sawasdee, I would like to enquire about Indigo Maenam Pool Villas in Koh Samui (${purpose}).`
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`
}

export async function getGlobalSiteConfig(_opts?: {
  skipNoStore?: boolean
}): Promise<GlobalSiteConfig> {
  void _opts
  return DEFAULT_SITE_CONFIG
}

export function normalizeMediaPath(url: string): string {
  return url.replace(
    /^https?:\/\/(?:www\.)?indigomaenam\.com\/wp-content\/uploads\//i,
    '/wp-content/uploads/'
  )
}

export async function getMediaOverrideMap(_opts?: {
  skipNoStore?: boolean
}): Promise<Map<string, string>> {
  void _opts
  return new Map<string, string>()
}

export function resolveMediaUrl(url: string, map: Map<string, string>): string {
  if (!url) return url
  return map.get(url) || map.get(normalizeMediaPath(url)) || url
}

export interface SectionPageMetaItem {
  slug: (typeof SECTION_SLUGS)[number]
  label: string
  defaultEyebrow: string
  defaultTitle: string
  defaultAccentTitle: string
  defaultLead: string
  defaultHeroImage: string
}

export const SECTION_PAGE_META: SectionPageMetaItem[] = [
  {
    slug: 'interior',
    label: 'Showcase Interior',
    defaultEyebrow: 'Scene 02 · Architecture & Finishes',
    defaultTitle: 'Minimalist calm,',
    defaultAccentTitle: 'crafted for island living.',
    defaultLead:
      'Every Indigo Maenam villa opens from vaulted living pavilions straight onto your 36 sqm shaded terrace and 26 sqm private saltwater pool, pairing cool limestone-toned porcelain with warm natural wood accents.',
    defaultHeroImage: '/wp-content/uploads/2026/10/Photographer-Nikonorov-1.jpg',
  },
  {
    slug: 'showhouse',
    label: 'Completed Showhouse',
    defaultEyebrow: 'Scene 03 · Plot 4 Showhouse',
    defaultTitle: 'Walk inside the',
    defaultAccentTitle: 'finished residence.',
    defaultLead:
      'Our completed, furnished Plot 4 Showhouse on Maenam Soi 7 lets you verify build quality, solid red-brick masonry, acoustic quiet, and natural daylighting firsthand — in person or via live 1-on-1 video tour.',
    defaultHeroImage: '/wp-content/uploads/2026/10/Photographer-Nikonorov-120.jpg',
  },
  {
    slug: 'exterior',
    label: 'Exterior & Pool',
    defaultEyebrow: 'Scene 04 · Outdoor Living',
    defaultTitle: 'Private saltwater pool,',
    defaultAccentTitle: 'shaded tropical terrace.',
    defaultLead:
      'Generous 456–678 sqm Chanote land plots ensure real separation between neighbors, double covered carports, landscaped perimeter gardens, and seamless indoor-outdoor poolside entertaining.',
    defaultHeroImage: '/wp-content/uploads/2026/09/Indigo-4-3-1024x576.jpg',
  },
  {
    slug: 'masterplan',
    label: 'Site Masterplan',
    defaultEyebrow: 'Scene 07 · Eight Private Plots',
    defaultTitle: 'Boutique scale,',
    defaultAccentTitle: 'zero estate crowding.',
    defaultLead:
      'Only eight single-storey 3-bedroom pool villas share a quiet hillside enclave in Maenam Soi 7 with wide private access, underground utilities, and zero common area maintenance (CAM) fees.',
    defaultHeroImage: '/wp-content/uploads/2026/12/plans/site-layout-masterplan.png',
  },
  {
    slug: 'gallery',
    label: 'Photo Archive',
    defaultEyebrow: 'Scene 09 · Showhouse Photography',
    defaultTitle: 'Unedited perspectives,',
    defaultAccentTitle: 'shot inside Plot 4.',
    defaultLead:
      'Unedited architectural photography captured inside our completed Showhouse in Maenam Soi 7, Koh Samui — inspect every room, surface finish, joinery detail, and poolside perspective.',
    defaultHeroImage: '/wp-content/uploads/2026/10/Photographer-Nikonorov-6.jpg',
  },
  {
    slug: 'specifications',
    label: 'Build Specifications',
    defaultEyebrow: 'Engineering & Materials',
    defaultTitle: 'Solid red-brick build,',
    defaultAccentTitle: 'zero shortcuts.',
    defaultLead:
      'Developed by Indigo Living Koh Samui with transparent structural standards across all eight residences — verify every specification firsthand at the completed Plot 4 Showhouse.',
    defaultHeroImage: '/wp-content/uploads/2026/09/Indigo-1-7-1-scaled.jpeg',
  },
  {
    slug: 'location',
    label: 'Location & Proximity',
    defaultEyebrow: 'Scene 12 · Maenam Soi 7, Koh Samui',
    defaultTitle: 'Discover Maenam,',
    defaultAccentTitle: 'Koh Samui.',
    defaultLead:
      'Maenam is one of Koh Samui’s most established residential areas — prized for its relaxed atmosphere, golden beach, international community, and peaceful Maenam Soi 7 setting just ~2 minutes from Santiburi Samui Country Club.',
    defaultHeroImage: '/wp-content/uploads/2026/10/Photographer-Nikonorov-44.jpg',
  },
  {
    slug: 'ownership',
    label: 'Ownership & Payment',
    defaultEyebrow: 'Legal Clarity & Milestones',
    defaultTitle: 'Freehold or leasehold,',
    defaultAccentTitle: 'handled cleanly.',
    defaultLead:
      'Both Thai nationals and international buyers can purchase with confidence on full Chanote title deeds (Nor Sor 4 Jor), guided step-by-step by our bilingual English & Thai legal advisory team.',
    defaultHeroImage: '/wp-content/uploads/2026/09/Indigo-4-8.jpg',
  },
  {
    slug: 'investment',
    label: 'Investment Overview',
    defaultEyebrow: 'Zero CAM Fees · High-Demand North Coast',
    defaultTitle: 'Durable tropical asset,',
    defaultAccentTitle: 'built for rental yield.',
    defaultLead:
      'North Koh Samui attracts long-stay digital families, European winter residents, and Santiburi golfers who prize peaceful green surroundings — driving higher occupancy without the high monthly estate fees of dense resorts.',
    defaultHeroImage: '/wp-content/uploads/2026/09/Indigo-5-2-1024x614.jpg',
  },
  {
    slug: 'international-buyers',
    label: 'International Buyers',
    defaultEyebrow: 'Bilingual Legal Guidance · Global Timezones',
    defaultTitle: 'Acquire from abroad,',
    defaultAccentTitle: 'with total clarity.',
    defaultLead:
      'From live 1-on-1 WhatsApp video tours inside the finished Plot 4 Showhouse to independent Thai/English legal counsel and milestone-linked escrow payments, Indigo Maenam makes overseas acquisition straightforward.',
    defaultHeroImage: '/wp-content/uploads/2026/10/Photographer-Nikonorov-52.jpg',
  },
  {
    slug: 'enquire',
    label: 'Private Enquiry',
    defaultEyebrow: 'Bilingual Sales Desk · Maenam Soi 7',
    defaultTitle: 'Speak directly with our',
    defaultAccentTitle: 'Samui team.',
    defaultLead:
      'Request full architectural floor plans, current plot availability across all eight villas, or schedule a private in-person or live video viewing of our completed Plot 4 Showhouse.',
    defaultHeroImage: '/wp-content/uploads/2026/09/Indigo-4-8.jpg',
  },
]

export interface SectionOverride {
  eyebrow?: string
  title?: string
  accentTitle?: string
  lead?: string
  heroImage?: string
}

export async function getAllSectionPageOverrides(_opts?: {
  skipNoStore?: boolean
}): Promise<Record<string, SectionOverride>> {
  void _opts
  return {}
}

export async function getSectionPageOverrides(
  _slug: string,
  _opts?: { skipNoStore?: boolean }
): Promise<SectionOverride> {
  void _slug; void _opts
  return {}
}

export async function getDynamicVillaPlots(_opts?: {
  skipNoStore?: boolean
}): Promise<VillaPlot[]> {
  void _opts
  return VILLA_PLOTS
}

export async function getDynamicVillaBySlug(
  slug: string,
  _opts?: { skipNoStore?: boolean }
): Promise<VillaPlot | undefined> {
  void _opts
  return VILLA_PLOTS.find((p) => p.slug === slug)
}
