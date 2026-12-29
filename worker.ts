/**
 * Cloudflare Worker entry for Indigo Maenam lean public frontend + Triple Lead Routing.
 *
 * - Blocks automated WordPress/credential exploit probes at the edge (403, 0 asset cost).
 *   Does NOT block /wp-content/uploads/ where the villa photos live.
 * - Serves compressed static Next.js export (`./out`) via env.ASSETS with security headers
 *   and long-lived immutable cache headers on media & static bundles.
 * - Handles POST /api/lead and POST /api/leads:
 *     1. Validates payload + honeypot spam protection
 *     2. Writes lead permanently into Cloudflare D1 (`env.DB` / indigo-maenam-leads)
 *     3. Sends email notification to `info@indigomaenam.com` (Resend if keyed, else FormSubmit)
 *     4. Mirrors a silent async backup copy to the private backend CRM webhook (if reachable)
 *     5. Returns `{ ok: true, ref, leadTier, whatsappUrl }` so the UI redirects to /thank-you
 */

interface Env {
  ASSETS: { fetch(request: Request | string): Promise<Response> }
  DB: {
    prepare(query: string): {
      bind(...values: unknown[]): {
        run(): Promise<{ success: boolean }>
      }
    }
  }
  LEAD_NOTIFICATION_EMAIL?: string
  WHATSAPP_NUMBER?: string
  CRM_WEBHOOK_URL?: string
  RESEND_API_KEY?: string
  LEAD_FROM?: string
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void
}

const SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://tagassistant.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://adservice.google.com https://connect.facebook.net https://www.google.com https://www.gstatic.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.googletagmanager.com https://tagassistant.google.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https:",
    "media-src 'self' https:",
    "connect-src 'self' https://www.googletagmanager.com https://*.googletagmanager.com https://tagassistant.google.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.doubleclick.net https://*.googleadservices.com https://adservice.google.com https://*.googlesyndication.com https://cct.google https://www.google.com https://www.google.co.th https://www.google.co.za https://www.google.co.uk https://www.google.com.au https://www.google.de https://www.google.fr https://www.google.ch https://www.google.ae https://www.google.com.sg https://www.google.com.hk https://www.google.com.sa https://www.google.com.kw https://www.google.com.qa https://www.google.co.jp https://www.google.co.kr https://www.google.ca https://www.google.nl https://www.google.it https://www.google.es https://www.google.se https://www.google.co.nz https://connect.facebook.net https://www.facebook.com",
    "frame-src 'self' https://www.googletagmanager.com https://tagassistant.google.com https://td.doubleclick.net https://bid.g.doubleclick.net https://www.facebook.com https://www.google.com https://maps.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    'upgrade-insecure-requests',
  ].join('; '),
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
}

const BLOCKED_PROBE_PATHS = ['/wp-login.php', '/xmlrpc.php', '/.env', '/.git', '/phpmyadmin']
const BLOCKED_PROBE_PREFIXES = ['/wp-admin', '/wp-includes']

function isBlockedProbe(pathname: string): boolean {
  const lower = pathname.toLowerCase()
  if (lower.startsWith('/wp-content/uploads/')) return false
  if (BLOCKED_PROBE_PREFIXES.some((p) => lower === p || lower.startsWith(p + '/'))) return true
  return BLOCKED_PROBE_PATHS.some((p) => lower === p || lower.startsWith(p + '/'))
}

function clean(val: unknown, max = 300): string {
  return String(val ?? '').trim().slice(0, max)
}

function generateRef(): string {
  const bytes = new Uint8Array(4)
  crypto.getRandomValues(bytes)
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase()
  return `IM-${hex}`
}

function classifyTier(budget: string, timeline: string, nextStep: string): string {
  const b = budget.toLowerCase()
  const isUnder15 = b.includes('under') && b.includes('15')
  if (isUnder15) return 'Tier C'
  const isImmediate = timeline.toLowerCase().includes('0–3') || timeline.toLowerCase().includes('0-3')
  const wantsViewing = nextStep.toLowerCase().includes('viewing') || nextStep.toLowerCase().includes('video')
  if (isImmediate && wantsViewing) return 'Tier A'
  return 'Tier B'
}

