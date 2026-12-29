import type { Metadata } from 'next'
import SectionPageLayout from '@/components/pages/SectionPageLayout'
import GalleryClient, { type GalleryPhoto } from '@/components/pages/GalleryClient'
import { SITE_URL } from '@/lib/villas-data'
import { getMediaOverrideMap, resolveMediaUrl } from '@/lib/site-data'

export const metadata: Metadata = {
  title: '53-Photo Architectural Villa Gallery · Indigo Maenam Koh Samui',
  description:
    'Browse high-resolution as-built photography of Indigo Maenam’s completed Plot 4 showhouse in Koh Samui: living pavilion, 26 sqm pool, bedrooms, ensuites, and exterior.',
  alternates: { canonical: `${SITE_URL}/gallery` },
  openGraph: {
    title: '53-Photo Villa Gallery · Indigo Maenam Koh Samui',
    description: 'As-built architectural photography of our luxury Maenam Soi 7 pool villas.',
    url: `${SITE_URL}/gallery`,
    images: [{ url: `${SITE_URL}/wp-content/uploads/2026/10/Photographer-Nikonorov-6.jpg` }],
  },
}

const PHOTOS: GalleryPhoto[] = [
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-1.jpg', cat: 'living', title: 'Open-Plan Living Pavilion & Timber Entry' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-2.jpg', cat: 'living', title: 'Retractable Aluminum Glass to Saltwater Pool' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-3.jpg', cat: 'living', title: 'Living & Dining Perspective' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-4.jpg', cat: 'living', title: 'Panoramic Pool & Garden Framing' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-5.jpg', cat: 'living', title: 'Vaulted Clerestory Light & Steel Trusses' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-6.jpg', cat: 'living', title: 'Dining Area Flowing to 36 sqm Terrace' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-7.jpg', cat: 'bathrooms', title: 'Wood-Grain Feature Bathroom & Marble Vanity' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-8.jpg', cat: 'bedrooms', title: '26 sqm Master Suite Overlooking the Pool' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-9.jpg', cat: 'bedrooms', title: 'Master Suite & Private Ensuite Entry' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-10.jpg', cat: 'bedrooms', title: 'Walk-Through Dressing Threshold' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-11.jpg', cat: 'bathrooms', title: 'Master Ensuite Twin Marble Vanity & Shower' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-12.jpg', cat: 'bathrooms', title: 'Dual Undermount Ceramic Basins' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-13.jpg', cat: 'bathrooms', title: 'Guest Ensuite Stone-Grey Porcelain Shower' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-14.jpg', cat: 'bedrooms', title: 'Private Guest Bedroom Suite' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-15.jpg', cat: 'bedrooms', title: 'Guest Suite With Direct Terrace Access' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-16.jpg', cat: 'living', title: 'Seamless Pavilion & Pool Horizon' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-18.jpg', cat: 'details', title: 'Vertical Timber Exterior Privacy Louvers' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-23.jpg', cat: 'bathrooms', title: 'Stainless Rain Shower Mixer Controls' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-26.jpg', cat: 'bathrooms', title: 'Walk-In Rain Shower & Recessed Niche' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-28.jpg', cat: 'bathrooms', title: 'Sculpted Wave Ceramic Wall Tiling' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-34.jpg', cat: 'details', title: 'Galvanised Anti-Corrosion Clerestory Trusses' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-40.jpg', cat: 'details', title: 'Entrance Foyer Double Solid Timber Doors' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-44.jpg', cat: 'exterior', title: 'Aerial View Over Maenam Coconut Groves' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-48.jpg', cat: 'exterior', title: 'Poolside View Into 26 sqm Master Suite' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-49.jpg', cat: 'exterior', title: 'Curved Privacy Wall & Entrance Porch' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-51.jpg', cat: 'exterior', title: 'Perforated Steel Driveway Gate' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-52.jpg', cat: 'exterior', title: 'Showhouse Exterior & Timber Soffit Carport' },
  { src: '/wp-content/uploads/2026/10/Photographer-Nikonorov-53.jpg', cat: 'exterior', title: 'Covered Double Carport & Arrival Court' },
]

export default async function GalleryPage() {
  const mediaMap = await getMediaOverrideMap()
  const resolvedPhotos = PHOTOS.map((p) => ({
    ...p,
    src: resolveMediaUrl(p.src, mediaMap),
  }))

  return (
    <SectionPageLayout
      slug="gallery"
      breadcrumbLabel="Gallery"
      eyebrow="Scene 09 · Architectural Photography"
      title="The sanctuary"
      accentTitle="in detail."
      lead="Unedited architectural photography captured inside our completed Showhouse in Maenam Soi 7, Koh Samui — inspect every room, surface finish, joinery detail, and poolside perspective."
      heroImage="/wp-content/uploads/2026/10/Photographer-Nikonorov-6.jpg"
      heroAlt="Indigo Maenam architectural gallery hero"
    >
      <GalleryClient photos={resolvedPhotos} />
    </SectionPageLayout>
  )
}
