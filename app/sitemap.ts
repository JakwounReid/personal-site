import type { MetadataRoute } from 'next'
import { allPosts } from '@/lib/content'

const BASE = 'https://jakwoun.me'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/workshops',
    '/book',
    '/blog',
    '/projects',
    '/sites',
    '/strategy',
    '/career-strategy',
    '/chief-of-staff',
    '/log',
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  const postRoutes = allPosts.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.publishDate),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...postRoutes]
}
