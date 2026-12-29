import type { Metadata } from 'next'
import BlogHeader from '@/components/blog/BlogHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import { getGlobalSiteConfig } from '@/lib/site-data'
import ThankYouClient from './ThankYouClient'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Enquiry Received · Indigo Maenam — Koh Samui Pool Villas',
  description:
    'Thank you for your private enquiry regarding Indigo Maenam luxury pool villas in Maenam Soi 7, Koh Samui.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
}

export default async function ThankYouPage() {
  const siteConfig = await getGlobalSiteConfig()

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0F23] text-[#F6EFE2]">
      <BlogHeader siteName={siteConfig.siteName} />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 18%, rgba(227, 175, 101, 0.14) 0%, rgba(13, 25, 56, 0.4) 45%, rgba(10, 15, 35, 0) 75%)',
          }}
        />
        <ThankYouClient
          whatsappNumber={siteConfig.whatsappNumber}
          whatsappDisplay={siteConfig.whatsappDisplay}
          contactEmail={siteConfig.contactEmail}
        />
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
