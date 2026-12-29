'use client'

/**
 * Advertising tracking — Google Tag Manager + Google Ads (853-649-8370) + Meta Pixel.
 *
 * - Captures gclid / fbclid / UTM attribution parameters into localStorage on every route.
 * - Respects Google Consent Mode v2 and PDPA/GDPR cookie consent (`im_cookie_consent_v1`).
 * - Gates Meta Pixel (`fbevents.js`) strictly behind marketing consent.
 * - Fires Google Ads conversion once per enquiry ref when /thank-you loads for all submitted leads.
 */

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  DEFAULT_GOOGLE_TAG_IDS,
  DEFAULT_META_PIXEL_ID,
  GTM_HEAD_CONTAINER_ID,
  type TrackingConfig,
} from '@/lib/tracking'
import { captureAttributionFromUrl } from '@/lib/attribution'
import { getStoredConsent } from '@/components/compliance/CookieConsent'

const ENV_META_PIXEL_ID = (
  process.env.NEXT_PUBLIC_META_PIXEL_ID || DEFAULT_META_PIXEL_ID
).trim()
const ENV_GOOGLE_TAG_IDS = [
  process.env.NEXT_PUBLIC_GOOGLE_TAG_ID,
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  process.env.NEXT_PUBLIC_GA_ID,
]
  .filter(Boolean)
  .join(',')
  .split(',')
  .map((id) => id.trim())
  .filter(Boolean)

const ENV_GOOGLE_ADS_LEAD_LABEL = (
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL ||
  process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ||
  ''
).trim()
const ENV_LEAD_VALUE = process.env.NEXT_PUBLIC_LEAD_VALUE
  ? Number(process.env.NEXT_PUBLIC_LEAD_VALUE)
  : 15990000
const ENV_LEAD_CURRENCY = (process.env.NEXT_PUBLIC_LEAD_CURRENCY || 'THB').trim()

const UNTRACKED_PREFIXES = ['/admin', '/agent-sales']

type FbqFn = (...args: unknown[]) => void
interface TrackingWindow extends Window {
  fbq?: FbqFn
  gtag?: (...args: unknown[]) => void
  dataLayer?: unknown[]
  __imConfiguredGoogleDestinations?: Record<string, true>
  __imMetaPixelInitialized?: string
}

declare global {
  interface Window {
    fbq?: FbqFn
  }
}

function isUntrackedPath(pathname: string | null): boolean {
  if (!pathname) return false
  return UNTRACKED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'))
}

function validMetaId(id: string): string {
  return /^\d{10,20}$/.test(id) ? id : ''
}

function validGoogleIds(ids: string[]): string[] {
  return ids.filter((id) => /^(AW|G|GT|GTM|DC)-[A-Z0-9]{4,24}$/i.test(id))
}

function validAdsLabel(label: string): string {
  return /^[A-Za-z0-9_-]{3,64}$/.test(label) ? label : ''
}

function validCurrency(cur: string): string {
  return /^[A-Z]{3}$/.test(cur) ? cur : 'THB'
}

