import type { MetadataRoute } from 'next'
import { source } from '@/lib/source'

export const dynamic = 'force-static'

const siteUrl = 'https://orca-docs-jp.dev'

export default function sitemap(): MetadataRoute.Sitemap {
  return source.getPages().map((page) => ({
    url: `${siteUrl}${page.url}`,
    changeFrequency: 'weekly',
    priority: page.url === '/docs' ? 0.9 : 0.7
  }))
}
