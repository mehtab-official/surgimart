// Upserts the catalogue-extracted products into the DB (idempotent, keyed by slug).
// usage: npx tsx scripts/import-catalogue-products.ts   (needs DATABASE_URL)
import { PrismaClient } from '@prisma/client'
import products from '../src/data/catalogue-products.json'

const prisma = new PrismaClient()

// A row is ours if its specs carry the "Catalogue" entry the build script adds.
const isCatalogue = (specs: unknown) => Array.isArray(specs) && specs.some((x: { key?: string }) => x?.key === 'Catalogue')

async function main() {
  const BATCH = 100
  // Never overwrite a product that already owns the slug but isn't a catalogue import (e.g. seed data).
  const foreign = new Set((await prisma.product.findMany({ select: { slug: true, specs: true } })).filter(r => !isCatalogue(r.specs)).map(r => r.slug))
  for (let i = 0; i < products.length; i += BATCH) {
    await prisma.$transaction(
      products.slice(i, i + BATCH).map(p0 => {
        const p = foreign.has(p0.slug) ? { ...p0, slug: `${p0.slug}-catalogue` } : p0
        const data = {
          name: p.name, description: p.description, price: p.price, images: p.images,
          category: p.category, subCategory: p.subCategory, inStock: p.inStock,
          stockCount: p.stockCount, sku: p.sku, specs: p.specifications,
          isFeatured: false, isPublished: true, rating: p.rating, reviewCount: p.reviewCount, moq: p.moq,
        }
        return prisma.product.upsert({ where: { slug: p.slug }, update: data, create: { slug: p.slug, ...data } })
      }),
    )
    console.log(`imported ${Math.min(i + BATCH, products.length)}/${products.length}`)
  }
}

main().catch(e => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())