function buildWhatsAppUrl(
  waNumber: string,
  ref: string,
  villa: string,
  purpose: string,
  name: string
): string {
  const digits = (waNumber || '66822458798').replace(/\D/g, '') || '66822458798'
  const msg = `Sawasdee, my name is ${name}. I just submitted an enquiry (Ref: ${ref}) for ${villa} — ${purpose}.`
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`
}

function jsonRes(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

async function sendEmailNotification(
  env: Env,
  lead: Record<string, string>
): Promise<boolean> {
  const to = (env.LEAD_NOTIFICATION_EMAIL || 'info@indigomaenam.com').trim()
  const subject = `New Indigo Maenam Enquiry [${lead.ref}] — ${lead.leadTier} · ${lead.name}`
  const textBody = [
    `Reference: ${lead.ref}`,
    `Priority Tier: ${lead.leadTier}`,
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone / WhatsApp: ${lead.phone}`,
    `Preferred Channel: ${lead.contactChannel}`,
    `Plot Interest: ${lead.plotInterest}`,
    `Purpose: ${lead.acquisitionPurpose}`,
    `Budget: ${lead.budgetRange}`,
    `Ownership: ${lead.ownershipPref}`,
    `Timeline: ${lead.timeline}`,
    `Next Step: ${lead.nextStep}`,
    `Message: ${lead.message || '(none)'}`,
    `Attribution: gclid=${lead.gclid || '-'} | fbclid=${lead.fbclid || '-'} | utm=${lead.utmSource || '-'}/${lead.utmMedium || '-'}/${lead.utmCampaign || '-'}`,
    `WhatsApp Direct: ${lead.whatsappUrl}`,
    `Submitted At: ${lead.createdAt}`,
  ].join('\n')

  try {
    if (env.RESEND_API_KEY) {
      const from = env.LEAD_FROM || 'Indigo Maenam <hello@indigomaenam.com>'
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: lead.email,
          subject,
          text: textBody,
        }),
      })
      return res.ok
    }

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Referer: 'https://www.indigomaenam.com/enquire',
      },
      body: JSON.stringify({
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        Reference: lead.ref,
        Tier: lead.leadTier,
        Name: lead.name,
        Email: lead.email,
        Phone: lead.phone,
        Channel: lead.contactChannel,
        Plot: lead.plotInterest,
        Purpose: lead.acquisitionPurpose,
        Budget: lead.budgetRange,
        Ownership: lead.ownershipPref,
        Timeline: lead.timeline,
        NextStep: lead.nextStep,
        Message: lead.message || '-',
        GCLID: lead.gclid || '-',
        UTM: `${lead.utmSource || '-'}/${lead.utmMedium || '-'}/${lead.utmCampaign || '-'}`,
        WhatsAppLink: lead.whatsappUrl,
      }),
    })
    return res.ok
  } catch {
    return false
  }
}

