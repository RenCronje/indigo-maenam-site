import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BlogHeader from '@/components/blog/BlogHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import {
  getVillaBySlug,
  SITE_URL,
  VILLA_PLOTS,
} from '@/lib/villas-data'
import {
  buildSiteWhatsAppUrl,
  getDynamicVillaBySlug,
  getDynamicVillaPlots,
  getGlobalSiteConfig,
} from '@/lib/site-data'

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return VILLA_PLOTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const plot = getVillaBySlug(slug)
  if (!plot) return { title: 'Villa Not Found · Indigo Maenam' }

  const canonical = `${SITE_URL}/villas/${plot.slug}`
  return {
    title: `${plot.name} (${plot.landSqm} sqm Land · ${plot.builtSqm} sqm Built) · Indigo Maenam`,
    description: `${plot.summary} Starting from THB 15.99M on full Chanote title in Maenam Soi 7, Koh Samui.`,
    alternates: { canonical },
    openGraph: {
      title: `${plot.name} · Indigo Maenam Luxury Pool Villa, Koh Samui`,
      description: plot.tagline,
      url: canonical,
      type: 'website',
      images: [{ url: `${SITE_URL}${plot.heroImage}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${plot.name} · Indigo Maenam Koh Samui`,
      description: plot.tagline,
      images: [`${SITE_URL}${plot.heroImage}`],
    },
  }
}

export default async function VillaPlotPage({ params }: Params) {
  const { slug } = await params
  const [plot, allPlots, siteConfig] = await Promise.all([
    getDynamicVillaBySlug(slug),
    getDynamicVillaPlots(),
    getGlobalSiteConfig(),
  ])
  if (!plot) notFound()

  const adjacentPlots = plot.adjacentSlugs
    .map((s) => allPlots.find((p) => p.slug === s))
    .filter((v): v is NonNullable<typeof v> => Boolean(v))

  const listingLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['RealEstateListing', 'SingleFamilyResidence'],
        '@id': `${SITE_URL}/villas/${plot.slug}#listing`,
        name: `Indigo Maenam ${plot.name} — 3-Bedroom Pool Villa`,
        description: plot.summary,
        url: `${SITE_URL}/villas/${plot.slug}`,
        image: [`${SITE_URL}${plot.heroImage}`, `${SITE_URL}${plot.floorplanImage}`],
        numberOfBedrooms: plot.bedrooms,
        numberOfBathroomsTotal: 4,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: plot.builtSqm,
          unitCode: 'MTK',
          unitText: 'sqm',
        },
        lotSize: {
          '@type': 'QuantitativeValue',
          value: plot.landSqm,
          unitCode: 'MTK',
          unitText: 'sqm',
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Maenam Soi 7',
          addressLocality: 'Maenam, Koh Samui',
          addressRegion: 'Surat Thani',
          postalCode: '84330',
          addressCountry: 'TH',
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'THB',
          price: '15990000',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/villas/${plot.slug}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Masterplan', item: `${SITE_URL}/masterplan` },
          { '@type': 'ListItem', position: 3, name: plot.name, item: `${SITE_URL}/villas/${plot.slug}` },
        ],
      },
    ],
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0F23] text-[#F6EFE2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(listingLd).replace(/</g, '\\u003c'),
        }}
      />
      <BlogHeader siteName={siteConfig.siteName} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/55">
          <Link href="/" className="hover:text-[#E3AF65]">Home</Link>
          <span className="mx-2">·</span>
          <Link href="/masterplan" className="hover:text-[#E3AF65]">Masterplan</Link>
          <span className="mx-2">·</span>
          <span className="text-[#E3AF65]">{plot.name}</span>
        </nav>

        {/* Hero Row */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E3AF65] font-serif text-base font-bold text-[#0D1938]">
                {plot.num}
              </span>
              <span className="rounded-full border border-[#E3AF65]/40 bg-[#E3AF65]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
                {plot.status} · {plot.priceLabel}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
              {plot.name} ·{' '}
              <em className="font-normal italic text-[#E3AF65]">{plot.landSqm} sqm Land</em>
            </h1>
            <p className="mt-4 text-base font-light leading-relaxed text-[#F6EFE2]/80">
              {plot.summary}
            </p>

            {/* Key Spec Grid */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#F6EFE2]/10 bg-white/[0.04] p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">Land Plot</p>
                <p className="mt-1 font-serif text-xl font-bold text-white">{plot.landSqm} sqm</p>
                <p className="text-[11px] text-[#F6EFE2]/60">{plot.sqWah} sq.wah · Chanote</p>
              </div>
              <div className="rounded-xl border border-[#F6EFE2]/10 bg-white/[0.04] p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">Built Area</p>
                <p className="mt-1 font-serif text-xl font-bold text-white">{plot.builtSqm} sqm</p>
                <p className="text-[11px] text-[#F6EFE2]/60">{plot.outdoorSqm} sqm outdoor</p>
              </div>
              <div className="rounded-xl border border-[#F6EFE2]/10 bg-white/[0.04] p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">Layout</p>
                <p className="mt-1 font-serif text-xl font-bold text-white">{plot.bedrooms} Bedrooms</p>
                <p className="text-[11px] text-[#F6EFE2]/60">{plot.bathrooms}</p>
              </div>
              <div className="rounded-xl border border-[#F6EFE2]/10 bg-white/[0.04] p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">Swimming Pool</p>
                <p className="mt-1 font-serif text-xl font-bold text-white">{plot.poolSqm} sqm</p>
                <p className="text-[11px] text-[#F6EFE2]/60">Saltwater pool</p>
              </div>
              <div className="rounded-xl border border-[#F6EFE2]/10 bg-white/[0.04] p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">Pool Terrace</p>
                <p className="mt-1 font-serif text-xl font-bold text-white">{plot.terraceSqm} sqm</p>
                <p className="text-[11px] text-[#F6EFE2]/60">Shaded entertaining</p>
              </div>
              <div className="rounded-xl border border-[#F6EFE2]/10 bg-white/[0.04] p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">Estate Fees</p>
                <p className="mt-1 font-serif text-xl font-bold text-white">Zero CAM</p>
                <p className="text-[11px] text-[#F6EFE2]/60">Deep-well water + PEA</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/enquire?plot=${encodeURIComponent(plot.name)}`}
                className="inline-flex min-h-[48px] items-center rounded-full bg-[#E3AF65] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0D1938] transition-opacity hover:opacity-90"
              >
                Enquire About {plot.name} →
              </Link>
              <a
                href={buildSiteWhatsAppUrl(siteConfig.whatsappNumber, plot.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center rounded-full bg-[#25D366] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0A0F23]"
              >
                WhatsApp ({siteConfig.whatsappDisplay})
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E3AF65]/25 bg-[#0D1938] p-3">
            <img
              src={plot.heroImage}
              alt={`${plot.name} Indigo Maenam Koh Samui`}
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
          </div>
        </div>

        {/* Architectural Floor Plan + Room Schedule */}
        <section className="mt-14 grid gap-8 rounded-3xl border border-[#F6EFE2]/10 bg-[#0D1938]/80 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E3AF65]">
              Architectural Plan
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-white">
              {plot.name} Individual Floor Plan
            </h2>
            <div className="mt-4 overflow-hidden rounded-2xl bg-white p-3">
              <img
                src={plot.floorplanImage}
                alt={`${plot.name} individual architectural floor plan`}
                className="w-full object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E3AF65]">
                Included Room Schedule &amp; Highlights
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                Complete Room Breakdown
              </h2>
              <ol className="mt-4 grid grid-cols-1 gap-1.5 text-xs text-[#F6EFE2]/80 sm:grid-cols-2">
                {plot.roomSchedule.map((room, i) => (
                  <li key={room} className="rounded-lg bg-white/[0.04] px-3 py-2">
                    <span className="mr-2 font-mono font-bold text-[#E3AF65]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {room}
                  </li>
                ))}
              </ol>

              <ul className="mt-6 space-y-2 border-t border-[#F6EFE2]/10 pt-5 text-xs leading-relaxed text-[#F6EFE2]/80">
                {plot.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-[#E3AF65]">◆</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Gallery Preview */}
        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E3AF65]">
                Finish Standard · Showhouse Reference
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                Interior &amp; Poolside Craftsmanship
              </h2>
            </div>
            <Link href="/gallery" className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E3AF65] hover:underline">
              Full Gallery →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plot.galleryImages.map((g) => (
              <div key={g.src} className="overflow-hidden rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03]">
                <img src={g.src} alt={g.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* Compare Adjacent Plots */}
        <section className="mt-14 border-t border-[#F6EFE2]/10 pt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E3AF65]">
                Compare Adjacent Plots
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                Neighboring Residences in Indigo Maenam
              </h2>
            </div>
            <Link href="/masterplan" className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E3AF65] hover:underline">
              All 8 Plots →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {adjacentPlots.map((adj) => (
              <Link
                key={adj.slug}
                href={`/villas/${adj.slug}`}
                className="group rounded-2xl border border-[#F6EFE2]/15 bg-white/[0.03] p-5 transition-colors hover:border-[#E3AF65]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg font-bold text-white">{adj.name}</span>
                  <span className="text-xs font-semibold text-[#E3AF65]">{adj.landSqm} sqm</span>
                </div>
                <p className="mt-2 text-xs text-[#F6EFE2]/70">
                  {adj.builtSqm} sqm Built · {adj.sqWah} sq.wah · {adj.status}
                </p>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E3AF65] group-hover:underline">
                  Compare {adj.name} →
                </p>
              </Link>
            ))}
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
