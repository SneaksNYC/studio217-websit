import type { MetadataRoute } from 'next'

// Unlisted pages (/booking, the ops board, the dates brief, /test) are kept out
// of search with noindex instead of Disallow: a Disallow line would publish
// their paths, and a blocked crawler never sees the noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'anthropic-ai', 'Googlebot'],
        allow: '/',
      },
    ],
    sitemap: 'https://studio217.ai/sitemap.xml',
  }
}
