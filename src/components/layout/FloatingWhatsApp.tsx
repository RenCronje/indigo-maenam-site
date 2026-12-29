'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { VILLA_PLOTS, WHATSAPP_NUMBER } from '@/lib/villas-data'
import { buildSiteWhatsAppUrl } from '@/lib/site-data'
import { pushDataLayerEvent } from '@/lib/attribution'
import { getStoredConsent } from '@/components/compliance/CookieConsent'

const HIDDEN_PREFIXES = ['/admin', '/agent-sales']

export default function FloatingWhatsApp({
  whatsappNumber = WHATSAPP_NUMBER,
}: {
  whatsappNumber?: string
}) {
  const pathname = usePathname()
  const [bannerOpen, setBannerOpen] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const sync = () => setBannerOpen(!getStoredConsent())
    const timer = window.setTimeout(sync, 0)
    window.addEventListener('im:consent-updated', sync)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('im:consent-updated', sync)
    }
  }, [pathname])

  if (!pathname || HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
    return null
  }

  let plotName: string | undefined
  const m = /^\/villas\/(plot-\d+)$/.exec(pathname)
  if (m) {
    const plot = VILLA_PLOTS.find((p) => p.slug === m[1])
    if (plot) plotName = plot.name
  }

  const isHome = pathname === '/'
  const bottomPos = isHome
    ? bannerOpen
      ? 'bottom-[176px] sm:bottom-28'
      : 'bottom-[156px] md:bottom-20'
    : bannerOpen
      ? 'bottom-28 sm:bottom-24'
      : 'bottom-5'

  return (
    <a
      href={buildSiteWhatsAppUrl(whatsappNumber, plotName)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Indigo Maenam Concierge"
      onClick={() =>
        pushDataLayerEvent('whatsapp_click', {
          location: 'floating_button',
          page_path: pathname,
          ...(plotName ? { plot: plotName } : {}),
        })
      }
      className={`fixed right-4 z-[90] flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#E3AF65]/50 bg-[#0A0F23]/95 px-4 py-2.5 text-xs font-semibold text-[#F6EFE2] shadow-xl backdrop-blur-md transition-all hover:border-[#E3AF65] hover:bg-[#0D1938] sm:right-6 ${bottomPos}`}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>
      </span>
      <span className="hidden tracking-[0.12em] uppercase text-[10px] sm:inline">
        WhatsApp Concierge
      </span>
    </a>
  )
}
