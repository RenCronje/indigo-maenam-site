'use client'

import Link from 'next/link'
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/lib/villas-data'
import { buildSiteWhatsAppUrl } from '@/lib/site-data'
import { pushDataLayerEvent } from '@/lib/attribution'

export default function SiteFooter({
  siteName = 'Indigo Maenam',
  whatsappNumber = WHATSAPP_NUMBER,
  whatsappDisplay = WHATSAPP_DISPLAY,
  contactEmail = 'info@indigomaenam.com',
  priceStarting = 'Starting from THB 15.99M',
}: {
  siteName?: string
  whatsappNumber?: string
  whatsappDisplay?: string
  contactEmail?: string
  priceStarting?: string
}) {
  const openCookieSettings = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('im:open-cookie-settings'))
    }
  }

  return (
    <footer className="mt-auto border-t border-[#F6EFE2]/10 bg-[#080d22] text-[#F6EFE2]">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-24 md:py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="inline-block" aria-label={siteName}>
              <img
                src="/wp-content/uploads/2026/09/White-Indigo-500-x-250-px-1024x614.png"
                alt={siteName}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-xs font-light leading-relaxed text-[#F6EFE2]/65">
              Eight exclusive 3-bedroom private pool villas in Maenam Soi 7, Koh Samui, Thailand.
              Developed by Indigo Living Koh Samui.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">
              The Residence
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#F6EFE2]/75">
              <li><Link href="/showhouse" className="hover:text-[#E3AF65]">Completed Showhouse</Link></li>
              <li><Link href="/interior" className="hover:text-[#E3AF65]">Interior &amp; Finishes</Link></li>
              <li><Link href="/exterior" className="hover:text-[#E3AF65]">26 sqm Pool &amp; Terrace</Link></li>
              <li><Link href="/masterplan" className="hover:text-[#E3AF65]">8-Plot Masterplan</Link></li>
              <li><Link href="/gallery" className="hover:text-[#E3AF65]">53-Photo Gallery</Link></li>
              <li><Link href="/specifications" className="hover:text-[#E3AF65]">Build Specifications</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">
              Ownership &amp; Investment
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#F6EFE2]/75">
              <li><Link href="/location" className="hover:text-[#E3AF65]">Maenam Soi 7 Location</Link></li>
              <li><Link href="/ownership" className="hover:text-[#E3AF65]">Freehold &amp; Leasehold</Link></li>
              <li><Link href="/investment" className="hover:text-[#E3AF65]">Rental Yield &amp; Zero CAM</Link></li>
              <li><Link href="/international-buyers" className="hover:text-[#E3AF65]">International Buyers</Link></li>
              <li><Link href="/blog" className="hover:text-[#E3AF65]">Journal</Link></li>
              <li><Link href="/enquire" className="text-[#E3AF65] hover:underline">Private Enquiry</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">
              Direct Concierge
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#F6EFE2]/75">
              <li>
                <a
                  href={buildSiteWhatsAppUrl(whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => pushDataLayerEvent('whatsapp_click', { location: 'footer' })}
                  className="text-[#E3AF65] hover:underline"
                >
                  WhatsApp {whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactEmail}`} className="hover:text-[#E3AF65]">
                  {contactEmail}
                </a>
              </li>
              <li className="text-[#F6EFE2]/55">Maenam Soi 7, Koh Samui 84330</li>
              <li className="pt-2 flex flex-wrap gap-3 text-[11px]">
                <Link href="/privacy-policy" className="text-[#F6EFE2]/60 hover:text-[#E3AF65]">
                  Privacy Policy
                </Link>
                <span className="text-[#F6EFE2]/25">·</span>
                <Link href="/cookie-policy" className="text-[#F6EFE2]/60 hover:text-[#E3AF65]">
                  Cookie Policy
                </Link>
                <span className="text-[#F6EFE2]/25">·</span>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="text-[#F6EFE2]/60 underline hover:text-[#E3AF65]"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#F6EFE2]/10 pt-6 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/45">
            © {new Date().getFullYear()} {siteName} · Indigo Living Koh Samui · {priceStarting}
          </p>
        </div>
      </div>
    </footer>
  )
}
