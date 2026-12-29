'use client'

import { useState } from 'react'
import Link from 'next/link'
import { VILLA_PLOTS, type VillaPlot } from '@/lib/villas-data'
import { getStoredAttribution, pushDataLayerEvent } from '@/lib/attribution'

const PURPOSES = [
  'Investment / Rental Yield',
  'Holiday Home / Regional Base',
  'Full-Time Relocation / Retirement',
] as const

const BUDGETS = [
  'THB 15.99M – 19.2M (Indigo Range)',
  'THB 20M+',
  'Exploring options under THB 15M',
] as const

const OWNERSHIPS = [
  'Freehold (Thai National / Thai Co.)',
  'Registered 30-Year Leasehold',
  'Undecided — Need Bilingual Legal Guidance',
] as const

const TIMELINES = [
  'Ready Now (0–3 Months)',
  'Planning Ahead (3–6 Months)',
  'Early Research (6+ Months)',
] as const

const NEXT_STEPS = [
  'Private In-Person Show Villa Viewing',
  'Live 1-on-1 Video Walkthrough',
  'Send Floorplans & Investment Dossier First',
] as const

const CHANNELS = ['WhatsApp', 'LINE', 'Email', 'Phone'] as const

const COUNTRY_CODES = [
  { code: '+66', label: 'Thailand (+66)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+852', label: 'Hong Kong (+852)' },
  { code: '+44', label: 'United Kingdom (+44)' },
  { code: '+1', label: 'United States / Canada (+1)' },
  { code: '+61', label: 'Australia (+61)' },
  { code: '+49', label: 'Germany (+49)' },
  { code: '+33', label: 'France (+33)' },
  { code: '+41', label: 'Switzerland (+41)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+81', label: 'Japan (+81)' },
  { code: '+82', label: 'South Korea (+82)' },
]

function normalizeE164(countryCode: string, rawPhone: string): string {
  const cleaned = rawPhone.trim()
  if (cleaned.startsWith('+')) {
    return '+' + cleaned.slice(1).replace(/\D/g, '')
  }
  const ccDigits = countryCode.replace(/\D/g, '')
  let numDigits = cleaned.replace(/\D/g, '')
  if (numDigits.startsWith('0')) {
    numDigits = numDigits.slice(1)
  }
  return `+${ccDigits}${numDigits}`
}

