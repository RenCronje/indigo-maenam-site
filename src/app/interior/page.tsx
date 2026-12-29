import type { Metadata } from 'next'
import Link from 'next/link'
import SectionPageLayout from '@/components/pages/SectionPageLayout'
import { SITE_URL } from '@/lib/villas-data'
import { getMediaOverrideMap, resolveMediaUrl } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Villa Interior & Architectural Finishes · Indigo Maenam Koh Samui',
  description:
    'Explore vaulted ceilings, clerestory trusses, 26 sqm poolside master suite, twin-vanity marble ensuites, and natural cross-ventilation inside Indigo Maenam villas.',
  alternates: { canonical: `${SITE_URL}/interior` },
  openGraph: {
    title: 'Villa Interior & Architectural Finishes · Indigo Maenam',
    description: 'Inside our 235–245 sqm minimalist tropical 3-bedroom pool villas in Maenam Soi 7.',
    url: `${SITE_URL}/interior`,
    images: [{ url: `${SITE_URL}/wp-content/uploads/2026/10/Photographer-Nikonorov-1.jpg` }],
  },
}

const features = [
  {
    title: 'Vaulted Living Pavilion & Clerestory Light',
    desc: 'High vaulted ceilings with exposed black-steel clerestory trusses draw northern daylight deep inside while exhausting warm air for natural cross-ventilation.',
    img: '/wp-content/uploads/2026/10/Photographer-Nikonorov-5.jpg',
    alt: 'Vaulted ceiling and clerestory glass inside Indigo Maenam living pavilion',
  },
  {
    title: 'Indoor–Outdoor Retractable Glazing',
    desc: 'Commercial-grade powder-coated aluminum sliding glass doors retract across the full pavilion width to unite the living room with the 36 sqm shaded terrace.',
    img: '/wp-content/uploads/2026/10/Photographer-Nikonorov-2.jpg',
    alt: 'Retractable glass doors opening directly to the 26 sqm saltwater pool',
  },
  {
    title: '26 sqm Poolside Master Suite',
    desc: 'Featuring corner floor-to-ceiling glass overlooking the saltwater pool, tinted-glass walk-through wardrobe, and calm separation from the guest wing.',
    img: '/wp-content/uploads/2026/10/Photographer-Nikonorov-8.jpg',
    alt: '26 sqm master bedroom overlooking the saltwater swimming pool',
  },
  {
    title: 'Three Marble & Wood-Grain Ensuites',
    desc: 'Twin undermount basins on marble-veined counters, sculpted wave wall tiles, walk-in rain showers with recessed niches, plus a guest powder room.',
    img: '/wp-content/uploads/2026/10/Photographer-Nikonorov-11.jpg',
    alt: 'Master ensuite double vanity and walk-in rain shower',
  },
]

export default async function InteriorPage() {
  const mediaMap = await getMediaOverrideMap()
  const resolvedFeatures = features.map((f) => ({
    ...f,
    img: resolveMediaUrl(f.img, mediaMap),
  }))

  return (
    <SectionPageLayout
      slug="interior"
      breadcrumbLabel="Interior"
      eyebrow="Scene 02 · Architecture & Interiors"
      title="Designed for light, air &"
      accentTitle="stillness."
      lead="Every Indigo Maenam villa pairs clean minimalist geometry with durable tropical finishes — solid timber double entry doors, high vaulted roofs, three private ensuite bedrooms, and effortless indoor-outdoor flow."
      heroImage="/wp-content/uploads/2026/10/Photographer-Nikonorov-1.jpg"
      heroAlt="Indigo Maenam open-plan living and dining pavilion"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {resolvedFeatures.map((f) => (
          <article key={f.title} className="overflow-hidden rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03]">
            <img src={f.img} alt={f.alt} className="aspect-[16/10] w-full object-cover" />
            <div className="p-6">
              <h2 className="font-serif text-xl font-bold text-white">{f.title}</h2>
              <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">{f.desc}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/showhouse" className="rounded-full border border-[#E3AF65]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E3AF65]">
          Tour the Completed Showhouse →
        </Link>
        <Link href="/specifications" className="rounded-full border border-[#F6EFE2]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6EFE2]/80">
          View Full Build Specifications →
        </Link>
      </div>
    </SectionPageLayout>
  )
}
