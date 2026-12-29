import type { Metadata } from 'next'
import SectionPageLayout from '@/components/pages/SectionPageLayout'
import { SITE_URL } from '@/lib/villas-data'

export const metadata: Metadata = {
  title: 'Ownership, Freehold & Leasehold Guide · Indigo Maenam Koh Samui',
  description:
    'Understand Freehold (Thai Company) vs. Registered 30-Year Leasehold, Chanote land titles, 4-step payment milestones, and Zero CAM fees at Indigo Maenam.',
  alternates: { canonical: `${SITE_URL}/ownership` },
}

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Can international buyers purchase Freehold or Leasehold at Indigo Maenam?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Foreign buyers can acquire via Freehold through a registered Thai limited company (land + villa) or via a 30-year registered Leasehold with contractual renewal terms alongside outright villa structure ownership.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are there monthly Common Area Maintenance (CAM) fees?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Indigo Maenam features Zero Common Area Maintenance (CAM) fees, private deep-well water supply, and direct PEA government electricity billing.',
      },
    },
  ],
}

export default function OwnershipPage() {
  return (
    <SectionPageLayout
      slug="ownership"
      breadcrumbLabel="Ownership & Payment"
      eyebrow="Legal Clarity & Milestones"
      title="Freehold or leasehold,"
      accentTitle="handled cleanly."
      lead="Both Thai nationals and international buyers can purchase with confidence on full Chanote title deeds (Nor Sor 4 Jor), guided step-by-step by our bilingual English & Thai legal advisory team."
      heroImage="/wp-content/uploads/2026/09/Indigo-4-8.jpg"
      heroAlt="Indigo Maenam villa exterior twilight"
      jsonLd={faqLd}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E3AF65]/25 bg-white/[0.03] p-7">
          <span className="rounded-full bg-[#E3AF65] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0D1938]">
            Option 01 · Freehold
          </span>
          <h2 className="mt-4 font-serif text-2xl font-bold text-white">
            Freehold (Thai National or Thai Company)
          </h2>
          <p className="mt-3 text-sm font-light leading-relaxed text-[#F6EFE2]/80">
            Outright Chanote land and villa ownership. For international buyers, our partner legal
            counsel manages compliant Thai company incorporation, share structure, and Land
            Department registration within 30–45 days.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E3AF65]/25 bg-white/[0.03] p-7">
          <span className="rounded-full bg-[#E3AF65] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0D1938]">
            Option 02 · Leasehold
          </span>
          <h2 className="mt-4 font-serif text-2xl font-bold text-white">
            Registered 30-Year Leasehold
          </h2>
          <p className="mt-3 text-sm font-light leading-relaxed text-[#F6EFE2]/80">
            Direct personal lease registered on the Chanote title deed at the Koh Samui Land Office
            with contractual renewal terms, paired with outright personal ownership of the villa
            structure itself.
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-[#F6EFE2]/10 bg-[#0D1938] p-7">
        <h2 className="font-serif text-2xl font-bold text-white">
          4-Step Purchase Process &amp; Payment Milestones
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {[
            ['01 · Reservation', 'Select Plots 1–8 and secure availability with a reservation deposit.'],
            ['02 · Bilingual SPA', 'Review English & Thai contracts and title due diligence with independent legal counsel.'],
            ['03 · Staged Milestones', 'Clear construction-linked or handover stage payments verified with photo/site sign-off.'],
            ['04 · Key Handover', 'Land Office title/lease registration, utilities setup, and Zero CAM Fee independent ownership.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-[#F6EFE2]/10 bg-white/[0.03] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E3AF65]">{t}</p>
              <p className="mt-2 text-xs font-light leading-relaxed text-[#F6EFE2]/75">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionPageLayout>
  )
}