export default function HnwiLeadForm({
  defaultPlot = '',
  defaultPurpose = '',
  defaultStepLabel = '',
  plots = VILLA_PLOTS,
}: {
  defaultPlot?: string
  defaultPurpose?: string
  defaultStepLabel?: string
  plots?: VillaPlot[]
}) {
  const [step, setStep] = useState(1)
  const [purpose, setPurpose] = useState(defaultPurpose || '')
  const [budget, setBudget] = useState('')
  const [ownership, setOwnership] = useState('')
  const [timeline, setTimeline] = useState('')
  const [nextStep, setNextStep] = useState(
    defaultStepLabel === 'dossier' ? 'Send Floorplans & Investment Dossier First' : ''
  )
  const [selectedPlot, setSelectedPlot] = useState(defaultPlot)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [countryCode, setCountryCode] = useState('+66')
  const [mobile, setMobile] = useState('')
  const [channel, setChannel] = useState<string>('WhatsApp')
  const [consent, setConsent] = useState(false)
  const [websiteUrl, setWebsiteUrl] = useState('') // honeypot

  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const recaptchaSiteKey = (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '').trim()

  const handleSelect = (setter: (v: string) => void, val: string, nextStepNum: number) => {
    setter(val)
    setError('')
    setStep(nextStepNum)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!fullName.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    const e164Phone = normalizeE164(countryCode, mobile)
    if (e164Phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid mobile or WhatsApp number.')
      return
    }
    if (!consent) {
      setError('Please accept the PDPA / GDPR Privacy Policy notice to continue.')
      return
    }

    setSubmitting(true)
    try {
      let recaptchaToken = ''
      if (recaptchaSiteKey && typeof window !== 'undefined') {
        const w = window as unknown as {
          grecaptcha?: {
            ready: (cb: () => void) => void
            execute: (key: string, opts: { action: string }) => Promise<string>
          }
        }
        if (w.grecaptcha) {
          recaptchaToken = await new Promise<string>((resolve) => {
            try {
              w.grecaptcha!.ready(() => {
                w.grecaptcha!.execute(recaptchaSiteKey, { action: 'lead_submit' }).then(resolve).catch(() => resolve(''))
              })
            } catch {
              resolve('')
            }
          })
        }
      }

      const attr = getStoredAttribution()
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: e164Phone,
          profile: purpose || PURPOSES[0],
          budget: budget || BUDGETS[0],
          ownership: ownership || OWNERSHIPS[2],
          timeline: timeline || TIMELINES[1],
          nextStep: nextStep || NEXT_STEPS[2],
          villa: selectedPlot || 'General Collection (8 Villas)',
          contact: channel,
          website_url: websiteUrl,
          recaptchaToken,
          ...attr,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        ref?: string
        eventId?: string
        leadTier?: string
        whatsappUrl?: string
        isQualified15mPlus?: boolean
        error?: string
      }

      if (!res.ok || !data.ok || !data.ref) {
        setError(data.error || 'Could not submit your enquiry. Please try again or use WhatsApp.')
        return
      }

      // Persist conversion context in sessionStorage so /thank-you can enrich Enhanced Conversions
      // and pre-fill the personalized WhatsApp handoff link.
      try {
        sessionStorage.setItem(
          'im_last_lead',
          JSON.stringify({
            ref: data.ref,
            email: email.trim(),
            phone: e164Phone,
            villa: selectedPlot || 'General Collection (8 Villas)',
            purpose: purpose || PURPOSES[0],
            budget: budget || BUDGETS[0],
            whatsappUrl: data.whatsappUrl || '',
            isQualified15mPlus: true,
            ts: Date.now(),
          })
        )
      } catch {
        /* ignore sessionStorage error */
      }

      if (channel === 'LINE') {
        pushDataLayerEvent('line_click', { context: 'enquiry_preference' })
      }
      if (nextStep.toLowerCase().includes('dossier')) {
        pushDataLayerEvent('brochure_download', { plot: selectedPlot || 'collection' })
      }

      // Full page navigation so /thank-you?ref=... loads cleanly and fires Google Ads conversion
      window.location.assign('/thank-you?ref=' + encodeURIComponent(data.ref))
      return
    } catch {
      setError('Network error while sending your enquiry. Please continue via WhatsApp below.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="rounded-3xl border border-[#E3AF65]/25 bg-[#0D1938]/85 p-5 shadow-2xl backdrop-blur-md sm:p-8">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E3AF65]">
          <span>Step 0{step} of 06</span>
          <span className="text-[#F6EFE2]/60">{Math.round((step / 6) * 100)}% Complete</span>
        </div>
        <div className="mt-2.5 grid grid-cols-6 gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => n < step && setStep(n)}
              aria-label={`Step ${n}`}
              className={`h-1.5 rounded-full transition-colors ${
                n <= step ? 'bg-[#E3AF65]' : 'bg-[#F6EFE2]/15'
              } ${n < step ? 'cursor-pointer' : 'cursor-default'}`}
            />
          ))}
        </div>
      </div>

      {/* Step 1: Acquisition Purpose */}
      {step === 1 && (
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">
            What is your primary acquisition purpose?
          </h3>
          <p className="mt-1 text-xs text-[#F6EFE2]/65">
            Select an option below to tailor your dossier &amp; advisory session.
          </p>
          <div className="mt-5 grid gap-3">
            {PURPOSES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleSelect(setPurpose, p, 2)}
                className={`flex min-h-[54px] items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all ${
                  purpose === p
                    ? 'border-[#E3AF65] bg-[#E3AF65]/15 text-white'
                    : 'border-[#F6EFE2]/15 bg-white/[0.04] text-[#F6EFE2]/90 hover:border-[#E3AF65]/60 hover:bg-[#E3AF65]/10'
                }`}
              >
                <span>{p}</span>
                <span className="text-[#E3AF65]">→</span>
              </button>
            ))}
          </div>
          <div className="mt-5">
            <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
              Specific Plot Interest (Optional)
            </label>
            <select
              value={selectedPlot}
              onChange={(e) => setSelectedPlot(e.target.value)}
              className="mt-2 min-h-[46px] w-full rounded-xl border border-[#F6EFE2]/15 bg-[#0A0F23] px-4 py-3 text-sm text-white outline-none focus:border-[#E3AF65]"
            >
              <option value="">Any Available Plot (Plots 1–8)</option>
              {plots.map((v) => (
                <option key={v.slug} value={v.name}>
                  {v.name} · {v.landSqm} sqm Land · {v.builtSqm} sqm Built ({v.status})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Step 2: Budget Alignment */}
      {step === 2 && (
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">
            What is your target budget alignment?
          </h3>
          <p className="mt-1 text-xs text-[#F6EFE2]/65">
            Indigo Maenam 3-bedroom pool villas start from THB 15.99M.
          </p>
          <div className="mt-5 grid gap-3">
            {BUDGETS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => handleSelect(setBudget, b, 3)}
                className={`flex min-h-[54px] items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all ${
                  budget === b
                    ? 'border-[#E3AF65] bg-[#E3AF65]/15 text-white'
                    : 'border-[#F6EFE2]/15 bg-white/[0.04] text-[#F6EFE2]/90 hover:border-[#E3AF65]/60 hover:bg-[#E3AF65]/10'
                }`}
              >
                <span>{b}</span>
                <span className="text-[#E3AF65]">→</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/60 hover:text-[#E3AF65]"
          >
            ← Back to Step 01
          </button>
        </div>
      )}

      {/* Step 3: Ownership Preference */}
      {step === 3 && (
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">
            Preferred Thai property ownership pathway?
          </h3>
          <p className="mt-1 text-xs text-[#F6EFE2]/65">
            Both structures are supported with full bilingual legal documentation.
          </p>
          <div className="mt-5 grid gap-3">
            {OWNERSHIPS.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => handleSelect(setOwnership, o, 4)}
                className={`flex min-h-[54px] items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all ${
                  ownership === o
                    ? 'border-[#E3AF65] bg-[#E3AF65]/15 text-white'
                    : 'border-[#F6EFE2]/15 bg-white/[0.04] text-[#F6EFE2]/90 hover:border-[#E3AF65]/60 hover:bg-[#E3AF65]/10'
                }`}
              >
                <span>{o}</span>
                <span className="text-[#E3AF65]">→</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/60 hover:text-[#E3AF65]"
          >
            ← Back to Step 02
          </button>
        </div>
      )}

      {/* Step 4: Target Timeline */}
      {step === 4 && (
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">
            When are you planning to acquire?
          </h3>
          <div className="mt-5 grid gap-3">
            {TIMELINES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleSelect(setTimeline, t, 5)}
                className={`flex min-h-[54px] items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all ${
                  timeline === t
                    ? 'border-[#E3AF65] bg-[#E3AF65]/15 text-white'
                    : 'border-[#F6EFE2]/15 bg-white/[0.04] text-[#F6EFE2]/90 hover:border-[#E3AF65]/60 hover:bg-[#E3AF65]/10'
                }`}
              >
                <span>{t}</span>
                <span className="text-[#E3AF65]">→</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(3)}
            className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/60 hover:text-[#E3AF65]"
          >
            ← Back to Step 03
          </button>
        </div>
      )}

      {/* Step 5: Preferred Next Step */}
      {step === 5 && (
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">
            How would you like to proceed?
          </h3>
          <div className="mt-5 grid gap-3">
            {NEXT_STEPS.map((ns) => (
              <button
                key={ns}
                type="button"
                onClick={() => handleSelect(setNextStep, ns, 6)}
                className={`flex min-h-[54px] items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all ${
                  nextStep === ns
                    ? 'border-[#E3AF65] bg-[#E3AF65]/15 text-white'
                    : 'border-[#F6EFE2]/15 bg-white/[0.04] text-[#F6EFE2]/90 hover:border-[#E3AF65]/60 hover:bg-[#E3AF65]/10'
                }`}
              >
                <span>{ns}</span>
                <span className="text-[#E3AF65]">→</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(4)}
            className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/60 hover:text-[#E3AF65]"
          >
            ← Back to Step 04
          </button>
        </div>
      )}

      {/* Step 6: Contact & Channel Preference */}
      {step === 6 && (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <h3 className="font-serif text-2xl font-bold text-white">
              Where should we send your private dossier?
            </h3>
            <p className="mt-1 text-xs text-[#F6EFE2]/65">
              Speak directly with our bilingual Koh Samui specialists within 24 hours.
            </p>
          </div>

          {/* Hidden CSS Honeypot */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
            <label>
              Website URL
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
              />
            </label>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Alexander Mercer"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#F6EFE2]/15 bg-[#0A0F23] px-4 py-3 text-sm text-white outline-none focus:border-[#E3AF65]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#F6EFE2]/15 bg-[#0A0F23] px-4 py-3 text-sm text-white outline-none focus:border-[#E3AF65]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
              Mobile / WhatsApp Number *
            </label>
            <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-[165px_1fr]">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                aria-label="Country code"
                className="min-h-[46px] rounded-xl border border-[#F6EFE2]/15 bg-[#0A0F23] px-3 py-3 text-xs text-white outline-none focus:border-[#E3AF65]"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="82 245 8798"
                className="min-h-[46px] rounded-xl border border-[#F6EFE2]/15 bg-[#0A0F23] px-4 py-3 text-sm text-white outline-none focus:border-[#E3AF65]"
              />
            </div>
          </div>

          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
              Preferred Contact Channel
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CHANNELS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannel(ch)}
                  className={`min-h-[44px] rounded-full border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    channel === ch
                      ? 'border-[#E3AF65] bg-[#E3AF65] text-[#0D1938]'
                      : 'border-[#F6EFE2]/20 bg-white/[0.04] text-[#F6EFE2]/80 hover:border-[#E3AF65]/50'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 pt-1 text-xs font-light leading-relaxed text-[#F6EFE2]/75">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#E3AF65]"
            />
            <span>
              I agree to Indigo Living Koh Samui processing my enquiry details in accordance with
              Thailand PDPA &amp; GDPR. View our{' '}
              <Link href="/privacy-policy" target="_blank" className="text-[#E3AF65] underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {error && (
            <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-200">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(5)}
              className="min-h-[44px] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/60 hover:text-[#E3AF65]"
            >
              ← Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[48px] w-full rounded-full bg-[#E3AF65] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0D1938] transition-opacity hover:opacity-90 disabled:opacity-50 sm:w-auto"
            >
              {submitting ? 'Submitting…' : 'Request Private Dossier →'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
