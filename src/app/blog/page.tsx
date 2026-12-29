import Link from 'next/link'
import { getPublishedPosts } from '@/lib/content'
import { getGlobalSiteConfig } from '@/lib/site-data'
import BlogHeader from '@/components/blog/BlogHeader'
import SiteFooter from '@/components/layout/SiteFooter'

export const dynamic = 'force-static'

export const metadata = {
  title: 'Journal · Indigo Maenam — Koh Samui Pool Villas',
  description:
    'Insights, design notes, ownership guidance, and project updates from the Indigo Maenam villa development in Maenam Soi 7, Koh Samui, Thailand.',
  alternates: { canonical: 'https://www.indigomaenam.com/blog' },
  openGraph: {
    title: 'Journal · Indigo Maenam — Koh Samui Pool Villas',
    description:
      'Project updates, foreign ownership guides, and architectural stories from Maenam Soi 7, Koh Samui.',
    url: 'https://www.indigomaenam.com/blog',
    type: 'website',
  },
}

function formatDate(d: Date) {
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function BlogPage() {
  const [posts, siteConfig] = await Promise.all([
    getPublishedPosts(50),
    getGlobalSiteConfig(),
  ])
  const featured = posts.find((p) => p.featured) || posts[0]
  const rest = posts.filter((p) => p.id !== featured?.id)

  return (
    <div className="min-h-screen bg-[#0A0F23] text-[#F6EFE2]">
      <BlogHeader siteName={siteConfig.siteName} />

      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E3AF65]">
            Journal
          </p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold leading-tight">
            Notes from <em className="text-[#E3AF65] italic font-normal">Maenam Soi 7</em>
          </h1>
          <p className="mt-4 max-w-2xl text-base font-light text-[#F6EFE2]/80">
            Project updates, ownership guidance for international buyers, design
            notes from our architects, and stories from life on the quieter north
            coast of Koh Samui.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-[#F6EFE2]/10 bg-white/5 p-12 text-center">
            <p className="text-sm text-[#F6EFE2]/60">
              No posts have been published yet. Check back soon.
            </p>
          </div>
        ) : (
          <>
            {/* Featured post */}
            {featured && (
              <Link
                href={`/blog/${featured.slug}`}
                className="group mb-12 block overflow-hidden rounded-2xl border border-[#F6EFE2]/10 bg-white/5 transition-colors hover:border-[#E3AF65]/40"
              >
                <div className="grid md:grid-cols-2">
                  {featured.coverImage && (
                    <div className="aspect-[16/10] overflow-hidden md:aspect-auto">
                      { }
                      <img
                        src={featured.coverImage}
                        alt={featured.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-col justify-center p-8 md:p-10">
                    <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em]">
                      <span className="rounded-full bg-[#E3AF65] px-3 py-1 text-[#0D1938]">
                        Featured
                      </span>
                      <span className="text-[#E3AF65]">{featured.category}</span>
                    </div>
                    <h2 className="mt-5 font-serif text-2xl md:text-3xl font-bold leading-tight text-white">
                      {featured.title}
                    </h2>
                    {featured.excerpt && (
                      <p className="mt-4 text-sm font-light leading-relaxed text-[#F6EFE2]/75">
                        {featured.excerpt}
                      </p>
                    )}
                    <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/50">
                      {formatDate(featured.createdAt)}
                    </p>
                  </div>
                </div>
              </Link>
            )}

            {/* Grid of remaining posts */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#F6EFE2]/10 bg-white/5 transition-all hover:-translate-y-1 hover:border-[#E3AF65]/40 hover:bg-[#E3AF65]/5"
                >
                  {p.coverImage && (
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#F6EFE2]/10">
                      { }
                      <img
                        src={p.coverImage}
                        alt={p.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E3AF65]">
                      {p.category}
                    </p>
                    <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-white">
                      {p.title}
                    </h3>
                    {p.excerpt && (
                      <p className="mt-3 line-clamp-3 text-xs font-light leading-relaxed text-[#F6EFE2]/70">
                        {p.excerpt}
                      </p>
                    )}
                    <p className="mt-auto pt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/45">
                      {formatDate(p.createdAt)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </main>

      <SiteFooter
        siteName={siteConfig.siteName}
        whatsappNumber={siteConfig.whatsappNumber}
        whatsappDisplay={siteConfig.whatsappDisplay}
        contactEmail={siteConfig.contactEmail}
        priceStarting={siteConfig.priceStarting}
      />
    </div>
  )
}
