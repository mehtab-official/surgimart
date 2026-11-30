import type { Metadata } from 'next'
import { getProductBySlug, getRelatedProducts } from '@/lib/products'
import { ProductDetailClient } from './client'
import { JsonLd } from '@/components/seo/JsonLd'
import { SITE_URL, SITE_NAME } from '@/lib/site'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Product Not Found' }

  const categoryPart = product.category ? ` | ${product.category}` : ''
  const skuPart = product.sku ? ` (${product.sku})` : ''
  const title = `${product.name}${skuPart}${categoryPart} — SubMedOrtho Surgical`
  const baseDesc = product.description?.replace(/<[^>]*>?/gm, '').trim() || `Buy ${product.name} wholesale and direct from SubMedOrtho.`
  const description = `${baseDesc.slice(0, 140)}... ISO 13485 certified surgical manufacturer from Sialkot, Pakistan. Exporting worldwide.`

  return {
    title,
    description,
    keywords: [
      product.name,
      product.category || 'surgical instruments',
      'Sialkot surgical manufacturer',
      'ISO 13485 medical device',
      'hospital surgical supply',
      'wholesale surgical instruments',
      ...(product.sku ? [product.sku] : []),
    ],
    alternates: { canonical: `/product/${slug}` },
    openGraph: {
      type: 'website',
      title,
      description,
      images: product.images?.[0] ? [{ url: product.images[0], alt: `${product.name} - SubMedOrtho` }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: product.images?.[0] ? [product.images[0]] : undefined,
    },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [product, related] = await Promise.all([
    getProductBySlug(slug),
    getRelatedProducts(slug),
  ])

  if (!product) {
    return (
      <div className='max-w-7xl mx-auto px-4 py-20 text-center'>
        <h1 className='text-2xl font-bold'>Product Not Found</h1>
        <p className='text-slate-500 mt-2'>This product may have been removed or the URL is incorrect.</p>
      </div>
    )
  }

  const url = `${SITE_URL}/product/${slug}`
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description ?? undefined,
        image: product.images,
        sku: product.sku ?? undefined,
        category: product.category,
        brand: { '@type': 'Brand', name: SITE_NAME },
        ...(product.price > 0 && {
          offers: {
            '@type': 'Offer',
            url,
            price: product.price,
            priceCurrency: 'USD', // ponytail: prices stored in USD; change if base currency differs
            availability: `https://schema.org/${product.inStock ? 'InStock' : 'OutOfStock'}`,
          },
        }),
        ...(product.reviewCount > 0 && {
          aggregateRating: { '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.reviewCount },
        }),
      }} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
          { '@type': 'ListItem', position: 3, name: product.name, item: url },
        ],
      }} />
      <ProductDetailClient product={product} related={related || []} />
    </>
  )
}
