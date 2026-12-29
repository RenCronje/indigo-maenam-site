import type { Metadata } from 'next'
import SectionPageLayout from '@/components/pages/SectionPageLayout'
import { SITE_URL } from '@/lib/villas-data'

export const metadata: Metadata = {
  title: 'Build Specifications & Structural Quality · Indigo Maenam',
  description:
    'Reinforced concrete frame, red-brick masonry, galvanised steel trusses, double-layer thermal/acoustic insulation, powder-coated aluminum glazing, and deep-well water.',
  alternates: { canonical: `${SITE_URL}/specifications` },
}

const SPECS = [
  ['S·01 Structure', 'Reinforced concrete beam and column frame engineered for tropical seismic & weather resilience.'],
  ['S·02 Masonry', 'Solid double-layer red brick masonry walls for superior acoustic quiet and thermal stability.'],
  ['S·03 Roofing', 'Grade-A ceramic/metal roof system with heat-reflective coating and full waterproof membrane.'],
  ['S·04 Roof Trusses', 'Galvanised structural steel trusses with industrial anti-corrosion treatment.'],
  ['S·05 Insulation', 'Double-layer thermal and acoustic ceiling insulation keeping indoor air cooler year-round.'],
  ['S·06 Glazing', 'Powder-coated commercial aluminum frames with tempered safety glass across all apertures.'],
  ['S·07 Retractable Doors', 'Full-height multi-track sliding doors uniting living pavilion and master suite with the pool terrace.'],
  ['S·08 Flooring & Tiles', 'Large-format anti-slip ceramic and sculpted porcelain tiles across interiors, terraces, and ensuites.'],
  ['S·09 Electrical & Wiring', 'Concealed grounded conduit wiring with certified breakers and recessed architectural LED lighting.'],
  ['S·10 Plumbing', 'High-pressure fusion-welded PPR piping paired with stainless steel and chrome fixtures.'],
  ['S·11 Climate Control', 'Energy-efficient inverter split-type air conditioning concealed cleanly in every bedroom and pavilion.'],
  ['S·12 Water & Utilities', 'Private deep-well water system with high-capacity filtration pump plus direct PEA electricity tariff.'],
]

export default function SpecificationsPage() {
  return (
    <SectionPageLayout
      slug="specifications"
      breadcrumbLabel="Specifications"
      eyebrow="Scene 11 · Indigo Living Koh Samui"
      title="Built for"
      accentTitle="generations."
      lead="Developed by Indigo Living Koh Samui with transparent structural standards across all eight residences — verify every specification firsthand at the completed Plot 4 Showhouse."
      heroImage="/wp-content/uploads/2026/09/Indigo-1-7-1-scaled.jpeg"
      heroAlt="Indigo Maenam dusk architectural structural finish"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {SPECS.map(([title, desc]) => (
          <div key={title} className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-5">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#E3AF65]">{title}</h2>
            <p className="mt-2 text-sm font-light leading-relaxed text-[#F6EFE2]/80">{desc}</p>
          </div>
        ))}
      </div>
    </SectionPageLayout>
  )
}
