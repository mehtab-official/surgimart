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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // ponytail: first 1000 products; paginate if the catalogue outgrows this
  const { products } = await getAllProducts({ limit: 1000 }).catch(() => ({ products: [] }))
  return [
    ...PAGES.map(p => ({ url: `${SITE_URL}${p}`, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.7 })),
    ...products.map(p => ({
      url: `${SITE_URL}/product/${p.slug}`,
      lastModified: toIsoDate(p.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...BLOG_POSTS_DATA.map(b => ({
      url: `${SITE_URL}/blog/${b.slug}`,
      lastModified: toIsoDate(b.publishedAt),
      priority: 0.5,
    })),
  ]
}
