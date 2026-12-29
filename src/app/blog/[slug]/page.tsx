import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug, getPublishedPosts } from '@/lib/content'
import { getGlobalSiteConfig } from '@/lib/site-data'
import BlogHeader from '@/components/blog/BlogHeader'
import BlogContent from '@/components/blog/BlogContent'
import SiteFooter from '@/components/layout/SiteFooter'

export const dynamic = 'force-static'

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const posts = await getPublishedPosts(100)
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) {
    return {
      title: 'Post not found · Indigo Maenam',
    }
  }
  return {
    title: `${post.title} · Indigo Maenam Journal`,
    description: post.excerpt || post.title,
    alternates: { canonical: `https://www.indigomaenam.com/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt || '',
      type: 'article',
      url: `https://www.indigomaenam.com/blog/${post.slug}`,
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
  }
}

function formatDate(d: Date) {
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post || !post.published) notFound()

  const all = await getPublishedPosts(50)
  const related = all.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3)
  const siteConfig = await getGlobalSiteConfig()

  return (
    <div className="min-h-screen bg-[#0A0F23] text-[#F6EFE2]">
      <BlogHeader siteName={siteConfig.siteName} />

      <article>
        {/* Cover hero */}
        {post.coverImage && (
          <div className="relative h-[44vh] min-h-[320px] w-full overflow-hidden">
            { }
            <img
              src={post.coverImage}
              alt={post.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F23] via-[#0A0F23]/40 to-transparent" />
          </div>
        )}

        <div className="mx-auto max-w-3xl px-6 py-12">
          <nav className="mb-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/50">
            <Link href="/blog" className="hover:text-[#E3AF65]">
              Journal
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#E3AF65]">{post.category}</span>
          </nav>

          <h1 className="font-serif text-3xl md:text-5xl font-bold leading-tight text-white">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-5 text-base font-light leading-relaxed text-[#F6EFE2]/75 md:text-lg">
              {post.excerpt}
            </p>
          )}

          <div className="mt-6 flex items-center gap-4 border-b border-[#F6EFE2]/10 pb-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/55">
            <span>{formatDate(post.createdAt)}</span>
            {post.tags && (
              <>
                <span>·</span>
                <span className="text-[#E3AF65]">
                  {post.tags.split(',').slice(0, 3).join(' · ')}
                </span>
              </>
            )}
          </div>

          {/* Render the markdown-ish content (we store plain markdown in DB) */}
          <BlogContent content={post.content} />

          {/* CTA back to villas */}
          <div className="mt-14 rounded-2xl border border-[#E3AF65]/30 bg-[#E3AF65]/5 p-8 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E3AF65]">
              Your Dream Life Awaits
            </p>
            <h3 className="mt-3 font-serif text-2xl font-bold text-white">
              Explore the eight villas at Indigo Maenam
            </h3>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E3AF65] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0D1938] transition-opacity hover:opacity-90"
            >
              Enter the day →
            </Link>
          </div>
        </div>
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <h2 className="mb-6 font-serif text-2xl font-bold text-white">More from {post.category}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/blog/${r.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#F6EFE2]/10 bg-white/5 transition-all hover:-translate-y-1 hover:border-[#E3AF65]/40"
              >
                {r.coverImage && (
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#F6EFE2]/10">
                    { }
                    <img
                      src={r.coverImage}
                      alt={r.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE2]/45">
                    {formatDate(r.createdAt)}
                  </p>
                  <h3 className="mt-2 font-serif text-base font-bold leading-snug text-white">
                    {r.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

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
