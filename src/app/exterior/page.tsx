import type { Metadata } from 'next'
import SectionPageLayout from '@/components/pages/SectionPageLayout'
import { SITE_URL } from '@/lib/villas-data'

export const metadata: Metadata = {
  title: 'Outdoor Living, 26 sqm Saltwater Pool & Terrace · Indigo Maenam',
  description:
    '36 sqm covered poolside terrace, private 26 sqm saltwater swimming pool, landscaped tropical rock gardens preserving original trees, and covered double carport.',
  alternates: { canonical: `${SITE_URL}/exterior` },
  openGraph: {
    title: 'Outdoor Living & 26 sqm Saltwater Pool · Indigo Maenam',
    description: 'Indoor-outdoor tropical living crafted for privacy and quiet Koh Samui evenings.',
    url: `${SITE_URL}/exterior`,
    images: [{ url: `${SITE_URL}/wp-content/uploads/2026/09/Indigo-4-3-1024x576.jpg` }],
  },
}

export default function ExteriorPage() {
  return (
    <SectionPageLayout
      slug="exterior"
      breadcrumbLabel="Exterior & Pool"
      eyebrow="Scenes 04 & 08 · Outdoor Architecture"
      title="26 sqm saltwater pool &"
      accentTitle="shaded terrace."
      lead="Life at Indigo Maenam revolves around the courtyard: a 26 sqm saltwater swimming pool framed by stone coping, a generous 36 sqm covered dining and lounge terrace, and preserved mature palms."
      heroImage="/wp-content/uploads/2026/09/Indigo-4-3-1024x576.jpg"
      heroAlt="Indigo Maenam 26 sqm saltwater pool and shaded outdoor terrace"
    >
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">26 sqm · Saltwater System</p>
          <h2 className="mt-2 font-serif text-xl font-bold text-white">Private Saltwater Pool</h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
            Skin-gentle saltwater chlorination with natural stone terrace coping, multi-layer structural waterproofing, and underwater evening illumination.
          </p>
        </div>
        <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">36 sqm · Year-Round Shade</p>
          <h2 className="mt-2 font-serif text-xl font-bold text-white">Covered Poolside Terrace</h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
            Deep cantilevered eaves lined with warm timber soffits and recessed LED downlights create an outdoor dining and sunset lounge shielded from rain and midday sun.
          </p>
        </div>
        <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">456–678 sqm Land Plots</p>
          <h2 className="mt-2 font-serif text-xl font-bold text-white">Preserved Mature Gardens</h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
            Original tropical trees are woven into every plot’s perimeter alongside stone garden pathways and a covered two-car carport behind a perforated steel entry gate.
          </p>
        </div>
      </div>
    </SectionPageLayout>
  )
}
