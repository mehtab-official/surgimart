import { prisma } from '@/lib/prisma'
import { Prisma } from '@prisma/client'
import { FALLBACK_PRODUCTS, type DbProductRaw } from '@/lib/products'

export interface ListProductsAdminParams {
  query?: string
  category?: string
  page?: number
  limit?: number
}

// In-memory runtime cache for products added or updated during development
const globalForProducts = globalThis as unknown as {
  runtimeProductStore?: Map<string, DbProductRaw>
}

const runtimeProductStore =
  globalForProducts.runtimeProductStore ?? new Map<string, DbProductRaw>()

if (!globalForProducts.runtimeProductStore) {
  // Initialize runtime cache with fallback products once
  for (const p of FALLBACK_PRODUCTS) {
    runtimeProductStore.set(p.id, {
      ...p,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
  }
  globalForProducts.runtimeProductStore = runtimeProductStore
}

export class ProductService {
  async listAdminProducts({
    query = '',
    category = '',
    page = 1,
    limit = 10,
  }: ListProductsAdminParams) {
    const skip = (page - 1) * limit
    try {
      const where: Prisma.ProductWhereInput = {
        AND: [
          query ? { name: { contains: query, mode: 'insensitive' as const } } : {},
          category ? { category } : {},
        ],
      }

      const [products, total] = await Promise.all([
        prisma.product.findMany({
          where,
          skip,
          take: limit,
          orderBy: { createdAt: 'desc' },
        }),
        prisma.product.count({ where }),
      ])

      return {
        products,
        total,
        pages: Math.max(1, Math.ceil(total / limit)),
      }
    } catch (err) {
      console.warn('Prisma DB error in listAdminProducts, using runtime store:', err)
    }

    let all = Array.from(runtimeProductStore.values())
    if (query) {
      all = all.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku?.toLowerCase().includes(query.toLowerCase()))
    }
    if (category) {
      all = all.filter(p => (p.category ?? '').toLowerCase() === category.toLowerCase())
    }
    const total = all.length
    const products = all.slice(skip, skip + limit)

    return {
      products,
      total,
      pages: Math.max(1, Math.ceil(total / limit)),
    }
  }

  async getProductById(id: string) {
    try {
      const prod = await prisma.product.findUnique({
        where: { id },
      })
      if (prod) return prod
    } catch (err) {
      console.warn('Prisma DB error in getProductById, checking runtime store:', err)
    }

    return runtimeProductStore.get(id) || Array.from(runtimeProductStore.values()).find(p => p.slug === id) || null
  }

  async createProduct(data: Prisma.ProductCreateInput) {
    try {
      const created = await prisma.product.create({
        data,
      })
      runtimeProductStore.set(created.id, created)
      return created
    } catch (err) {
      console.warn('Prisma DB error in createProduct, saving to runtime store:', err)
      const mockProduct: DbProductRaw = {
        id: `prod-${Date.now()}`,
        name: typeof data.name === 'string' ? data.name : '',
        slug: typeof data.slug === 'string' ? data.slug : '',
        description: typeof data.description === 'string' ? data.description : null,
        price: typeof data.price === 'number' ? data.price : 0,
        comparePrice: typeof data.comparePrice === 'number' ? data.comparePrice : null,
        images: Array.isArray(data.images) ? data.images as string[] : [],
        category: typeof data.category === 'string' ? data.category : null,
        subCategory: typeof data.subCategory === 'string' ? data.subCategory : null,
        inStock: typeof data.inStock === 'boolean' ? data.inStock : true,
        stockCount: typeof data.stockCount === 'number' ? data.stockCount : undefined,
        sku: typeof data.sku === 'string' ? data.sku : null,
        rating: typeof data.rating === 'number' ? data.rating : undefined,
        reviewCount: typeof data.reviewCount === 'number' ? data.reviewCount : undefined,
        isFeatured: typeof data.isFeatured === 'boolean' ? data.isFeatured : null,
        isPublished: typeof data.isPublished === 'boolean' ? data.isPublished : null,
        moq: typeof data.moq === 'number' ? data.moq : null,
        badge: typeof data.badge === 'string' ? data.badge : null,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      runtimeProductStore.set(mockProduct.id, mockProduct)
      return mockProduct
    }
  }

  async updateProduct(id: string, data: Prisma.ProductUpdateInput) {
    try {
      const updated = await prisma.product.update({
        where: { id },
        data,
      })
      runtimeProductStore.set(updated.id, updated)
      return updated
    } catch (err) {
      console.warn('Prisma DB error in updateProduct, updating runtime store:', err)
      const existing = await this.getProductById(id)
      const updated: DbProductRaw = {
        ...(existing ?? {}),
        id,
        name: typeof data.name === 'string' ? data.name : (existing?.name ?? ''),
        slug: typeof data.slug === 'string' ? data.slug : (existing?.slug ?? ''),
        description: typeof data.description === 'string' ? data.description : (existing?.description ?? null),
        price: typeof data.price === 'number' ? data.price : (existing?.price ?? 0),
        comparePrice: typeof data.comparePrice === 'number' ? data.comparePrice : (existing?.comparePrice ?? null),
        images: Array.isArray(data.images) ? data.images as string[] : (existing?.images ?? []),
        category: typeof data.category === 'string' ? data.category : (existing?.category ?? null),
        subCategory: typeof data.subCategory === 'string' ? data.subCategory : (existing?.subCategory ?? null),
        inStock: typeof data.inStock === 'boolean' ? data.inStock : (existing?.inStock ?? true),
        stockCount: typeof data.stockCount === 'number' ? data.stockCount : (existing?.stockCount ?? undefined),
        sku: typeof data.sku === 'string' ? data.sku : (existing?.sku ?? null),
        rating: typeof data.rating === 'number' ? data.rating : (existing?.rating ?? undefined),
        reviewCount: typeof data.reviewCount === 'number' ? data.reviewCount : (existing?.reviewCount ?? undefined),
        isFeatured: typeof data.isFeatured === 'boolean' ? data.isFeatured : (existing?.isFeatured ?? null),
        isPublished: typeof data.isPublished === 'boolean' ? data.isPublished : (existing?.isPublished ?? null),
        moq: typeof data.moq === 'number' ? data.moq : (existing?.moq ?? null),
        badge: typeof data.badge === 'string' ? data.badge : (existing?.badge ?? null),
        updatedAt: new Date(),
      }
      runtimeProductStore.set(id, updated)
      return updated
    }
  }

  async deleteProduct(id: string) {
    try {
      await prisma.product.delete({
        where: { id },
      })
    } catch (err) {
      console.warn('Prisma DB error in deleteProduct, removing from runtime store:', err)
    }
    runtimeProductStore.delete(id)
    return { id }
  }

  async getProductsByIds(ids: string[]) {
    try {
      const list = await prisma.product.findMany({
        where: { id: { in: ids } },
      })
      if (list && list.length > 0) return list
    } catch (err) {
      console.error('Prisma DB error in getProductsByIds:', err)
    }
    return Array.from(runtimeProductStore.values()).filter(p => ids.includes(p.id))
  }
}

export function getRuntimeProducts(): DbProductRaw[] {
  return Array.from(runtimeProductStore.values())
}

export const productService = new ProductService()
