import type { Metadata } from 'next'
import Link from 'next/link'
import SectionPageLayout from '@/components/pages/SectionPageLayout'
import { SITE_URL } from '@/lib/villas-data'
import {
  getDynamicVillaPlots,
  getMediaOverrideMap,
  resolveMediaUrl,
} from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Completed Plot 4 Showhouse Tour · Indigo Maenam Koh Samui',
  description:
    'Walk our completed, furnished Plot 4 Showhouse on Maenam Soi 7, Koh Samui. Inspect real build quality across 574 sqm land, 235 sqm built, 26 sqm pool & 36 sqm terrace.',
  alternates: { canonical: `${SITE_URL}/showhouse` },
  openGraph: {
    title: 'Completed Plot 4 Showhouse Tour · Indigo Maenam',
    description: 'Book an in-person viewing or live 1-on-1 video walkthrough of Plot 4 Showhouse.',
    url: `${SITE_URL}/showhouse`,
    images: [{ url: `${SITE_URL}/wp-content/uploads/2026/10/Photographer-Nikonorov-120.jpg` }],
  },
}

const zones = [
  {
    name: '01 · Arrival & Covered Carport',
    desc: 'Perforated steel driveway gate, stone-paved forecourt for two full-size SUVs, and warm timber soffits.',
    img: '/wp-content/uploads/2026/10/Photographer-Nikonorov-120.jpg',
  },
  {
    name: '02 · Vaulted Living & Dining Pavilion',
    desc: 'Open-plan social heart connecting the double timber entry doors directly to the shaded terrace.',
    img: '/wp-content/uploads/2026/10/Photographer-Nikonorov-6.jpg',
  },
  {
    name: '03 · 26 sqm Master Suite',
    desc: 'Poolside primary bedroom with wrap-around sliders, walk-through dressing area, and twin-basin ensuite.',
    img: '/wp-content/uploads/2026/10/Photographer-Nikonorov-23.jpg',
  },
  {
    name: '04 · Guest Suites 2 & 3 + Three Ensuites',
    desc: 'Each guest bedroom features its own private ensuite bathroom finished in stone-grey & wood-grain porcelain.',
    img: '/wp-content/uploads/2026/10/Photographer-Nikonorov-14.jpg',
  },
]

export default async function ShowhousePage() {
  const [plots, mediaMap] = await Promise.all([
    getDynamicVillaPlots(),
    getMediaOverrideMap(),
  ])
  const showhouse = plots[3]
  const resolvedZones = zones.map((z) => ({
    ...z,
    img: resolveMediaUrl(z.img, mediaMap),
  }))

  return (
    <SectionPageLayout
      slug="showhouse"
      breadcrumbLabel="Showhouse"
      eyebrow="Plot 4 · Completed & Furnished"
      title="Walk our completed"
      accentTitle="showhouse."
      lead="Unlike off-plan promises, Indigo Maenam has a completed, fully furnished showcase residence on Plot 4 (574 sqm land, 235 sqm built) ready for immediate in-person inspection or live 1-on-1 video walkthrough."
      heroImage={showhouse.heroImage}
      heroAlt="Completed Indigo Maenam Plot 4 Showhouse facade and double carport"
      primaryCtaLabel="Book Showhouse Viewing"
      primaryCtaHref="/enquire?plot=Plot%204%20(Showhouse)"
      secondaryCtaLabel="View Plot 4 Details"
      secondaryCtaHref="/villas/plot-4"
    >
      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E3AF65]/25 bg-white/[0.04] p-5 text-center">
          <p className="font-serif text-3xl font-bold text-[#E3AF65]">26</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#F6EFE2]/70">Sqm Master Suite</p>
        </div>
        <div className="rounded-xl border border-[#E3AF65]/25 bg-white/[0.04] p-5 text-center">
          <p className="font-serif text-3xl font-bold text-[#E3AF65]">26</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#F6EFE2]/70">Sqm Saltwater Pool</p>
        </div>
        <div className="rounded-xl border border-[#E3AF65]/25 bg-white/[0.04] p-5 text-center">
          <p className="font-serif text-3xl font-bold text-[#E3AF65]">36</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#F6EFE2]/70">Sqm Shaded Terrace</p>
        </div>
        <div className="rounded-xl border border-[#E3AF65]/25 bg-white/[0.04] p-5 text-center">
          <p className="font-serif text-3xl font-bold text-[#E3AF65]">{showhouse.landSqm}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#F6EFE2]/70">Sqm Plot 4 Land</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {resolvedZones.map((z) => (
          <div key={z.name} className="overflow-hidden rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03]">
            <img src={z.img} alt={z.name} className="aspect-[16/10] w-full object-cover" />
            <div className="p-6">
              <h2 className="font-serif text-xl font-bold text-white">{z.name}</h2>
              <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">{z.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-[#E3AF65]/25 bg-[#0D1938] p-6 md:p-8">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E3AF65]">
              Interactive Room Tour
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-white">
              Inspect Plot 4’s Architectural Floor Plan
            </h2>
            <p className="mt-3 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
              Plot 4 features separate laundry and storage rooms alongside three ensuite bedrooms,
              guest powder room, and covered double carport. Open our interactive 36-photo room tour
              or inspect Plot 4’s dedicated villa page.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/#walkthrough" className="rounded-full bg-[#E3AF65] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0D1938]">
                Launch 36-Photo Interactive Tour →
              </Link>
              <Link href="/villas/plot-4" className="rounded-full border border-[#F6EFE2]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Open Plot 4 Full Page
              </Link>
            </div>
          </div>
          <div className="rounded-xl bg-white p-3">
            <img
              src={showhouse.floorplanImage}
              alt="Plot 4 Showhouse architectural floor plan"
              className="w-full rounded object-contain"
            />
          </div>
        </div>
      </div>
    </SectionPageLayout>
  )
}
