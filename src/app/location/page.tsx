import type { Metadata } from 'next'
import SectionPageLayout from '@/components/pages/SectionPageLayout'
import MaenamLocationMap from '@/components/location/MaenamLocationMap'
import { SITE_URL } from '@/lib/villas-data'

export const metadata: Metadata = {
  title: 'Prime Location · Discover Maenam, Koh Samui | Indigo Maenam',
  description:
    'Located in Maenam Soi 7, Koh Samui — ~2 minutes from Santiburi Samui Country Club golf & Pizzeria Via 7, ~3 minutes to Maenam Beach, 10–15 minutes to Fisherman’s Village, and 15–25 minutes to Samui Airport.',
  alternates: { canonical: `${SITE_URL}/location` },
}

const PROXIMITY = [
  [
    'Santiburi Samui Country Club',
    '~2 min',
    '18-hole championship golf course framed by tropical mountains',
  ],
  [
    'Pizzeria Via 7',
    '~2 min',
    'Neighborhood wood-fired Italian dining on Maenam Soi 7',
  ],
  [
    '7-Eleven',
    '~2 min',
    '24-hour daily essentials & quick conveniences',
  ],
  [
    'Maenam Fresh Market',
    'Entrance of Soi 7',
    'Daily tropical fruit, fresh seafood & local culinary staples',
  ],
  [
    'Maenam Beach',
    '~3 min',
    'Calm, palm-lined crescent bay on Koh Samui’s north coast',
  ],
  [
    'Fisherman’s Village',
    '~10–15 min',
    'Waterfront dining, boutiques & Bo Phut night market',
  ],
  [
    'Koh Samui International Airport (USM)',
    '~15–25 min',
    'Direct island gateway for Bangkok & regional connections',
  ],
]

export default function LocationPage() {
  return (
    <SectionPageLayout
      slug="location"
      breadcrumbLabel="Location"
      eyebrow="Scene 12 · Maenam Soi 7, Koh Samui"
      title="Discover Maenam,"
      accentTitle="Koh Samui."
      lead="Maenam is one of Koh Samui’s most established residential areas — prized for its relaxed atmosphere, golden beach, international community, and peaceful Maenam Soi 7 setting just moments from Santiburi Samui Country Club."
      heroImage="/wp-content/uploads/2026/10/Photographer-Nikonorov-44.jpg"
      heroAlt="Aerial view over Indigo Maenam and Maenam Soi 7 coconut groves"
    >
      <div className="space-y-10">
        {/* Interactive Google Business Profile Map */}
        <section aria-labelledby="location-map-heading">
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">
              Interactive Location Map · Google Business Profile
            </p>
            <h2
              id="location-map-heading"
              className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl"
            >
              Experience Maenam Soi 7 Yourself
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#F6EFE2]/75">
              Pan, switch to satellite imagery, or toggle between neighborhood view (showing Santiburi golf &amp; Maenam Beach) and the exact Indigo Maenam villa pin on Google Maps.
            </p>
          </div>
          <MaenamLocationMap />
        </section>

        {/* Discover Maenam + Santiburi Samui Country Club */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#F6EFE2]/12 bg-white/[0.025] p-6 sm:p-8 lg:col-span-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">
              Prime Location · Maenam Soi 7
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-white">
              Privacy Meets Island Convenience
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F6EFE2]/80">
              Appreciated for its unhurried pace, welcoming international community, and convenient access to daily amenities, Maenam remains one of Koh Samui’s premier addresses for long-term living and holiday ownership.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F6EFE2]/80">
              Set along peaceful Maenam Soi 7 beneath cooling mountain breezes, Indigo Maenam pairs residential calm with quick access to the island’s best restaurants, markets, golf, beaches, and schools.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E3AF65]/35 bg-gradient-to-br from-[#E3AF65]/[0.1] via-[#0D1938]/85 to-[#0A0F23] p-6 sm:p-8 lg:col-span-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">
              Approximately 2 Minutes Away
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-white">
              An Exceptional Setting Beside Santiburi Samui Country Club
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F6EFE2]/85">
              One of the distinctive advantages of INDIGO MAENAM is its privileged location just moments from the prestigious{' '}
              <a
                href="https://www.santiburisamui.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#E3AF65] underline underline-offset-4 hover:text-[#ECD7B1]"
              >
                Santiburi Samui Country Club
              </a>
              , Koh Samui’s renowned 18-hole championship golf course. Set against a spectacular backdrop of tropical mountains and lush natural landscapes, this celebrated destination offers an ideal setting for golf enthusiasts seeking an active yet refined island lifestyle.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F6EFE2]/80">
              Living at INDIGO MAENAM means enjoying the tranquility of a private residential enclave while having one of Thailand’s finest golfing destinations practically on your doorstep.
            </p>
            <blockquote className="mt-5 border-l-2 border-[#E3AF65] bg-white/[0.03] px-4 py-3 font-serif text-base italic text-[#ECD7B1]">
              “A private tropical residence, with world-class golf just moments away.”
            </blockquote>
          </div>
        </section>

        {/* Nearby Amenities & Attractions Table */}
        <section>
          <div className="mb-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AF65]">
              Nearby Amenities &amp; Attractions
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-white">
              Minutes From Everything That Matters
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.02]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#0D1938] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3AF65]">
                <tr>
                  <th className="px-5 py-4">Destination</th>
                  <th className="px-5 py-4">Highlights</th>
                  <th className="px-5 py-4 text-right">Drive Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F6EFE2]/10">
                {PROXIMITY.map(([place, time, detail]) => (
                  <tr key={place} className="hover:bg-white/[0.03]">
                    <td className="px-5 py-4 font-medium text-white">{place}</td>
                    <td className="px-5 py-4 text-xs text-[#F6EFE2]/70">{detail}</td>
                    <td className="px-5 py-4 text-right font-mono font-semibold whitespace-nowrap text-[#E3AF65]">
                      {time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#F6EFE2]/75">
            Whether you enjoy beach days, golf, dining out, or simply the pleasure of living in a peaceful tropical environment, this location offers an attractive balance between privacy and convenience.
          </p>
        </section>
      </div>
    </SectionPageLayout>
  )
}
