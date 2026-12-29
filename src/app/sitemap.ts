import type { MetadataRoute } from 'next'
import { getPublishedPosts } from '@/lib/content'
import { SECTION_SLUGS, SITE_URL, VILLA_PLOTS } from '@/lib/villas-data'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...SECTION_SLUGS.map((slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: slug === 'masterplan' || slug === 'showhouse' || slug === 'enquire' ? 0.9 : 0.8,
    })),
    ...VILLA_PLOTS.map((plot) => ({
      url: `${SITE_URL}/villas/${plot.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: plot.isShowhouse ? 0.95 : 0.85,
    })),
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/cookie-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  const posts = await getPublishedPosts(100)
  const blogRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.updatedAt || p.createdAt || now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...blogRoutes]
}