export default function TrackingPixels({ config }: { config?: TrackingConfig }) {
  const pathname = usePathname()
  const lastTrackedPathRef = useRef<string | null>(null)
  const thankYouLeadRef = useRef<{ ref: string; email?: string; phone?: string } | null>(null)
  const [marketingGranted, setMarketingGranted] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    captureAttributionFromUrl()

    const syncConsent = () => {
      const saved = getStoredConsent()
      setMarketingGranted(Boolean(saved?.marketing))
    }
    syncConsent()

    window.addEventListener('im:consent-updated', syncConsent)
    return () => window.removeEventListener('im:consent-updated', syncConsent)
  }, [pathname])

  const resolved = useMemo(() => {
    const metaPixelId = validMetaId(config?.metaPixelId || ENV_META_PIXEL_ID)
    const extraGoogleIds = validGoogleIds(
      config?.googleTagIds?.length
        ? config.googleTagIds
        : ENV_GOOGLE_TAG_IDS.length
          ? ENV_GOOGLE_TAG_IDS
          : DEFAULT_GOOGLE_TAG_IDS
    ).filter((id) => id.toUpperCase() !== GTM_HEAD_CONTAINER_ID && !/^GTM-/i.test(id))

    const googleAdsLeadLabel = validAdsLabel(
      config?.googleAdsLeadLabel || ENV_GOOGLE_ADS_LEAD_LABEL
    )
    const rawValue = config?.leadValue ?? ENV_LEAD_VALUE
    const leadValue =
      typeof rawValue === 'number' && Number.isFinite(rawValue) && rawValue > 0
        ? rawValue
        : 15990000
    const leadCurrency = validCurrency(config?.leadCurrency || ENV_LEAD_CURRENCY)
    const googleAdsId = extraGoogleIds.find((id) => /^AW-/i.test(id))
    return {
      metaPixelId,
      extraGoogleIds,
      googleAdsId,
      googleAdsLeadLabel,
      leadValue,
      leadCurrency,
    }
  }, [config])

  const resolvedRef = useRef(resolved)
  useEffect(() => {
    resolvedRef.current = resolved
  }, [resolved])

  /* --- Attach optional extra AW-/G- destinations to the existing <head> gtag --- */
  useEffect(() => {
    if (typeof window === 'undefined' || isUntrackedPath(pathname)) return
    if (!resolved.extraGoogleIds.length) return
    const w = window as TrackingWindow
    if (typeof w.gtag !== 'function') return
    if (!w.__imConfiguredGoogleDestinations) w.__imConfiguredGoogleDestinations = {}
    for (const id of resolved.extraGoogleIds) {
      if (!w.__imConfiguredGoogleDestinations[id]) {
        w.__imConfiguredGoogleDestinations[id] = true
        w.gtag('config', id)
      }
    }
  }, [pathname, resolved.extraGoogleIds])

  /* --- Helper to fire Lead conversion once per enquiry ref -------------- */
  const sendConversion = (ref: string, email?: string, phone?: string) => {
    if (typeof window === 'undefined' || !ref) return

    const w = window as TrackingWindow
    const hasMarketingConsent = Boolean(getStoredConsent()?.marketing)
    const {
      metaPixelId,
      googleAdsId,
      googleAdsLeadLabel,
      leadValue,
      leadCurrency,
    } = resolvedRef.current

    if (metaPixelId && hasMarketingConsent && typeof w.fbq === 'function') {
      let metaAlreadySent = false
      const metaStorageKey = `im_conv_sent_meta_${ref}`
      try {
        if (sessionStorage.getItem(metaStorageKey) === '1') {
          metaAlreadySent = true
        } else {
          sessionStorage.setItem(metaStorageKey, '1')
        }
      } catch {
        const wRef = window as unknown as { __imMetaLeadsFired?: Record<string, true> }
        if (!wRef.__imMetaLeadsFired) wRef.__imMetaLeadsFired = {}
        if (wRef.__imMetaLeadsFired[ref]) {
          metaAlreadySent = true
        } else {
          wRef.__imMetaLeadsFired[ref] = true
        }
      }

      if (!metaAlreadySent) {
        if (w.__imMetaPixelInitialized !== metaPixelId && (email || phone)) {
          try {
            w.fbq('init', metaPixelId, {
              ...(email ? { em: email.toLowerCase().trim() } : {}),
              ...(phone ? { ph: phone.replace(/[^+\d]/g, '') } : {}),
            })
            w.__imMetaPixelInitialized = metaPixelId
          } catch {
            /* ignore advanced matching init error */
          }
        }
        w.fbq(
          'track',
          'Lead',
          {
            content_name: 'Indigo Maenam Villa Enquiry',
            value: leadValue,
            currency: leadCurrency,
            external_id: ref,
          },
          { eventID: ref }
        )
      }
    }

    let googleAlreadySent = false
    const googleStorageKey = `im_conv_sent_google_${ref}`
    try {
      if (sessionStorage.getItem(googleStorageKey) === '1') {
        googleAlreadySent = true
      } else {
        sessionStorage.setItem(googleStorageKey, '1')
      }
    } catch {
      const wRef = window as unknown as { __imLeadsFired?: Record<string, true> }
      if (!wRef.__imLeadsFired) wRef.__imLeadsFired = {}
      if (wRef.__imLeadsFired[ref]) {
        googleAlreadySent = true
      } else {
        wRef.__imLeadsFired[ref] = true
      }
    }

    if (googleAlreadySent) return

    w.dataLayer = w.dataLayer || []
    w.dataLayer.push({
      event: 'qualified_lead_15m_plus',
      event_id: ref,
      google_ads_account_id: '853-649-8370',
      value: leadValue,
      currency: leadCurrency,
      ...(email || phone
        ? {
            user_data: {
              ...(email ? { email: email.toLowerCase().trim() } : {}),
              ...(phone ? { phone_number: phone } : {}),
            },
          }
        : {}),
    })

    if (typeof w.gtag === 'function') {
      if (email || phone) {
        try {
          w.gtag('set', 'user_data', {
            ...(email ? { email: email.toLowerCase().trim() } : {}),
            ...(phone ? { phone_number: phone } : {}),
          })
        } catch {
          /* ignore user_data error */
        }
      }
      if (googleAdsId && googleAdsLeadLabel) {
        w.gtag('event', 'conversion', {
          send_to: `${googleAdsId}/${googleAdsLeadLabel}`,
          value: leadValue,
          currency: leadCurrency,
          transaction_id: ref,
        })
      }
      w.gtag('event', 'generate_lead', {
        transaction_id: ref,
        event_category: 'Villa Enquiry',
        value: leadValue,
        currency: leadCurrency,
      })
    }
  }

  /* --- PageView on client-side route changes --------------------------- */
  useEffect(() => {
    if (lastTrackedPathRef.current === null) {
      lastTrackedPathRef.current = pathname
      return
    }
    if (lastTrackedPathRef.current === pathname) return
    lastTrackedPathRef.current = pathname
    if (isUntrackedPath(pathname)) return
    const w = window as TrackingWindow
    if (resolved.metaPixelId && marketingGranted && typeof w.fbq === 'function') {
      w.fbq('track', 'PageView')
    }
    if (typeof w.gtag === 'function') {
      w.gtag('event', 'page_view', { page_path: pathname })
    }
  }, [pathname, resolved.metaPixelId, marketingGranted])

  /* --- Dedicated /thank-you conversion trigger ------------------------- */
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (pathname !== '/thank-you') {
      thankYouLeadRef.current = null
      return
    }

    if (!thankYouLeadRef.current) {
      let ref = ''
      let email: string | undefined
      let phone: string | undefined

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
            email?: string
            phone?: string
            ts?: number
          }
          const fresh = !parsed.ts || Date.now() - parsed.ts < 30 * 60 * 1000
          if (fresh) {
            if (!ref && parsed.ref && /^IM-[A-Z0-9]{4,16}$/i.test(parsed.ref)) {
              ref = parsed.ref.toUpperCase()
            }
            if (parsed.email && (!ref || !parsed.ref || parsed.ref.toUpperCase() === ref)) {
              email = parsed.email
            }
            if (parsed.phone) phone = parsed.phone
          }
          sessionStorage.removeItem('im_last_lead')
        }
      } catch {
        /* ignore sessionStorage error */
      }

      if (!ref) return
      thankYouLeadRef.current = { ref, email, phone }
    }

    const { ref, email, phone } = thankYouLeadRef.current
    let attempts = 0
    let timer: ReturnType<typeof setTimeout> | null = null

    const tryFire = () => {
      const w = window as TrackingWindow
      const hasMarketingConsent = Boolean(getStoredConsent()?.marketing)
      const metaReady =
        !resolved.metaPixelId || !hasMarketingConsent || typeof w.fbq === 'function'
      const googleReady = typeof w.gtag === 'function'
      if ((metaReady && googleReady) || attempts >= 25) {
        sendConversion(ref, email, phone)
        return
      }
      attempts += 1
      timer = setTimeout(tryFire, 200)
    }

    tryFire()
    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [pathname, resolved.metaPixelId, marketingGranted])

  const needsFallbackMetaScript =
    Boolean(resolved.metaPixelId) &&
    marketingGranted &&
    !isUntrackedPath(pathname) &&
    resolved.metaPixelId !== ENV_META_PIXEL_ID

  if (!needsFallbackMetaScript) return null

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${resolved.metaPixelId}');
fbq('track', 'PageView');
window.__imMetaPixelInitialized = '${resolved.metaPixelId}';`}
    </Script>
  )
}
