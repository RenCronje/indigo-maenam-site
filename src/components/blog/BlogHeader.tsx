import Link from 'next/link'

export default function BlogHeader({ siteName }: { siteName: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#F6EFE2]/10 bg-[#0A0F23]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-3 sm:gap-4 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="flex shrink-0 items-center transition-opacity hover:opacity-90"
          aria-label={siteName}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/wp-content/uploads/2026/09/White-Indigo-500-x-250-px-1024x614.png"
            alt={siteName}
            className="h-7 w-auto object-contain sm:h-10 md:h-12"
          />
        </Link>
        <nav className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] max-[380px]:gap-1.5 sm:gap-6 sm:text-[10px] sm:tracking-[0.2em]">
          <Link href="/" className="text-[#F6EFE2]/70 transition-colors hover:text-[#E3AF65]">
            Villas
          </Link>
          <Link href="/blog" className="text-[#E3AF65]">
            Journal
          </Link>
          <Link
            href="/enquire"
            className="rounded-full bg-[#E3AF65] px-2.5 py-1.5 text-[#0D1938] whitespace-nowrap transition-opacity hover:opacity-90 sm:px-4 sm:py-2"
          >
            Enquire
          </Link>
        </nav>
      </div>
    </header>
  )
}
