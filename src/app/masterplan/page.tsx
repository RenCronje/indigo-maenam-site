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
  title: 'Masterplan & 8 Villa Plots · Indigo Maenam Koh Samui',
  description:
    'Explore all eight exclusive pool villa plots at Indigo Maenam in Maenam Soi 7, Koh Samui (456–678 sqm Chanote land, 235–245 sqm built). Starting from THB 15.99M.',
  alternates: { canonical: `${SITE_URL}/masterplan` },
  openGraph: {
    title: 'Masterplan & 8 Exclusive Villa Plots · Indigo Maenam',
    description: 'Compare Plots 1–8 land sizes, floorplans, and availability in Maenam Soi 7.',
    url: `${SITE_URL}/masterplan`,
    images: [{ url: `${SITE_URL}/wp-content/uploads/2026/12/plans/site-layout-masterplan.png` }],
  },
}

function statusBadgeClass(status: string, isShowhouse: boolean): string {
  const s = status.toLowerCase()
  if (isShowhouse || s.includes('showhouse')) return 'bg-[#E3AF65] text-[#0D1938]'
  if (s.includes('reserved') || s.includes('hold')) return 'bg-amber-400/20 text-amber-200 border border-amber-400/40'
  if (s.includes('sold')) return 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
  return 'bg-white/10 text-[#F6EFE2]/80'
}

export default async function MasterplanPage() {
  const [plots, mediaMap] = await Promise.all([
    getDynamicVillaPlots(),
    getMediaOverrideMap(),
  ])
  const masterplanImg = resolveMediaUrl(
    '/wp-content/uploads/2026/12/plans/site-layout-masterplan.png',
    mediaMap
  )

  return (
    <SectionPageLayout
      slug="masterplan"
      breadcrumbLabel="Masterplan"
      eyebrow="Scene 07 · Site Layout & 8 Plots"
      title="Eight plots,"
      accentTitle="one calm hill."
      lead="Every villa sits on its own full Chanote-titled plot ranging from 456 sqm (114 sq.wah) to 678 sqm (169.5 sq.wah) — with wide 6-metre internal roads, preserved mature trees, and Zero Common Area Maintenance (CAM) fees."
      heroImage={masterplanImg}
      heroAlt="Indigo Maenam 8-villa masterplan site layout"
      secondaryCtaLabel="Tour Plot 4 Showhouse"
      secondaryCtaHref="/showhouse"
    >
      <div className="mb-12 rounded-2xl border border-[#E3AF65]/25 bg-white p-4">
        <img
          src={masterplanImg}
          alt="Full Project Site Layout showing Plots 1 to 8"
          className="mx-auto max-h-[560px] w-full object-contain"
        />
      </div>

      <h2 className="mb-6 font-serif text-2xl font-bold text-white sm:text-3xl">
        Select Any Villa Plot to View Floor Plan &amp; Specifications
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plots.map((plot) => (
          <Link
            key={plot.slug}
            href={`/villas/${plot.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#F6EFE2]/15 bg-[#0D1938]/80 p-5 transition-all hover:-translate-y-1 hover:border-[#E3AF65]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3AF65] font-serif text-lg font-bold text-[#0D1938]">
                {plot.num}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] ${statusBadgeClass(
                  plot.status,
                  plot.isShowhouse
                )}`}
              >
                {plot.status}
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl bg-white p-2">
              <img
                src={plot.floorplanImage}
                alt={`${plot.name} architectural floor plan`}
                className="aspect-[4/3] w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <h3 className="mt-4 font-serif text-lg font-bold text-white">{plot.name}</h3>
            <p className="text-xs font-semibold text-[#E3AF65]">
              {plot.landSqm} sqm Land ({plot.sqWah} sq.wah)
            </p>
            <p className="mt-1 text-xs text-[#F6EFE2]/70">
              {plot.builtSqm} sqm Built · 3 Beds · {plot.poolSqm} sqm Pool
              {plot.kitchen ? ' · Western Kitchen' : ''}
            </p>
            <p className="mt-1.5 text-[11px] font-medium text-[#F6EFE2]/85">{plot.priceLabel}</p>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65] group-hover:underline">
              Open {plot.name} Page →
            </p>
          </Link>
        ))}
      </div>
    </SectionPageLayout>
  )
}
