import type { Metadata } from 'next'
import Link from 'next/link'
import BlogHeader from '@/components/blog/BlogHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import { SITE_URL, WHATSAPP_DISPLAY } from '@/lib/villas-data'

export const metadata: Metadata = {
  title: 'Privacy Policy · Indigo Maenam Koh Samui (PDPA & GDPR)',
  description:
    'How Indigo Living Koh Samui collects, secures, and processes personal enquiry data under the Thailand Personal Data Protection Act (PDPA B.E. 2562) and EU/UK GDPR.',
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  openGraph: {
    title: 'Privacy Policy · Indigo Maenam Koh Samui',
    description:
      'Thailand PDPA & EU/UK GDPR privacy notice for Indigo Maenam private pool villas in Koh Samui.',
    url: `${SITE_URL}/privacy-policy`,
    type: 'website',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy-policy` },
  ],
}

export default function PrivacyPolicyPage() {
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
          <span className="text-[#E3AF65]">Privacy Policy</span>
        </nav>

        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E3AF65]">
          Legal &amp; Data Protection · PDPA B.E. 2562 &amp; GDPR
        </p>
        <h1 className="mt-3 font-serif text-3xl font-bold text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#F6EFE2]/55">
          Last Updated: December 2026 · Data Controller: Indigo Living Koh Samui
        </p>

        <div className="mt-10 space-y-8 text-sm font-light leading-relaxed text-[#F6EFE2]/80">
          <section className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
            <h2 className="font-serif text-xl font-bold text-white">1. Data Controller &amp; Contact</h2>
            <p className="mt-3">
              <strong>Indigo Living Koh Samui</strong> (&ldquo;Indigo Maenam&rdquo;, &ldquo;we&rdquo;,
              &ldquo;our&rdquo;) operates <strong>https://www.indigomaenam.com</strong> from Maenam
              Soi 7, Koh Samui, Surat Thani 84330, Thailand. For all privacy, PDPA, or GDPR
              requests, contact our Data Protection Desk at{' '}
              <a href="mailto:info@indigomaenam.com" className="text-[#E3AF65] underline">
                info@indigomaenam.com
              </a>{' '}
              or WhatsApp / Telephone at <strong>{WHATSAPP_DISPLAY}</strong>.
            </p>
          </section>

          <section className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
            <h2 className="font-serif text-xl font-bold text-white">2. Information We Collect</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Private Enquiry Details:</strong> Full name, email address, E.164 mobile /
                WhatsApp number, acquisition purpose, indicative budget bracket, ownership structure
                preference, target timeline, and preferred contact channel.
              </li>
              <li>
                <strong>Attribution &amp; Security Data:</strong> Google Click ID (`gclid`), Meta
                Click ID (`fbclid`), UTM campaign parameters, and Google reCAPTCHA v3 fraud-prevention
                scores used strictly to protect our forms from automated spam and measure ad efficiency.
              </li>
              <li>
                <strong>Optional Analytics &amp; Marketing Data:</strong> Collected solely after you
                grant explicit consent through our Cookie Consent banner (Google Consent Mode v2).
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
            <h2 className="font-serif text-xl font-bold text-white">3. Lawful Bases &amp; Purpose</h2>
            <p className="mt-3">
              Under Thailand PDPA (Sections 24 &amp; 26) and EU/UK GDPR (Article 6), we process your
              enquiry data based on: (a) <strong>Pre-contractual steps</strong> taken at your request
              when requesting villa availability, floor plans, or a viewing; (b) <strong>Explicit
              consent</strong> for optional analytics and advertising cookies; and (c) <strong>Legitimate
              interests</strong> to secure the website against spam and automated abuse.
            </p>
          </section>

          <section className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
            <h2 className="font-serif text-xl font-bold text-white">
              4. Google Ads Enhanced Conversions &amp; Cross-Border Transfers
            </h2>
            <p className="mt-3">
              When marketing consent is granted and a qualified enquiry (THB 15.99M+) is submitted,
              first-party email and phone values may be cryptographically hashed (SHA-256) and
              transmitted to Google Ads (Account `853-649-8370`) via Google Consent Mode v2 and
              Enhanced Conversions. Cloud infrastructure and database hosting operate on encrypted
              enterprise servers (Vercel &amp; PostgreSQL) with strict access controls and TLS
              encryption.
            </p>
          </section>

          <section className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-6">
            <h2 className="font-serif text-xl font-bold text-white">5. Retention &amp; Your Rights</h2>
            <p className="mt-3">
              Enquiry records are retained only as long as necessary to support your property purchase
              consultation or comply with Thai statutory obligations (maximum 36 months for inactive
              enquiries). Under PDPA and GDPR, you have the right to request access, correction,
              deletion, restriction, portability, or withdrawal of consent at any time by emailing{' '}
              <a href="mailto:info@indigomaenam.com" className="text-[#E3AF65] underline">
                info@indigomaenam.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
