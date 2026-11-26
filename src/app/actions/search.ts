'use server'
import type { AlgoliaResult } from '@/types'

export async function searchProducts(query: string, limit = 6): Promise<AlgoliaResult[]> {
  if (process.env.E2E_MOCK === 'true') {
    return [
      {
        objectID: 'e2e-2',
        name: 'Scalpel #11 (Mock)',
        slug: 'scalpel-11',
        price: 15.00,
        category: 'Instruments',
        image: 'https://placehold.co/400x400/png?text=Scalpel',
        inStock: true,
        rating: 5.0
      },
      {
        objectID: 'e2e-1',
        name: 'Surgical Mask (Mock)',
        slug: 'mask',
        price: 5.99,
        category: 'Safety',
        image: 'https://placehold.co/400x400/png?text=Mask',
        inStock: true,
        rating: 4.5
      }
    ].filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
  }
  const { searchProducts: _searchProducts } = await import('@/lib/algolia')
  const hits = await _searchProducts(query, limit)
  if (hits.length) return hits
  // Algolia unconfigured or empty: fall back to a DB name/SKU search
  const q = query.toLowerCase()
  const fromCatalogue = async () => {
    const { FALLBACK_PRODUCTS } = await import('@/lib/products')
    return FALLBACK_PRODUCTS.filter(p => p.name.toLowerCase().includes(q)).slice(0, limit)
      .map(p => ({ objectID: p.id, name: p.name, slug: p.slug, price: p.price, category: p.category, image: p.images[0], inStock: p.inStock, badge: p.badge, rating: p.rating }) as AlgoliaResult)
  }
  try {
    const { prisma } = await import('@/lib/prisma')
    const rows = await prisma.product.findMany({
      where: { isPublished: true, OR: [{ name: { contains: query, mode: 'insensitive' } }, { sku: { contains: query, mode: 'insensitive' } }] },
      take: limit,
    })
    if (!rows.length) return fromCatalogue()
    return rows.map(p => ({ objectID: p.id, name: p.name, slug: p.slug, price: p.price, category: p.category, image: p.images[0], inStock: p.inStock, badge: p.badge ?? undefined, rating: p.rating }))
  } catch {
    return fromCatalogue().catch(() => [])
  }
}
