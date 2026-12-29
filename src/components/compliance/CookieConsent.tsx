'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export interface ConsentState {
  necessary: true
  analytics: boolean
  marketing: boolean
  updatedAt: string
}

export const CONSENT_STORAGE_KEY = 'im_cookie_consent_v1'
const CONSENT_COOKIE_NAME = 'im_consent'
const UNTRACKED_PREFIXES = ['/admin', '/agent-sales']

function isUntrackedPath(pathname: string | null): boolean {
  if (!pathname) return false
  return UNTRACKED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'))
}

function applyGtagConsent(state: ConsentState) {
  if (typeof window === 'undefined') return
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
  const consentPayload = {
    analytics_storage: state.analytics ? 'granted' : 'denied',
    ad_storage: state.marketing ? 'granted' : 'denied',
    ad_user_data: state.marketing ? 'granted' : 'denied',
    ad_personalization: state.marketing ? 'granted' : 'denied',
  }
  if (typeof w.gtag === 'function') {
    w.gtag('consent', 'update', consentPayload)
  } else {
    w.dataLayer = w.dataLayer || []
    w.dataLayer.push(['consent', 'update', consentPayload])
  }
}

function applyMetaConsent(state: ConsentState, trackPageViewOnGrant = false) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { fbq?: (...args: unknown[]) => void }
  if (typeof w.fbq === 'function') {
    w.fbq('consent', state.marketing ? 'grant' : 'revoke')
    if (state.marketing && trackPageViewOnGrant) {
      w.fbq('track', 'PageView')
    }
  }
}

export function getStoredConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ConsentState>
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.marketing !== 'boolean') {
      return null
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    }
  } catch {
    return null
  }
}

export default function CookieConsent() {
  const pathname = usePathname()
  const [bannerVisible, setBannerVisible] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || isUntrackedPath(pathname)) return
    const timer = window.setTimeout(() => {
      const saved = getStoredConsent()
      if (saved) {
        setAnalytics(saved.analytics)
        setMarketing(saved.marketing)
        applyGtagConsent(saved)
        applyMetaConsent(saved)
        setBannerVisible(false)
      } else {
        setBannerVisible(true)
      }
    }, 0)

    const handleOpen = () => {
      const current = getStoredConsent()
      if (current) {
        setAnalytics(current.analytics)
        setMarketing(current.marketing)
      }
      setModalOpen(true)
    }

    window.addEventListener('im:open-cookie-settings', handleOpen)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('im:open-cookie-settings', handleOpen)
    }
  }, [pathname])

  const persistConsent = (nextAnalytics: boolean, nextMarketing: boolean) => {
    const wasMarketingGranted = Boolean(getStoredConsent()?.marketing)
    const nextState: ConsentState = {
      necessary: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      updatedAt: new Date().toISOString(),
    }
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(nextState))
      const maxAge = 180 * 24 * 60 * 60
      document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(
        JSON.stringify({ a: nextAnalytics ? 1 : 0, m: nextMarketing ? 1 : 0 })
      )}; path=/; max-age=${maxAge}; SameSite=Lax; Secure`
    } catch {
      /* ignore storage failure */
    }
    setAnalytics(nextAnalytics)
    setMarketing(nextMarketing)
    applyGtagConsent(nextState)
    applyMetaConsent(nextState, !wasMarketingGranted && nextMarketing)
    setBannerVisible(false)
    setModalOpen(false)
    window.dispatchEvent(new CustomEvent('im:consent-updated', { detail: nextState }))
  }

  if (isUntrackedPath(pathname)) return null

  return (
    <>
      {bannerVisible && !modalOpen && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[95] border-t border-[#E3AF65]/35 bg-[#0A0F23]/95 px-4 py-4 text-[#F6EFE2] shadow-2xl backdrop-blur-md sm:px-6"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">
                Privacy &amp; Cookie Preferences · Thailand PDPA &amp; GDPR
              </p>
              <p className="mt-1 text-xs font-light leading-relaxed text-[#F6EFE2]/80">
                We use strictly necessary cookies for site security and form attribution, plus
                optional analytics and advertising cookies to improve your Indigo Maenam browsing
                experience. Read our{' '}
                <Link href="/privacy-policy" className="text-[#E3AF65] underline">
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link href="/cookie-policy" className="text-[#E3AF65] underline">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => persistConsent(false, false)}
                className="min-h-[44px] rounded-full border border-[#F6EFE2]/35 bg-white/5 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6EFE2] transition-colors hover:border-[#E3AF65]"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="min-h-[44px] rounded-full border border-[#F6EFE2]/25 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6EFE2]/85 transition-colors hover:border-[#E3AF65] hover:text-[#E3AF65]"
              >
                Manage Preferences
              </button>
              <button
                type="button"
                onClick={() => persistConsent(true, true)}
                className="min-h-[44px] rounded-full bg-[#E3AF65] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0D1938] transition-opacity hover:opacity-90"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage cookie preferences"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060A1A]/85 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E3AF65]/35 bg-[#0D1938] p-6 text-[#F6EFE2] shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#F6EFE2]/10 pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E3AF65]">
                  Thailand PDPA &amp; EU/UK GDPR
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                  Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close cookie settings"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F6EFE2]/20 text-sm text-[#F6EFE2]/70 hover:border-[#E3AF65] hover:text-[#E3AF65]"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-[#F6EFE2]/10 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Strictly Necessary Cookies</h3>
                    <p className="mt-1 text-xs font-light text-[#F6EFE2]/70">
                      Required for site security, reCAPTCHA spam prevention, and enquiry attribution
                      storage (`GCLID` / UTM parameters). Always active.
                    </p>
                  </div>
                  <span className="flex-shrink-0 rounded-full bg-[#E3AF65]/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E3AF65]">
                    Always Active
                  </span>
                </div>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#F6EFE2]/10 bg-white/[0.04] p-4 hover:border-[#E3AF65]/35">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Analytics &amp; Performance Cookies
                  </h3>
                  <p className="mt-1 text-xs font-light text-[#F6EFE2]/70">
                    Allows Google Analytics 4 to measure page engagement and improve our virtual
                    showhouse experience.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-5 w-5 accent-[#E3AF65]"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#F6EFE2]/10 bg-white/[0.04] p-4 hover:border-[#E3AF65]/35">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Marketing &amp; Advertising Cookies
                  </h3>
                  <p className="mt-1 text-xs font-light text-[#F6EFE2]/70">
                    Enables Google Ads conversion measurement (Account 853-649-8370), Enhanced
                    Conversions, and Meta Pixel remarketing.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 h-5 w-5 accent-[#E3AF65]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#F6EFE2]/10 pt-4">
              <button
                type="button"
                onClick={() => persistConsent(false, false)}
                className="min-h-[44px] rounded-full border border-[#F6EFE2]/30 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F6EFE2]"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => persistConsent(analytics, marketing)}
                className="min-h-[44px] rounded-full border border-[#E3AF65]/60 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E3AF65]"
              >
                Save Choices
              </button>
              <button
                type="button"
                onClick={() => persistConsent(true, true)}
                className="min-h-[44px] rounded-full bg-[#E3AF65] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0D1938]"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
