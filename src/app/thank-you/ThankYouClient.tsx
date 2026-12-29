'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Props {
  whatsappNumber: string
  whatsappDisplay: string
  contactEmail: string
}

function defaultWhatsAppUrl(whatsappNumber: string, ref?: string | null, villa?: string, purpose?: string): string {
  const digits = (whatsappNumber || '66822458798').replace(/\D/g, '') || '66822458798'
  const parts = ['Sawasdee, I just submitted an enquiry on Indigo Maenam']
  if (ref) parts.push(`(Ref: ${ref})`)
  if (villa) parts.push(`for ${villa}`)
  if (purpose) parts.push(`— ${purpose}`)
  return `https://wa.me/${digits}?text=${encodeURIComponent(parts.join(' ') + '.')}`
}

export default function ThankYouClient({
  whatsappNumber,
  whatsappDisplay,
  contactEmail,
}: Props) {
  const [safeRef, setSafeRef] = useState<string | null>(null)
  const [waUrl, setWaUrl] = useState<string>(() => defaultWhatsAppUrl(whatsappNumber))

  useEffect(() => {
    let ref: string | null = null
    let villa = ''
    let purpose = ''
    let savedWa = ''

    try {
      const sp = new URLSearchParams(window.location.search)
      const qRef = (sp.get('ref') || '').trim()
      if (/^IM-[A-Z0-9]{4,16}$/i.test(qRef)) {
        ref = qRef.toUpperCase()
      }
    } catch {
      /* ignore URLSearchParams error */
    }

    try {
      const raw = sessionStorage.getItem('im_last_lead')
      if (raw) {
        const parsed = JSON.parse(raw) as {
          ref?: string
          villa?: string
          purpose?: string
          whatsappUrl?: string
          ts?: number
        }
        const fresh = !parsed.ts || Date.now() - parsed.ts < 30 * 60 * 1000
        if (fresh) {
          if (!ref && parsed.ref && /^IM-[A-Z0-9]{4,16}$/i.test(parsed.ref)) {
            ref = parsed.ref.toUpperCase()
          }
          villa = parsed.villa || ''
          purpose = parsed.purpose || ''
          savedWa = parsed.whatsappUrl || ''
        }
      }
    } catch {
      /* ignore sessionStorage error */
    }

    setSafeRef(ref)
    setWaUrl(savedWa || defaultWhatsAppUrl(whatsappNumber, ref, villa, purpose))
  }, [whatsappNumber])

  return (
    <div className="relative z-10 mx-auto w-full max-w-3xl">
      <div className="rounded-3xl border border-[#E3AF65]/25 bg-[#0D1938]/75 p-8 shadow-2xl backdrop-blur-md sm:p-12">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#E3AF65]/50 bg-[#E3AF65]/15 text-[#E3AF65]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#E3AF65]">
            Private Enquiry Confirmed · Maenam Soi 7, Koh Samui
          </p>

          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            Thank you. Your enquiry has been{' '}
            <em className="font-normal italic text-[#E3AF65]">received.</em>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-[#F6EFE2]/80 sm:text-base">
            A senior advisor from our bilingual Koh Samui team is reviewing your request and
            will respond within <strong className="font-medium text-white">24 hours</strong>{' '}
            via your preferred contact channel.
          </p>

          {safeRef && (
            <div className="mx-auto mt-7 inline-flex flex-col items-center rounded-2xl border border-[#E3AF65]/35 bg-[#0A0F23]/80 px-6 py-3.5">
              <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#F6EFE2]/55">
                Enquiry Reference
              </span>
              <span className="mt-1 font-mono text-lg font-semibold tracking-[0.18em] text-[#E3AF65]">
                {safeRef}
              </span>
            </div>
          )}

          <div className="mt-7">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0A0F23] shadow-lg transition-opacity hover:opacity-90"
            >
              Continue on WhatsApp Now ↗
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 border-t border-[#F6EFE2]/10 pt-8 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E3AF65]">
              01 · Private Dossier
            </p>
            <p className="mt-2 text-xs font-light leading-relaxed text-[#F6EFE2]/75">
              Receive full architectural floor plans, current plot availability across all 8
              villas, and ownership structure guidance.
            </p>
          </div>
          <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E3AF65]">
              02 · Tailored Consultation
            </p>
            <p className="mt-2 text-xs font-light leading-relaxed text-[#F6EFE2]/75">
              Speak directly with our Koh Samui specialists in English or Thai — no call
              centres or automated sequences.
            </p>
          </div>
          <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03] p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E3AF65]">
              03 · Showhouse Tour
            </p>
            <p className="mt-2 text-xs font-light leading-relaxed text-[#F6EFE2]/75">
              Arrange a private in-person viewing at Maenam Soi 7 or a live walkthrough video
              call from anywhere in the world.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[#F6EFE2]/10 bg-[#0A0F23]/60 p-5 text-center sm:flex sm:items-center sm:justify-between sm:text-left">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E3AF65]">
              Prefer Immediate Assistance?
            </p>
            <p className="mt-1 text-xs font-light text-[#F6EFE2]/75">
              Reach our Koh Samui sales desk directly on WhatsApp or email.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3 sm:mt-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25D366] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0A0F23] transition-opacity hover:opacity-90"
            >
              WhatsApp {whatsappDisplay}
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="rounded-full border border-[#F6EFE2]/25 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2] transition-colors hover:border-[#E3AF65] hover:text-[#E3AF65]"
            >
              {contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-[10px] font-semibold uppercase tracking-[0.22em]">
          <Link href="/" className="text-[#E3AF65] transition-opacity hover:opacity-80">
            ← Return to Villas
          </Link>
          <span className="text-[#F6EFE2]/25">·</span>
          <Link href="/showhouse" className="text-[#F6EFE2]/75 transition-colors hover:text-[#E3AF65]">
            Explore Showhouse Tour
          </Link>
          <span className="text-[#F6EFE2]/25">·</span>
          <Link href="/blog" className="text-[#F6EFE2]/75 transition-colors hover:text-[#E3AF65]">
            Read the Journal
          </Link>
        </div>
      </div>
    </div>
  )
}
