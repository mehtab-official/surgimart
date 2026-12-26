import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { getAllProducts } from '@/lib/products'
import { BLOG_POSTS_DATA } from '@/shared/data/blogs'

const PAGES = ['', '/shop', '/catalogue', '/about', '/certificates', '/supply-chain', '/events', '/blog', '/faq', '/contact', '/quote', '/wholesale', '/career']

function toIsoDate(dateVal: string | Date | undefined): string | undefined {
  if (!dateVal) return undefined
  const d = new Date(dateVal)
  return isNaN(d.getTime()) ? undefined : d.toISOString()
}

// Refresh hourly so newly published products reach the sitemap without a redeploy.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // ponytail: catalogue is ~1,356 products; 5,000 matches the shop limit
  const { products } = await getAllProducts({ limit: 5000 }).catch(() => ({ products: [] }))
  const seenSlugs = new Set<string>()
  const productUrls = products
    .filter((p) => {
      if (!p.slug || seenSlugs.has(p.slug)) return false
      seenSlugs.add(p.slug)
      return true
    })
    .map((p) => ({
      url: `${SITE_URL}/product/${encodeURIComponent(p.slug)}`,
      lastModified: toIsoDate(p.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))
  return [
    ...PAGES.map(p => ({ url: `${SITE_URL}${p}`, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.7 })),
    ...productUrls,
    ...BLOG_POSTS_DATA.map(b => ({
      url: `${SITE_URL}/blog/${b.slug}`,
      lastModified: toIsoDate(b.publishedAt),
      priority: 0.5,
    })),
  ]
}
