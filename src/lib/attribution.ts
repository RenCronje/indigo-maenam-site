'use client'

export interface AttributionParams {
  gclid?: string
  fbclid?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_content?: string
  utm_term?: string
  landing_page?: string
  captured_at?: string
}

const ATTRIBUTION_KEY = 'im_attribution_v1'
const PARAM_KEYS: Array<keyof AttributionParams> = [
  'gclid',
  'fbclid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
]

export function captureAttributionFromUrl(): AttributionParams {
  if (typeof window === 'undefined') return {}
  let existing: AttributionParams = {}
  try {
    const raw = localStorage.getItem(ATTRIBUTION_KEY)
    if (raw) existing = JSON.parse(raw) as AttributionParams
  } catch {
    existing = {}
  }

  try {
    const sp = new URLSearchParams(window.location.search)
    let changed = false
    const next: AttributionParams = { ...existing }
    for (const k of PARAM_KEYS) {
      const val = sp.get(k)?.trim()
      if (val) {
        next[k] = val.slice(0, 200)
        changed = true
      }
    }
    if (!next.landing_page) {
      next.landing_page = window.location.pathname
      next.captured_at = new Date().toISOString()
      changed = true
    }
    if (changed) {
      localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next))
    }
    return next
  } catch {
    return existing
  }
}

export function getStoredAttribution(): AttributionParams {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(ATTRIBUTION_KEY)
    return raw ? (JSON.parse(raw) as AttributionParams) : {}
  } catch {
    return {}
  }
}

export function pushDataLayerEvent(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event, ...data })
}
