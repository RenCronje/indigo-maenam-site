import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.indigomaenam.com').replace(/\/+$/, '')

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'AdsBot-Google', 'Bingbot'],
        allow: '/',
        disallow: ['/api/', '/thank-you'],
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'CCBot',
          'Bytespider',
          'ClaudeBot',
          'anthropic-ai',
          'Amazonbot',
          'Meta-ExternalAgent',
        ],
        disallow: '/',
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/thank-you'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
