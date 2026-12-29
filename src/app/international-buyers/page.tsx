import type { Metadata } from 'next'
import Link from 'next/link'
import SectionPageLayout from '@/components/pages/SectionPageLayout'
import { SITE_URL } from '@/lib/villas-data'

export const metadata: Metadata = {
  title: 'International Buyers Guide · Indigo Maenam Koh Samui Villas',
  description:
    'Buy a pool villa in Koh Samui from abroad with confidence: bilingual English & Thai legal contracts, Freehold & 30-year Leasehold options, and live 1-on-1 video tours.',
  alternates: { canonical: `${SITE_URL}/international-buyers` },
  openGraph: {
    title: 'International Buyers Guide · Indigo Maenam Koh Samui',
    description: 'Remote 1-on-1 video showhouse tours and bilingual Thai property acquisition.',
    url: `${SITE_URL}/international-buyers`,
    images: [{ url: `${SITE_URL}/wp-content/uploads/2026/10/Photographer-Nikonorov-52.jpg` }],
  },
}

export default function InternationalBuyersPage() {
  return (
    <SectionPageLayout
      slug="international-buyers"
      breadcrumbLabel="International Buyers"
      eyebrow="Global Buyer Advisory"
      title="Buying in Koh Samui"
      accentTitle="from abroad."
      lead="Whether you reside in Europe, Singapore, Hong Kong, Australia, or the US, our Samui-based English & Thai team provides transparent legal guidance, live WhatsApp/Zoom video walkthroughs of Plot 4, and clean escrow milestones."
      heroImage="/wp-content/uploads/2026/10/Photographer-Nikonorov-52.jpg"
      heroAlt="Indigo Maenam villa exterior welcome for international buyers"
      primaryCtaLabel="Schedule Live 1-on-1 Video Tour"
      primaryCtaHref="/enquire?purpose=Holiday%20Home%20%2F%20Regional%20Base"
    >
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">01 · Live Video Tour</p>
          <h2 className="mt-2 font-serif text-xl font-bold text-white">Walk Plot 4 Over Video</h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
            Inspect finishes, water pressure, pool tiling, and neighborhood access on Maenam Soi 7 via a live 1-on-1 video walkthrough before flying to Thailand.
          </p>
        </div>
        <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">02 · Legal Structure</p>
          <h2 className="mt-2 font-serif text-xl font-bold text-white">Freehold &amp; Leasehold</h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
            Choose registered 30-year Leasehold with villa structure ownership, or Freehold via a compliant Thai limited company with independent lawyer review.
          </p>
        </div>
        <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">03 · Turnkey Care</p>
          <h2 className="mt-2 font-serif text-xl font-bold text-white">Rental &amp; Upkeep Support</h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
            Pool care, garden upkeep, and trusted local property management introductions mean your Koh Samui sanctuary stays effortless while you travel.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <Link href="/blog/foreign-ownership-thailand-freehold-vs-leasehold" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3AF65] hover:underline">
          Read our full Ownership Journal Article →
        </Link>
      </div>
    </SectionPageLayout>
  )
}