async function handleLeadSubmission(
  request: Request,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204 })
  }
  if (request.method !== 'POST') {
    return jsonRes({ ok: false, error: 'Method not allowed' }, 405)
  }

  let body: Record<string, unknown> = {}
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return jsonRes({ ok: false, error: 'Invalid JSON payload' }, 400)
  }

  // Honeypot spam filter — silently accept bots without polluting CRM or email
  if (clean(body.website_url, 120) || clean(body.honeypot, 120)) {
    return jsonRes({ ok: true, ref: generateRef(), leadTier: 'Filtered' })
  }

  const name = clean(body.fullName || body.name, 160)
  const email = clean(body.email, 200).toLowerCase()
  const phone = clean(body.phone || body.whatsapp, 60)

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone) {
    return jsonRes(
      { ok: false, error: 'Please provide your full name, valid email address, and phone number.' },
      400
    )
  }

  const ref = generateRef()
  const id = crypto.randomUUID()
  const createdAt = new Date().toISOString()
  const acquisitionPurpose = clean(body.profile || body.purpose, 160) || 'General Enquiry'
  const budgetRange = clean(body.budget, 160) || 'Unspecified'
  const ownershipPref = clean(body.ownership, 160) || 'Undecided'
  const timeline = clean(body.timeline, 160) || 'Exploring'
  const nextStep = clean(body.nextStep, 160) || 'Send Dossier'
  const plotInterest = clean(body.villa || body.plot, 160) || 'General Collection (8 Villas)'
  const contactChannel = clean(body.contact || body.channel, 60) || 'WhatsApp'
  const message = clean(body.message, 2000)
  const landingPage = clean(body.landing_page || body.page, 500)
  const gclid = clean(body.gclid, 200)
  const fbclid = clean(body.fbclid, 200)
  const utmSource = clean(body.utm_source, 120)
  const utmMedium = clean(body.utm_medium, 120)
  const utmCampaign = clean(body.utm_campaign, 160)
  const utmContent = clean(body.utm_content, 160)
  const utmTerm = clean(body.utm_term, 160)
  const leadTier = classifyTier(budgetRange, timeline, nextStep)
  const whatsappUrl = buildWhatsAppUrl(
    env.WHATSAPP_NUMBER || '66822458798',
    ref,
    plotInterest,
    acquisitionPurpose,
    name
  )

  // 1. Guaranteed CRM Backup #1 in Cloudflare D1
  try {
    await env.DB.prepare(
      `INSERT INTO leads (
        id, ref, name, email, phone, contact_channel, acquisition_purpose,
        budget_range, ownership_pref, timeline, next_step, plot_interest,
        lead_tier, gclid, fbclid, utm_source, utm_medium, utm_campaign,
        utm_content, utm_term, message, landing_page, email_sent, crm_synced, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?)`
    )
      .bind(
        id,
        ref,
        name,
        email,
        phone,
        contactChannel,
        acquisitionPurpose,
        budgetRange,
        ownershipPref,
        timeline,
        nextStep,
        plotInterest,
        leadTier,
        gclid,
        fbclid,
        utmSource,
        utmMedium,
        utmCampaign,
        utmContent,
        utmTerm,
        message,
        landingPage,
        createdAt
      )
      .run()
  } catch (err) {
    console.error('D1 insert failed:', err)
  }

  const leadSummary: Record<string, string> = {
    ref,
    leadTier,
    name,
    email,
    phone,
    contactChannel,
    plotInterest,
    acquisitionPurpose,
    budgetRange,
    ownershipPref,
    timeline,
    nextStep,
    message,
    gclid,
    fbclid,
    utmSource,
    utmMedium,
    utmCampaign,
    whatsappUrl,
    createdAt,
  }

  // 2. Async Email Notification -> info@indigomaenam.com
  ctx.waitUntil(
    (async () => {
      const ok = await sendEmailNotification(env, leadSummary)
      if (ok) {
        await env.DB.prepare('UPDATE leads SET email_sent = 1 WHERE ref = ?').bind(ref).run()
      }
    })()
  )

  // 3. Async CRM Backup #2 -> private backend webhook (never blocks visitor response)
  if (env.CRM_WEBHOOK_URL) {
    const webhookUrl = env.CRM_WEBHOOK_URL
    ctx.waitUntil(
      (async () => {
        try {
          const res = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...body, ref, leadTier, source: 'cloudflare-public-site' }),
          })
          if (res.ok) {
            await env.DB.prepare('UPDATE leads SET crm_synced = 1 WHERE ref = ?').bind(ref).run()
          }
        } catch {
          /* D1 retains the backup if private backend is paused or unreachable */
        }
      })()
    )
  }

  return jsonRes({
    ok: true,
    ref,
    eventId: id,
    leadTier,
    isQualified15mPlus: leadTier !== 'Tier C',
    whatsappUrl,
  })
}

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url)

    // Block automated WordPress / exploit probe paths immediately (0 static bytes served)
    if (isBlockedProbe(url.pathname)) {
      return new Response('Forbidden', {
        status: 403,
        headers: { 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' },
      })
    }

    // Triple Lead Routing endpoints
    if (url.pathname === '/api/lead' || url.pathname === '/api/leads') {
      return handleLeadSubmission(request, env, ctx)
    }

    // Ignore CMS override probes gracefully with empty overrides
    if (url.pathname === '/api/media/overrides' || url.pathname === '/api/content/overrides') {
      return jsonRes({ overrides: [] })
    }

    // Serve static Next.js export via Workers Static Assets
    const assetRes = await env.ASSETS.fetch(request)
    const headers = new Headers(assetRes.headers)

    for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
      headers.set(k, v)
    }

    if (
      url.pathname.startsWith('/wp-content/uploads/') ||
      url.pathname.startsWith('/_next/static/')
    ) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    } else if ((headers.get('content-type') || '').includes('text/html')) {
      headers.set('Cache-Control', 'public, max-age=300, s-maxage=3600')
    }

    return new Response(assetRes.body, {
      status: assetRes.status,
      statusText: assetRes.statusText,
      headers,
    })
  },
}

export default worker
