'use client'

import { useState } from 'react'

const GBP_SHARE_URL = 'https://share.google/UuW2FHGsqVq1e44Rg'
const PLACE_QUERY =
  'Indigo Maenam Private villa, Tambon Mae Nam, Ko Samui District, Surat Thani 84330, Thailand'
const LAT = '9.5598125'
const LNG = '99.9800625'
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`

function buildEmbedUrl(mapType: 'm' | 'k', zoom: 15 | 16 | 17): string {
  const params = new URLSearchParams({
    q: PLACE_QUERY,
    ll: `${LAT},${LNG}`,
    z: String(zoom),
    t: mapType,
    hl: 'en',
    output: 'embed',
  })
  return `https://www.google.com/maps?${params.toString()}`
}

/**
 * Interactive Google Business Profile map embed for Indigo Maenam Private Villa
 * in Maenam Soi 7, Koh Samui (9.5598° N, 99.9801° E).
 *
 * Uses scoped class styles rather than Tailwind spacing utilities so layout
 * padding and typography stay identical inside both `/location` and the
 * unlayered reset of the cinematic homepage (`indigo.css`).
 */
export default function MaenamLocationMap() {
  const [mapType, setMapType] = useState<'m' | 'k'>('m')
  const [zoom, setZoom] = useState<15 | 16 | 17>(16)

  const embedUrl = buildEmbedUrl(mapType, zoom)

  return (
    <div className="im-gmap-shell" data-testid="im-location-map">
      <style>{`
        .im-gmap-shell {
          background: linear-gradient(160deg, rgba(13, 25, 56, 0.94) 0%, rgba(10, 15, 35, 0.97) 100%);
          border: 1px solid rgba(227, 175, 101, 0.28);
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(4, 7, 18, 0.55);
          color: #F6EFE2;
          font-family: var(--font-body, 'Montserrat', system-ui, sans-serif);
        }
        .im-gmap-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 16px 20px;
          border-bottom: 1px solid rgba(246, 239, 226, 0.1);
          background: rgba(255, 255, 255, 0.025);
        }
        .im-gmap-id {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          min-width: 0;
        }
        .im-gmap-pin {
          flex: 0 0 auto;
          width: 34px;
          height: 34px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(227, 175, 101, 0.14);
          border: 1px solid rgba(227, 175, 101, 0.48);
          color: #E3AF65;
          margin-top: 2px;
        }
        .im-gmap-title {
          font-family: var(--font-head, 'Playfair Display', Georgia, serif);
          font-size: 17px;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.25;
          margin: 0;
        }
        .im-gmap-sub {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-top: 4px;
          font-size: 11px;
          color: rgba(246, 239, 226, 0.72);
          line-height: 1.4;
        }
        .im-gmap-coords {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 999px;
          border: 1px solid rgba(227, 175, 101, 0.32);
          background: rgba(227, 175, 101, 0.09);
          color: #E3AF65;
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 10px;
          letter-spacing: 0.06em;
        }
        .im-gmap-controls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
        }
        .im-gmap-group {
          display: inline-flex;
          padding: 3px;
          border-radius: 999px;
          background: rgba(10, 15, 35, 0.85);
          border: 1px solid rgba(246, 239, 226, 0.14);
          gap: 2px;
        }
        .im-gmap-btn {
          appearance: none;
          border: 0;
          background: transparent;
          color: rgba(246, 239, 226, 0.72);
          font-family: inherit;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 7px 12px;
          border-radius: 999px;
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease;
          white-space: nowrap;
        }
        .im-gmap-btn:hover {
          color: #FFFFFF;
        }
        .im-gmap-btn.is-active {
          background: #E3AF65;
          color: #0A0F23;
        }
        .im-gmap-frame {
          position: relative;
          width: 100%;
          background: #080d1e;
        }
        .im-gmap-iframe {
          display: block;
          width: 100%;
          height: clamp(360px, 54vh, 520px);
          border: 0;
        }
        .im-gmap-foot {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 14px 20px;
          border-top: 1px solid rgba(246, 239, 226, 0.1);
          background: rgba(255, 255, 255, 0.02);
        }
        .im-gmap-note {
          font-size: 11px;
          color: rgba(246, 239, 226, 0.68);
          line-height: 1.5;
        }
        .im-gmap-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .im-gmap-action {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 15px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          text-decoration: none;
          transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
          white-space: nowrap;
        }
        .im-gmap-action--primary {
          background: #E3AF65;
          color: #0A0F23;
          border: 1px solid #E3AF65;
        }
        .im-gmap-action--primary:hover {
          background: #ecd7b1;
          border-color: #ecd7b1;
        }
        .im-gmap-action--ghost {
          background: rgba(255, 255, 255, 0.04);
          color: #F6EFE2;
          border: 1px solid rgba(246, 239, 226, 0.22);
        }
        .im-gmap-action--ghost:hover {
          border-color: #E3AF65;
          color: #E3AF65;
        }
        @media (max-width: 640px) {
          .im-gmap-bar,
          .im-gmap-foot {
            padding: 14px 14px;
          }
          .im-gmap-btn {
            padding: 6px 10px;
            font-size: 9px;
            letter-spacing: 0.1em;
          }
          .im-gmap-action {
            width: 100%;
            justify-content: center;
          }
          .im-gmap-actions {
            width: 100%;
          }
        }
      `}</style>

      <div className="im-gmap-bar">
        <div className="im-gmap-id">
          <span className="im-gmap-pin" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
          </span>
          <div>
            <p className="im-gmap-title">Indigo Maenam Private Villa</p>
            <div className="im-gmap-sub">
              <span>Maenam Soi 7 · Tambon Mae Nam, Koh Samui 84330</span>
              <span className="im-gmap-coords">9.5598° N, 99.9801° E</span>
            </div>
          </div>
        </div>

        <div className="im-gmap-controls">
          <div className="im-gmap-group" role="group" aria-label="Map layer view">
            <button
              type="button"
              onClick={() => setMapType('m')}
              aria-pressed={mapType === 'm'}
              className={`im-gmap-btn ${mapType === 'm' ? 'is-active' : ''}`}
            >
              Map View
            </button>
            <button
              type="button"
              onClick={() => setMapType('k')}
              aria-pressed={mapType === 'k'}
              className={`im-gmap-btn ${mapType === 'k' ? 'is-active' : ''}`}
            >
              Satellite View
            </button>
          </div>

          <div className="im-gmap-group" role="group" aria-label="Map zoom level">
            <button
              type="button"
              onClick={() => setZoom(15)}
              aria-pressed={zoom === 15}
              className={`im-gmap-btn ${zoom === 15 ? 'is-active' : ''}`}
            >
              Neighborhood (15x)
            </button>
            <button
              type="button"
              onClick={() => setZoom(17)}
              aria-pressed={zoom === 17}
              className={`im-gmap-btn ${zoom === 17 ? 'is-active' : ''}`}
            >
              Villa Pin (17x)
            </button>
          </div>
        </div>
      </div>

      <div className="im-gmap-frame">
        <iframe
          key={`${mapType}-${zoom}`}
          src={embedUrl}
          title="Indigo Maenam Private Villa — Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="im-gmap-iframe"
        />
      </div>

      <div className="im-gmap-foot">
        <span className="im-gmap-note">
          Explore Maenam Soi 7, Santiburi Samui Country Club &amp; Maenam Beach directly on the live map.
        </span>
        <div className="im-gmap-actions">
          <a
            href={GBP_SHARE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="im-gmap-action im-gmap-action--primary"
          >
            Open Google Business Profile ↗
          </a>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="im-gmap-action im-gmap-action--ghost"
          >
            Get Turn-by-Turn Directions ↗
          </a>
        </div>
      </div>
    </div>
  )
}
