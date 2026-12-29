'use client'

import { useState } from 'react'

export interface GalleryPhoto {
  src: string
  cat: 'living' | 'bedrooms' | 'bathrooms' | 'exterior' | 'details'
  title: string
}

const CATS: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'All Photographs' },
  { id: 'living', label: 'Living & Dining' },
  { id: 'bedrooms', label: 'Bedrooms & Pool' },
  { id: 'bathrooms', label: 'Ensuites & Baths' },
  { id: 'exterior', label: 'Exterior & Arrival' },
  { id: 'details', label: 'Architectural Details' },
]

export default function GalleryClient({ photos }: { photos: GalleryPhoto[] }) {
  const [cat, setCat] = useState('all')
  const visible = cat === 'all' ? photos : photos.filter((p) => p.cat === cat)

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`min-h-[40px] rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
              cat === c.id
                ? 'bg-[#E3AF65] text-[#0D1938]'
                : 'border border-[#F6EFE2]/20 bg-white/5 text-[#F6EFE2]/80 hover:border-[#E3AF65]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, idx) => (
          <figure
            key={`${p.src}-${idx}`}
            className="overflow-hidden rounded-2xl border border-[#F6EFE2]/10 bg-white/[0.03]"
          >
            <img
              src={p.src}
              alt={p.title}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-xs font-light text-[#F6EFE2]/75">
              {p.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
