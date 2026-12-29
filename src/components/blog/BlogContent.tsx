'use client'

import ReactMarkdown from 'react-markdown'

/**
 * Renders blog post content stored as Markdown in the CMS database.
 * Uses a restrained subset of element overrides so the dark Indigo
 * typographic palette stays consistent without pulling in a full
 * Tailwind typography plugin.
 */
function safeUrl(url: string | undefined): string {
  if (!url) return '#'
  const trimmed = url.trim()
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed
  if (trimmed.startsWith('#')) return trimmed
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:') {
      return trimmed
    }
  } catch {
    return '#'
  }
  return '#'
}

export default function BlogContent({ content }: { content: string }) {
  return (
    <div className="blog-prose mt-8 font-light leading-relaxed text-[#F6EFE2]/85">
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h2 className="mt-10 mb-3 font-serif text-2xl font-bold text-white">{children}</h2>
          ),
          h2: ({ children }) => (
            <h2 className="mt-10 mb-3 font-serif text-2xl font-bold text-white">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-8 mb-2 font-serif text-xl font-bold text-white">{children}</h3>
          ),
          p: ({ children }) => (
            <p className="mb-5 text-base leading-7 text-[#F6EFE2]/85">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="mb-5 list-disc space-y-2 pl-6 text-base text-[#F6EFE2]/85 marker:text-[#E3AF65]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-5 list-decimal space-y-2 pl-6 text-base text-[#F6EFE2]/85 marker:text-[#E3AF65]">
              {children}
            </ol>
          ),
          a: ({ children, href }) => (
            <a
              href={safeUrl(href)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E3AF65] underline decoration-[#E3AF65]/40 underline-offset-4 hover:decoration-[#E3AF65]"
            >
              {children}
            </a>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-white">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-[#E3AF65]">{children}</em>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-6 border-l-2 border-[#E3AF65] pl-6 italic text-[#F6EFE2]/70">
              {children}
            </blockquote>
          ),
          code: ({ children }) => (
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-[#ECD7B1]">
              {children}
            </code>
          ),
          img: ({ src, alt }) => (
            <img src={typeof src === 'string' ? safeUrl(src) : ''} alt={alt || ''} className="my-6 rounded-lg border border-[#F6EFE2]/10" />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
