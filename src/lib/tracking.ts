export interface TrackingConfig {
  googleAdsAccountId: string
  googleTagIds: string[]
  googleAdsLeadLabel: string
  metaPixelId: string
  leadValue?: number
  leadCurrency: string
}

export const TRACKING_SETTING_KEYS = {
  googleAdsAccountId: 'tracking_google_ads_account_id',
  googleTagIds: 'tracking_google_tag_ids',
  googleAdsLeadLabel: 'tracking_google_ads_lead_label',
  metaPixelId: 'tracking_meta_pixel_id',
  leadValue: 'tracking_lead_value',
  leadCurrency: 'tracking_lead_currency',
} as const

const DEFAULT_GOOGLE_ADS_ACCOUNT = '853-649-8370'
export const DEFAULT_GOOGLE_TAG_IDS = ['AW-18604944391', 'G-B5DBD2HE6R']
export const DEFAULT_META_PIXEL_ID = '1677093430487382'
export const GTM_HEAD_CONTAINER_ID = 'GTM-P3DVCTVS'

export function sanitizeMetaPixelId(raw: unknown): string {
  const s = typeof raw === 'string' ? raw.trim() : ''
  return /^\d{10,20}$/.test(s) ? s : ''
}

export function sanitizeGoogleTagIds(raw: unknown): string[] {
  const list = Array.isArray(raw)
    ? raw.map((v) => String(v || '').trim())
    : typeof raw === 'string'
      ? raw.split(',').map((v) => v.trim())
      : []

  const valid: string[] = []
  const seen = new Set<string>()
  for (const item of list) {
    if (!item) continue
    if (/^(AW|G|GT|GTM|DC)-[A-Z0-9]{4,24}$/i.test(item)) {
      const normalized = item.replace(/^(aw|g|gt|gtm|dc)-/i, (m) => m.toUpperCase())
      if (!seen.has(normalized)) {
        seen.add(normalized)
        valid.push(normalized)
      }
    }
  }
  return valid
}

export function sanitizeGoogleAdsLabel(raw: unknown): string {
  const s = typeof raw === 'string' ? raw.trim() : ''
  const slashIdx = s.indexOf('/')
  const candidate = slashIdx >= 0 ? s.slice(slashIdx + 1).trim() : s
  return /^[A-Za-z0-9_-]{3,64}$/.test(candidate) ? candidate : ''
}

export function sanitizeGoogleAdsAccountId(raw: unknown): string {
  const s = typeof raw === 'string' ? raw.trim() : ''
  const digits = s.replace(/\D/g, '')
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
  }
  return DEFAULT_GOOGLE_ADS_ACCOUNT
}

export function sanitizeCurrency(raw: unknown): string {
  const s = typeof raw === 'string' ? raw.trim().toUpperCase() : ''
  return /^[A-Z]{3}$/.test(s) ? s : 'THB'
}

export function sanitizeLeadValue(raw: unknown): number | undefined {
  if (raw === null || raw === undefined || raw === '') return undefined
  const n = typeof raw === 'number' ? raw : Number(String(raw).replace(/,/g, '').trim())
  if (!Number.isFinite(n) || n <= 0 || n > 1_000_000_000) return undefined
  return n
}

export async function getTrackingConfig(_opts?: {
  skipNoStore?: boolean
}): Promise<TrackingConfig> {
  void _opts
  const envMeta = sanitizeMetaPixelId(
    process.env.NEXT_PUBLIC_META_PIXEL_ID || DEFAULT_META_PIXEL_ID
  )
  const envGoogleTags = sanitizeGoogleTagIds(
    [
      process.env.NEXT_PUBLIC_GOOGLE_TAG_ID,
      process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
      process.env.NEXT_PUBLIC_GA_ID,
      ...DEFAULT_GOOGLE_TAG_IDS,
    ]
      .filter(Boolean)
      .join(',')
  )
  const envGoogleLabel = sanitizeGoogleAdsLabel(
    process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL ||
      process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL
  )
  const envValue = sanitizeLeadValue(process.env.NEXT_PUBLIC_LEAD_VALUE || 15990000)
  const envCurrency = sanitizeCurrency(process.env.NEXT_PUBLIC_LEAD_CURRENCY || 'THB')

  return {
    googleAdsAccountId: sanitizeGoogleAdsAccountId(
      process.env.NEXT_PUBLIC_GOOGLE_ADS_ACCOUNT_ID || DEFAULT_GOOGLE_ADS_ACCOUNT
    ),
    googleTagIds: envGoogleTags,
    googleAdsLeadLabel: envGoogleLabel,
    metaPixelId: envMeta,
    leadValue: envValue,
    leadCurrency: envCurrency,
  }
}

export async function getTrackingConfigStaticSafe(): Promise<TrackingConfig> {
  return getTrackingConfig({ skipNoStore: true })
}
