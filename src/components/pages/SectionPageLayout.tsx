import Link from 'next/link'
import BlogHeader from '@/components/blog/BlogHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import { SITE_URL } from '@/lib/villas-data'
import {
  buildSiteWhatsAppUrl,
  getGlobalSiteConfig,
  getMediaOverrideMap,
  getSectionPageOverrides,
  resolveMediaUrl,
} from '@/lib/site-data'

export interface SectionPageProps {
  slug: string
  breadcrumbLabel: string
  eyebrow: string
  title: string
  accentTitle?: string
  lead: string
  heroImage: string
  heroAlt: string
  primaryCtaLabel?: string
  primaryCtaHref?: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  jsonLd?: Record<string, unknown>
  children: React.ReactNode
}

export default async function SectionPageLayout({
  slug,
  breadcrumbLabel,
  eyebrow,
  title,
  accentTitle,
  lead,
  heroImage,
  heroAlt,
  primaryCtaLabel = 'Begin Private Enquiry',
  primaryCtaHref = '/enquire',
  secondaryCtaLabel = 'Explore All 8 Villas',
  secondaryCtaHref = '/masterplan',
  jsonLd,
  children,
}: SectionPageProps) {
  const [siteConfig, mediaMap, sectionOverride] = await Promise.all([
    getGlobalSiteConfig(),
    getMediaOverrideMap(),
    getSectionPageOverrides(slug),
  ])

  const effectiveEyebrow = sectionOverride.eyebrow || eyebrow
  const effectiveTitle = sectionOverride.title || title
  const effectiveAccentTitle = sectionOverride.accentTitle ?? accentTitle
  const effectiveLead = sectionOverride.lead || lead
  const effectiveHeroImage = resolveMediaUrl(sectionOverride.heroImage || heroImage, mediaMap)

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: breadcrumbLabel, item: `${SITE_URL}/${slug}` },
    ],
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0F23] text-[#F6EFE2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, '\\u003c'),
        }}
      />
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
      )}

      <BlogHeader siteName={siteConfig.siteName} />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[#F6EFE2]/10">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20">
            <div>
              <nav
                aria-label="Breadcrumb"
                className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/55"
              >
                <Link href="/" className="hover:text-[#E3AF65]">Home</Link>
                <span className="mx-2">·</span>
                <span className="text-[#E3AF65]">{breadcrumbLabel}</span>
              </nav>

              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E3AF65]">
                {effectiveEyebrow}
              </p>
              <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
                {effectiveTitle}{' '}
                {effectiveAccentTitle && (
                  <em className="font-normal italic text-[#E3AF65]">{effectiveAccentTitle}</em>
                )}
              </h1>
              <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-[#F6EFE2]/80">
                {effectiveLead}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={primaryCtaHref}
                  className="inline-flex min-h-[46px] items-center rounded-full bg-[#E3AF65] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D1938] transition-opacity hover:opacity-90"
                >
                  {primaryCtaLabel} →
                </Link>
                <Link
                  href={secondaryCtaHref}
                  className="inline-flex min-h-[46px] items-center rounded-full border border-[#F6EFE2]/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6EFE2] transition-colors hover:border-[#E3AF65] hover:text-[#E3AF65]"
                >
                  {secondaryCtaLabel}
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E3AF65]/25 bg-[#0D1938] shadow-2xl">
              <img
                src={effectiveHeroImage}
                alt={heroAlt}
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Body Content */}
        <section className="mx-auto max-w-6xl px-6 py-14 md:py-16">{children}</section>

        {/* Concierge CTA Strip */}
        <section className="border-t border-[#F6EFE2]/10 bg-[#0D1938]/60 py-12">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E3AF65]">
                {siteConfig.siteName} · {siteConfig.priceStarting}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-white">
                Arrange a Private Viewing or Request Full Dossier
              </h2>
              <p className="mt-1 text-xs text-[#F6EFE2]/70">
                Bilingual English &amp; Thai sales advisory · Zero CAM Fees · Maenam Soi 7, Koh Samui
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildSiteWhatsAppUrl(siteConfig.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center rounded-full bg-[#25D366] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0F23]"
              >
                WhatsApp {siteConfig.whatsappDisplay}
              </a>
              <Link
                href="/enquire"
                className="inline-flex min-h-[46px] items-center rounded-full bg-[#E3AF65] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D1938]"
              >
                6-Step Private Enquiry →
              </Link>
            </div>
          </div>
        </section>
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
