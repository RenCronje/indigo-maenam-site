import type { Metadata } from 'next'
import Link from 'next/link'
import SectionPageLayout from '@/components/pages/SectionPageLayout'
import { SITE_URL } from '@/lib/villas-data'

export const metadata: Metadata = {
  title: 'Koh Samui Villa Investment & Rental Yield · Indigo Maenam',
  description:
    'High-yield 3-bedroom pool villas starting from THB 15.99M in Maenam Soi 7. Zero CAM fees, deep-well water, strong seasonal & annual rental demand in north Koh Samui.',
  alternates: { canonical: `${SITE_URL}/investment` },
  openGraph: {
    title: 'Koh Samui Villa Investment & Zero CAM Advantage · Indigo Maenam',
    description: 'Strong net rental yield & capital preservation starting from THB 15.99M.',
    url: `${SITE_URL}/investment`,
    images: [{ url: `${SITE_URL}/wp-content/uploads/2026/09/Indigo-5-2-1024x614.jpg` }],
  },
}

export default function InvestmentPage() {
  return (
    <SectionPageLayout
      slug="investment"
      breadcrumbLabel="Investment"
      eyebrow="Yield & Capital Preservation"
      title="Zero CAM fees &"
      accentTitle="enduring demand."
      lead="North Koh Samui attracts long-stay digital families, European winter residents, and Santiburi golfers who prize peaceful green surroundings — driving higher occupancy without the high monthly estate fees of dense resorts."
      heroImage="/wp-content/uploads/2026/09/Indigo-5-2-1024x614.jpg"
      heroAlt="Indigo Maenam luxury pool courtyard investment property"
      primaryCtaLabel="Request Investment Dossier"
      primaryCtaHref="/enquire?purpose=Investment%20%2F%20Rental%20Yield&step=dossier"
    >
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E3AF65]/25 bg-white/[0.04] p-6">
          <p className="font-serif text-3xl font-bold text-[#E3AF65]">Zero CAM</p>
          <h2 className="mt-2 font-serif text-xl font-bold text-white">No Monthly Estate Levies</h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
            Direct government electricity tariff + private deep-well water protects your net annual rental yield from escalating HOA charges.
          </p>
        </div>
        <div className="rounded-2xl border border-[#E3AF65]/25 bg-white/[0.04] p-6">
          <p className="font-serif text-3xl font-bold text-[#E3AF65]">6–10%</p>
          <h2 className="mt-2 font-serif text-xl font-bold text-white">Targeted Gross Yield</h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
            Turnkey 3-ensuite villa layout with 26 sqm saltwater pool meets Koh Samui’s highest-converting holiday &amp; monthly rental bracket.
          </p>
        </div>
        <div className="rounded-2xl border border-[#E3AF65]/25 bg-white/[0.04] p-6">
          <p className="font-serif text-3xl font-bold text-[#E3AF65]">Only 8</p>
          <h2 className="mt-2 font-serif text-xl font-bold text-white">Boutique Scarcity</h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
            Only eight Chanote residences on Maenam Soi 7, anchored by a completed Showhouse on Plot 4 you can inspect before buying.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/villas/plot-4" className="rounded-full bg-[#E3AF65] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0D1938]">
          Inspect Plot 4 Showhouse →
        </Link>
        <Link href="/ownership" className="rounded-full border border-[#F6EFE2]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white">
          Freehold vs Leasehold Guide
        </Link>
      </div>
    </SectionPageLayout>
  )
}
