import type { Metadata } from 'next'
import Link from 'next/link'
import BlogHeader from '@/components/blog/BlogHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import { SITE_URL } from '@/lib/villas-data'

export const metadata: Metadata = {
  title: 'Cookie Policy · Indigo Maenam Koh Samui',
  description:
    'Details on strictly necessary, Google Analytics 4, and Google Ads / Meta advertising cookies used on Indigo Maenam with Google Consent Mode v2 controls.',
  alternates: { canonical: `${SITE_URL}/cookie-policy` },
  openGraph: {
    title: 'Cookie Policy · Indigo Maenam Koh Samui',
    description: 'How Indigo Maenam manages cookie consent under Thailand PDPA and EU/UK GDPR.',
    url: `${SITE_URL}/cookie-policy`,
    type: 'website',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Cookie Policy', item: `${SITE_URL}/cookie-policy` },
  ],
}

export default function CookiePolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0A0F23] text-[#F6EFE2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, '\\u003c') }}
      />
      <BlogHeader siteName="Indigo Maenam" />

      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/55">
          <Link href="/" className="hover:text-[#E3AF65]">Home</Link>
          <span className="mx-2">·</span>
          <span className="text-[#E3AF65]">Cookie Policy</span>
        </nav>

        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E3AF65]">
          Transparency &amp; Google Consent Mode v2
        </p>
        <h1 className="mt-3 font-serif text-3xl font-bold text-white sm:text-5xl">
          Cookie Policy
        </h1>

        <div className="mt-10 space-y-6 text-sm font-light leading-relaxed text-[#F6EFE2]/80">
          <section className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
            <h2 className="font-serif text-xl font-bold text-white">1. Strictly Necessary Storage</h2>
            <p className="mt-2">
              Essential first-party cookies and `localStorage` keys (`im_cookie_consent_v1`,
              `im_attribution_v1`, `im_consent`) store your consent preferences for 180 days,
              enable Google reCAPTCHA v3 bot defense, and preserve campaign referral codes (`gclid`
              / UTMs) between pages. These cannot be disabled without breaking core security and
              enquiry attribution.
            </p>
          </section>

          <section className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
            <h2 className="font-serif text-xl font-bold text-white">2. Analytics &amp; Performance</h2>
            <p className="mt-2">
              With your permission (`analytics_storage: granted`), Google Analytics 4 collects
              aggregated pageviews, scroll interactions, and virtual tour usage to help us improve
              villa presentation clarity. Default state before consent is `denied`.
            </p>
          </section>

          <section className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
            <h2 className="font-serif text-xl font-bold text-white">3. Marketing &amp; Advertising</h2>
            <p className="mt-2">
              With your permission (`ad_storage`, `ad_user_data`, `ad_personalization: granted`),
              Google Ads (Account `853-649-8370`) and Meta Pixel measure qualified villa enquiries
              and prevent showing irrelevant ads. Default state before consent is `denied`.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E3AF65]/25 bg-[#E3AF65]/5 p-6">
            <h2 className="font-serif text-xl font-bold text-white">4. Change or Withdraw Consent</h2>
            <p className="mt-2">
              You may change or withdraw your consent at any moment using the{' '}
              <strong>Cookie Settings</strong> button in the website footer below.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
