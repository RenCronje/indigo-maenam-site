# Indigo Maenam — Lean Static Public Frontend

Decoupled, backend-free public website for **Indigo Maenam Pool Villas** (`www.indigomaenam.com`), built for **Cloudflare Workers Static Assets** + **Triple Lead Routing**:

- **Zero Backend / Database Exposure:** `/admin`, `/agent-sales`, Prisma, and NextAuth live separately in the private `RenCronje/indigo-maenam` repository.
- **Compressed Villa Media:** `public/wp-content/uploads/` optimized from **147.31 MB → 18.02 MB** (`87.8%` smaller).
- **Triple Lead Routing (`worker.ts`):**
  1. Guaranteed backup in Cloudflare D1 (`indigo-maenam-leads`)
  2. Email notification to `info@indigomaenam.com` (Resend if `RESEND_API_KEY` is set, otherwise FormSubmit AJAX)
  3. Optional silent mirror to private backend CRM webhook (`CRM_WEBHOOK_URL`)
  4. Instant pre-filled WhatsApp handoff (`+66 82 245 8798`) on `/thank-you`
- **Google Ads & Analytics:** `AW-18604944391`, `G-B5DBD2HE6R`, `GTM-P3DVCTVS`, Meta Pixel `1677093430487382`, with `url_passthrough: true` and EEA/UK-scoped Consent Mode v2 defaults.
- **Edge Security:** Blocks WordPress/exploit probe paths (`403`) at the edge without touching `/wp-content/uploads/` media, plus immutable cache headers.

## Build & Deploy

```bash
npm install
npm run build   # exports pure static site into ./out
npx wrangler deploy
```
