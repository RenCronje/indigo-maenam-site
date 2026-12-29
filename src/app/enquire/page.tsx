import type { Metadata } from 'next'
import Link from 'next/link'
import BlogHeader from '@/components/blog/BlogHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import { SITE_URL } from '@/lib/villas-data'
import {
  buildSiteWhatsAppUrl,
  getDynamicVillaPlots,
  getGlobalSiteConfig,
  getSectionPageOverrides,
} from '@/lib/site-data'
import EnquireFormClient from './EnquireFormClient'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Private Enquiry & Viewing Booking · Indigo Maenam Koh Samui',
  description:
    'Request floorplans, investment yield dossier, or book a private in-person / video tour of Indigo Maenam pool villas in Maenam Soi 7, Koh Samui.',
  alternates: { canonical: `${SITE_URL}/enquire` },
  openGraph: {
    title: 'Private Enquiry · Indigo Maenam Koh Samui Pool Villas',
    description: 'Speak directly with our bilingual English & Thai advisory desk.',
    url: `${SITE_URL}/enquire`,
    images: [{ url: `${SITE_URL}/wp-content/uploads/2026/09/Indigo-4-8.jpg` }],
  },
}

export default async function EnquirePage() {
  const [siteConfig, sectionOverride, plots] = await Promise.all([
    getGlobalSiteConfig(),
    getSectionPageOverrides('enquire'),
    getDynamicVillaPlots(),
  ])

  const eyebrow = sectionOverride.eyebrow || 'Bilingual Sales Desk · Maenam Soi 7'
  const title = sectionOverride.title || 'Speak with our'
  const accentTitle = sectionOverride.accentTitle ?? 'Samui team.'
  const leadCopy =
    sectionOverride.lead ||
    'Complete the 6-step private consultation form to receive plot-specific availability, architectural floor plans, and tailored Freehold or Leasehold guidance within 24 hours.'

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0F23] text-[#F6EFE2]">
      <BlogHeader siteName={siteConfig.siteName} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/55">
          <Link href="/" className="hover:text-[#E3AF65]">Home</Link>
          <span className="mx-2">·</span>
          <span className="text-[#E3AF65]">Private Enquiry</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E3AF65]">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
              {title}{' '}
              {accentTitle && (
                <em className="font-normal italic text-[#E3AF65]">{accentTitle}</em>
              )}
            </h1>
            <p className="mt-4 text-sm font-light leading-relaxed text-[#F6EFE2]/80">
              {leadCopy}
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
                  Direct WhatsApp Concierge
                </p>
                <a
                  href={buildSiteWhatsAppUrl(siteConfig.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-base font-semibold text-white hover:text-[#E3AF65]"
                >
                  {siteConfig.whatsappDisplay} →
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
                  Email Advisory
                </p>
                <a href={`mailto:${siteConfig.contactEmail}`} className="mt-1 inline-block text-sm text-[#F6EFE2]/85 hover:text-[#E3AF65]">
                  {siteConfig.contactEmail}
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
                  Price Guide &amp; Ownership
                </p>
                <p className="mt-1 text-xs text-[#F6EFE2]/70">
                  {siteConfig.priceStarting} · Zero CAM Fees · Chanote Land Title
                </p>
              </div>
            </div>
          </div>

          <EnquireFormClient plots={plots} />
        </div>
      </main>

      <SiteFooter
        siteName={siteConfig.siteName}
        whatsappNumber={siteConfig.whatsappNumber}
        whatsappDisplay={siteConfig.whatsappDisplay}
        contactEmail={siteConfig.contactEmail}
        priceStarting={siteConfig.priceStarting}
      />
    </div>
  )
}
